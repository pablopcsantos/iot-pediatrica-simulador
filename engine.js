'use strict';
const doseEngine=typeof module!=='undefined'?require('./training'):{calculation,checkDose,prescriptions};
const scoring=typeof module!=='undefined'?require('./scoring'):{scoringRules,progressKey,grade};
const pharmacy=typeof module!=='undefined'?require('./pharmacy'):{validateOrder,describeOrder,agents};
const kit=typeof module!=='undefined'?require('./kit'):airwayKit;
const materials=kit.names;
const plans = {
  asthma:'Salbutamol inalatório e corticoide conforme protocolo',
  croup:'Manter conforto com o familiar e oferecer corticoide oral',
  watch:'Observar, monitorar e investigar a causa sem sedar'
};
const targetRate = c => c.age===2 ? 24 : c.age===4 ? 20 : 18;
const tubeSize = c => c.age===2 ? 3.5 : 3.5+c.age/4;
function createCase(c,rules) {
  return {c, v:[...c.vitals], log:[], score:0, hits:0, errors:0, points:0, credited:[], rules:scoring.scoringRules(rules), attempts:0, gear:[], tube:0, blade:'', cuff:'', doses:{},
    stage:'initial', flags:{}, message:'', wrong:false, vent:null};
}
function suggest(s) {
  const f=s.flags;
  if(s.stage==='done') return [0,'Confira a revisão do atendimento.'];
  if(!s.c.care&&!f.bag) return [2,'Sustente a ventilação com bolsa e máscara e O₂. Acione ajuda em paralelo.'];
  if(!f.exam) return [1,'Examine o paciente pelo ABCDE e procure sinais de falência respiratória.'];
  if(s.c.care==='asthma'&&!f.oxygen) return [2,'Ofereça oxigênio titulado para a hipoxemia deste caso.'];
  if(!f.plan) return [1,'Defina se há indicação de intubação na avaliação.'];
  if(s.c.care) return f.care?[1,'Reavalie a resposta e defina o destino.']:[5,plans[s.c.care]];
  if(!f.team) return [3,'Distribua funções, peça ajuda experiente e combine um plano de resgate.'];
  if(!f.gear) return [4,'Solicite o conjunto completo. Confira a estimativa do calibre no guia.'];
  if(!s.doses.induction||!s.doses.paralysis) return [5,'Calcule e confira os dois frascos da sequência rápida antes da checagem final.'];
  if(!f.prep) return [2,'Complete o posicionamento, a pré-oxigenação e a checagem antes da indução.'];
  if(!f.induced) return [5,'Induza anestesia com o agente escolhido para este roteiro.'];
  if(!f.block) return [5,'Após indução adequada, administre o bloqueador de início rápido.'];
  if(s.stage==='rescue') return [2,'Reoxigene e mude a estratégia com o operador experiente.'];
  if(s.stage==='scope'&&s.poor) return [6,'Interrompa a tentativa imediatamente e restaure a oxigenação.'];
  if(s.stage==='scope') return [6,'Exponha a glote e reconheça a abertura entre as pregas. Interrompa se a visão for inadequada.'];
  if(s.stage==='verify') return [6,'Confira a curva de CO₂, expansão, ausculta e profundidade.'];
  if(s.stage==='deep') return [6,'Reavalie a profundidade do tubo com o especialista.'];
  if(!f.confirmed) return [6,'Inicie a laringoscopia com monitorização contínua.'];
  if(!s.doses.infusion)return [5,'Programe a bomba conforme a meta do caso. A equipe mantém sedoanalgesia durante a conferência.'];
  if(!f.sedation)return [5,'Confira o canal, a unidade e a vazão. Inicie a infusão e reavalie o paciente.'];
  if(s.stage==='disconnect') return [7,'Restaure a ventilação e investigue DOPES.'];
  if(!f.stable) return [7,'Ajuste e aplique os parâmetros no ventilador. Verifique a resposta.'];
  return [1,'Reavalie o ABCDE e prepare a transferência monitorizada.'];
}
// The first two findings are relevant. Only the displayed order is randomized.
function checkReason(c,mode,data){
  if(mode==='hard'){
    const text=String(data?.text??'').trim().slice(0,600);
    return {text,valid:(text.match(/\p{L}+/gu)||[]).length>=3,feedback:'Explique sua decisão em uma frase com os achados do caso.'};
  }
  const ids=Array.isArray(data?.ids)?[...new Set(data.ids)]:[];
  return {text:ids.map(i=>c.evidence[i]).join(' '),
    valid:ids.length>0&&ids.every(i=>i===0||i===1),
    feedback:'Reveja os motivos selecionados. '+c.evidence.slice(0,2).join(' ')};
}
function act(s, action, data, time=0) {
  if(s.stage==='done') return;
  const {c,v,flags:f}=s;
  const before=scoring.progressKey(s);
  const record=(msg,loss=0)=>{
    s.message=msg;
    s.wrong=loss>0;
    const entry={msg,loss,time,action,v:[...s.v]};
    if((action==='iot'||action==='support')&&data&&f.exam){
      const reason=checkReason(c,s.mode,data);
      entry.rationale=reason.text;
      entry.written=s.mode==='hard';
    }
    scoring.grade(s,entry,before,data?.drug);
    s.log.push(entry);
    return s;
  };
  function error(msg,loss=5){
    // Deterioration is scripted and bounded. A blocked prescription is never administered.
    if(!c.care&&(!f.bag||s.stage==='rescue'||s.stage==='disconnect')){
      v[1]=Math.max(72,v[1]-3); v[0]+=v[1]<80?-6:3; v[0]=Math.max(82,Math.min(175,v[0]));
    }
    return record(msg,loss);
  }
  const advance=(key,msg)=>{ f[key]=true; return record(msg); };
  if(action==='giveUp'){
    s.stage='done';s.failed=true;s.gaveUp=true;
    return record('Você desistiu. A equipe assumiu o caso simulado.');
  }
  if(action==='timeout'){
    s.stage='done';s.failed=true;s.timeout=true;
    return record('Tempo esgotado. A equipe assumiu o atendimento simulado.',10);
  }
  if(action==='finish'){
    if(!f.plan || (c.care ? !f.care || (c.care==='asthma'&&!f.oxygen) : !f.stable || s.stage!=='vent'))
      return error('Ainda há pendências. '+suggest(s)[1]);
    s.stage='done';
    if(c.care){v[0]-=6; v[1]=97; v[2]=Math.min(25,v[2]);}
    return record(c.care?'Ventilação eficaz, sem sinais de fadiga. Segue em observação com reavaliações seriadas.':'Tubo e suporte revistos. Gasometria e radiografia solicitadas. Transferência monitorizada para a UTI pediátrica.');
  }
  if(s.stage==='disconnect'){
    if(action!=='dopes') return error('Circuito desconectado. Não adie o restabelecimento da ventilação.',10);
    s.stage='vent'; f.stable=true; s.v=[...s.beforeDisconnect];
    return record('Bolsa conectada ao tubo com O₂. Equipe corrigiu a desconexão e reconferiu o circuito. Ventilação retomada, curva presente.');
  }
  if(s.stage==='rescue'&&action!=='bag') return error('A tentativa foi interrompida. Restaure a oxigenação antes de prosseguir.',10);
  if(s.stage==='scope'&&!['abort','position','lift','pass','miss'].includes(action)) return error('Interrompa a tentativa e reoxigene antes de outra conduta.');
  if(['verify','deep'].includes(s.stage)&&!['verify','reposition'].includes(action))
    return error('Priorize a posição do tubo. '+suggest(s)[1]);
  if(action==='exam'){
    if(f.exam) return record('Reavaliação realizada. '+suggest(s)[1]);
    return advance('exam', c.exam[1]);
  }
  if(action==='team') return advance('team','Ajuda experiente presente. Enfermagem checa acesso e medicações. Técnico prepara material. Segundo operador assume resgate com supraglótico se preciso.');
  if(action==='oxygen'){
    if(f.bag) return record('O suporte já inclui oxigênio. Mantenha a ventilação.');
    if(!c.care) return error('Oxigênio isolado não corrige as pausas ou a ventilação ineficaz. Assista a ventilação.');
    if(c.care!=='asthma') return record('Saturação em alvo em ar ambiente. A equipe mantém monitorização sem O₂ extra.');
    v[1]=96; return advance('oxygen','O₂ titulado. A saturação melhorou. Reavalie o esforço e trate o broncoespasmo.');
  }
  if(action==='bag'){
    if(c.care) return error('A ventilação espontânea é eficaz. A equipe evita pressão positiva desnecessária.');
    if(['verify','deep','vent'].includes(s.stage)) return record('Tubo em posição de avaliação ou uso. Confira o suporte atual.');
    if(f.bag&&s.stage!=='rescue') return record('Equipe mantém ventilação assistida e acompanha a expansão torácica.');
    v[1]=c.lung?95:98; v[2]=targetRate(c); v[0]=Math.max(105,v[0]-12);
    if(s.stage==='rescue'){
      s.stage='ready'; s.lifted=false; s.poor=false;
      return record('Oxigenação recuperada. Equipe aspirou secreções e reviu o posicionamento e o material. Operador mais experiente assumiu.');
    }
    return advance('bag','Via aérea aberta, aspiração e ventilação a duas pessoas com O₂. Tórax expande, mas a respiração espontânea segue insuficiente. Ajuda acionada.');
  }
  if(action==='iot'||action==='support'){
    if(!f.exam) return error('Faça a avaliação ABCDE antes de definir a estratégia. Trate ameaças imediatas em paralelo.');
    if(f.plan) return record('Estratégia mantida. '+suggest(s)[1]);
    const reason=checkReason(c,s.mode,data);
    if(!reason.valid)return error(reason.feedback);
    if((action==='iot')===Boolean(c.care)) return error(c.care?'IOT adiada. Há ventilação eficaz e proteção preservada. Trate a causa e reavalie.':c.reason,10);
    return advance('plan',c.care?'Suporte sem IOT neste momento. Trate a causa e programe reavaliação.':c.reason);
  }
  if(action==='gear'){
    if(c.care||!f.plan||!f.team) return error('Confirme a indicação de IOT e distribua funções antes do pedido deste roteiro.');
    if(f.gear) return record('Materiais conferidos.');
    if(s.mode==='hard'){
      if(!data?.written)return error('Descreva os materiais por escrito.');
      data=kit.parse(data.written);
      if(data.ambiguous)return error('Liste somente o que deseja incluir, sem negações.');
    }
    if(!Array.isArray(data?.items))return error('Pedido incompleto.');
    s.gear=[...data.items]; s.tube=data.tube; s.blade=data.blade; s.cuff=data.cuff;
    if((s.blade!=='mac'&&!(c.age<=2&&s.blade==='miller'))||s.cuff!=='with')
      return error('Este exercício usa tubo com balonete e '+(c.age<=2?'lâmina reta ou curva.':'lâmina curva.'),3);
    const extras=s.gear.filter(i=>!Number.isInteger(i)||i<0||i>=materials.length);
    if(extras.length)return error('Retire os itens de outros procedimentos. '+extras.map(i=>kit.labels[i]||'Item desconhecido').join(', ')+'.',3);
    const missing=s.mode==='hard'?data.missing:materials.filter((_,i)=>!s.gear.includes(i));
    if(missing.length) return error('Enfermagem aguarda o pedido completo. Falta incluir '+missing.join(', ').toLowerCase()+'.',3);
    if(s.tube!==tubeSize(c)) return error('Revise a estimativa inicial para tubo com cuff. Para este exercício, use '+(c.age===2?'3,5 mm aos 2 anos.':'idade ÷ 4 + 3,5 mm.'),3);
    return advance('gear','Enfermagem confirmou equipamentos testados, tubo e reservas. Acesso pérvio e sedoanalgesia de manutenção preparada.');
  }
  if(action==='calculate'||action==='program'){
    const key=data?.drug;
    const pump=action==='program';
    if(c.care||!f.gear)return error('Aguarde indicação, equipe e conferência dos materiais.');
    if(pump?(key!=='infusion'||!f.confirmed):!['induction','paralysis'].includes(key))
      return error('Etapa incompatível. A programação da bomba requer confirmação do tubo neste exercício.');
    if(s.doses[key])return record('Etapa já conferida. Nenhuma dose adicional.');
    const result=pharmacy.validateOrder(c,key,data);
    if(result.error)return error(result.error+pharmacy.describeOrder(data));
    s.doses[key]=result.order;
    return record((pump?'Bomba em espera. Confira e inicie o canal. ':'Preparo conferido, sem administrar. ')+result.order.solution);
  }
  if(action==='prep'){
    if(!f.gear||!f.bag) return error('Garanta ventilação eficaz, equipe, acesso e material de resgate antes da checagem final.');
    if(!s.doses.induction||!s.doses.paralysis)return error('Confira o indutor e o bloqueador antes da indução.');
    if(f.prep) return record('Checagem já concluída.');
    v[1]=c.lung?96:99;
    return advance('prep','Cabeça alinhada, pré-oxigenação com ventilação assistida, perfusão e acesso revistos. Doses conferidas em dupla. Plano de resgate confirmado.');
  }
  if(Object.hasOwn(plans,action)){
    if(!c.care||c.care!==action) return error('Conduta isolada inadequada para o quadro. Reavalie a via aérea e a causa provável.');
    if(!f.exam||!f.plan) return error('Confira o exame e defina a estratégia de suporte antes de selecionar o tratamento.');
    if(f.care)return record('Conduta já instituída. Sem repetição de dose.');
    if(action!=='watch'){
      const problem=doseEngine.checkDose(c,action,data);
      if(problem)return error(problem+' Administração bloqueada.',5);
      s.doses[action]=doseEngine.calculation(c,action);
    }
    v[0]-=4; v[2]=Math.min(26,v[2]);
    return advance('care',(s.doses[action]?.solution||'')+' Conduta instituída. Criança mais confortável e ventilando espontaneamente. Reavalie antes de concluir.');
  }
  if(action==='induce'){
    if(!f.prep) return error('Indução bloqueada. '+suggest(s)[1],10);
    if(data?.agent&&data.agent!==s.doses.induction.agent)return error('O agente solicitado diverge do indutor conferido.');
    if(f.induced) return record('Anestesia já induzida. A equipe mantém hipnose e ventilação.');
    v[3]-=4;v[4]-=2;
    return advance('induced',pharmacy.agents[s.doses.induction.agent].name+' sob supervisão. Hipnose confirmada. Equipe mantém oxigenação e monitora a pressão.');
  }
  if(action==='block'){
    if(!f.induced) return error('Bloqueio impedido. Rocurônio não seda nem fornece analgesia. Assegure anestesia adequada.',15);
    if(data?.agent&&data.agent!==s.doses.paralysis.agent)return error('O agente solicitado diverge do bloqueador conferido.');
    if(f.block) return record('Bloqueio já estabelecido.');
    s.stage='ready';
    return advance('block','Rocurônio administrado. Tempo de ação transcorrido na simulação. Bloqueio confirmado e suporte mantido.');
  }
  if(action==='sedate'){
    if(!f.confirmed) return error('O esquema de manutenção está previsto para após confirmação do tubo. A equipe assegura anestesia durante a sequência.');
    if(!s.doses.infusion)return error('Não há programação conferida para a bomba.');
    if(data?.agent&&data.agent!==s.doses.infusion.agent)return error('O fármaco solicitado diverge da programação conferida.');
    if(f.sedation)return record('Bomba já em funcionamento. Não houve nova administração.');
    return advance('sedation','Infusão iniciada. '+s.doses.infusion.solution+' A equipe confirma sedoanalgesia e reavalia ventilação e perfusão.');
  }
  if(action==='scope'){
    if(s.stage!=='ready') return error('Laringoscopia indisponível. '+suggest(s)[1]);
    s.stage='scope';s.positioned=false;s.lifted=false;s.attempts++; v[2]=0;
    s.poor=s.attempts===1&&['blind','secretions'].includes(c.event);
    if(s.poor){
      v[1]=91;
      return record('Visão obstruída e queda da SpO₂. Interrompa agora e reoxigene.');
    }
    return record(s.blade==='miller'?'Identifique a epiglote para elevação direta.':'Identifique a valécula e posicione a ponta da lâmina curva.');
  }
  if(s.stage==='scope'){
    if(action==='position'&&!s.poor){s.positioned=true;return record(s.blade==='miller'?'Ponta sob a epiglote. Eleve sem alavancar.':'Ponta na valécula. Eleve sem alavancar.');}
    if(action==='lift'&&!s.positioned&&!s.poor)return error('A lâmina ainda não foi posicionada.',3);
    if(action==='lift'&&!s.poor){s.lifted=true;return record('Pregas à vista. Selecione a abertura glótica para avançar sob visão direta.');}
    if(action==='pass'&&s.lifted&&!s.poor){
      s.stage='verify';v[2]=targetRate(c);v[5]=40;
      return record('Tubo atravessou as pregas. Guia retirado, cuff insuflado sob controle e ventilação manual iniciada. Confira a posição.');
    }
    s.stage='rescue'; v[1]=Math.min(v[1],92);
    if(s.attempts>=2){
      s.stage='done';s.failed=true;v[1]=96;v[2]=targetRate(c);
      return record('Equipe assumiu a via aérea e restaurou a oxigenação com resgate. Limite de duas tentativas deste exercício atingido.',action==='abort'?0:15);
    }
    return action==='abort'?record('Tentativa interrompida. Retome a ventilação com bolsa e máscara.'):error('Passagem insegura bloqueada. Não avance sem identificar as pregas. Reoxigene e troque de estratégia.',15);
  }
  if(action==='verify'){
    if(s.stage!=='verify') return error('Confirme após a passagem do tubo. '+suggest(s)[1]);
    if(c.event==='deep'){
      s.stage='deep';v[1]=90;
      return record('Curva sustentada, mas expansão assimétrica, murmúrio ausente à esquerda e marca do tubo avançada. Suspeite de intubação seletiva.');
    }
  } else if(action==='reposition'&&s.stage==='deep'){
    v[1]=96;
  } else if(action==='vent'){
    if(!f.confirmed||!f.sedation) return error('Equipe mantém ventilação manual. Confira o tubo e a sedoanalgesia antes da transição.');
    const {vt,rate,peep,oxygen}=data||{};
    const rr=targetRate(c);
    if(![vt,rate,peep,oxygen].every(Number.isFinite)||![rate,peep,oxygen].every(Number.isInteger)||vt<6||vt>8||peep<4||peep>8||rate<12||rate>32||oxygen<21||oxygen>100)
      return error('Ajuste fora dos limites de treino. Revise volume protetor, PEEP, frequência e oxigênio antes de aplicar.');
    s.vent={...data}; s.stage='vent';
    // Scenario-specific, discrete responses. These are not physiological predictions.
    v[5]=Math.round(40*rr*7/(rate*vt)); v[2]=rate;
    const need=c.lung?50:30;
    v[1]=oxygen<need||peep<5?90:oxygen>need+20?100:97;
    v[0]=v[1]===90?140:110;
    f.stable=false;
    if(v[1]!==97) return error(v[1]===90?'Oxigenação insuficiente no roteiro. Revise FiO₂ e PEEP.':'SpO₂ acima do alvo do exercício. Reduza a FiO₂ com monitorização.',3);
    if(v[5]<35||v[5]>45) return error('EtCO₂ '+(v[5]<35?'baixo. Reduza':'alto. Aumente')+' a ventilação minuto e correlacione com gasometria.',3);
    if(c.event==='disconnect'&&!f.incident){
      f.incident=true;s.stage='disconnect';s.beforeDisconnect=[...v];v[1]=89;v[5]=0;v[2]=0;
      return record('Alarme de baixa pressão. Curva de CO₂ perdida, tórax imóvel e conexão solta junto ao tubo.');
    }
    return advance('stable','Ventilação em alvo no exercício. Reavalie o paciente e organize a transferência.');
  } else return error('Revise a sequência. '+suggest(s)[1]);
  s.stage='confirmed';
  return advance('confirmed','Curva sustentada, expansão e ausculta bilaterais. Profundidade registrada, cuff verificado e tubo fixado. Ventilação manual mantida.');
}
if(typeof module!=='undefined') module.exports={createCase,act,suggest,tubeSize,targetRate,materials,plans};

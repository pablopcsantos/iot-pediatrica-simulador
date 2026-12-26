'use strict';
const $=id=>document.getElementById(id);
const shortcuts=[['steth','Avaliação'],['lungs','Oxigenação'],['team','Equipe'],['kit','Materiais'],['meds','Medicações'],['scope','Intubação'],['vent','Ventilador']];
const pad=n=>String(n).padStart(2,'0');
const clock=n=>pad(Math.floor(n/60))+':'+pad(n%60);
const button=(action,label,cls='',title='')=>`<button type="button" data-do="${action}" class="${cls}" ${title?'aria-label="'+title+'" title="'+title+'"':''}>${label}</button>`;
const ib=(key,action,title)=>button(action,icon(key),'ib',title);
const order=(action,label,primary=false)=>button('act:'+action,label+icon('next',16),'order '+(primary?'primary':''));
const tags=c=>`<span>${icon('person',16)}${c.age} anos</span><span>${icon('weight',16)}${c.kg} kg</span>`;
const dialog=$('modal');
let s,idx,tab,sec,chapter=0,beep=true,audio,lastBeat=0,completed={};
try{completed=JSON.parse(localStorage.getItem('iot-v1')||'{}')||{};}catch{}
let config=settingsFor(),timer,stamp,drug='',aim=false,visibleVitals,notice='';
try{config=settingsFor(JSON.parse(localStorage.getItem('iot-settings')));}catch{}
let rules=scoringRules();
try{rules=scoringRules(JSON.parse(localStorage.getItem('iot-points')));}catch{}
const hard=()=>config.mode==='hard';
const paused=()=>dialog.open||s.stage==='done'||document.hidden;
function start(i){
  if(s&&s.stage!=='done')saveRound();
  idx=i;s=createCase(cases[i],rules);
  s.started=Date.now();s.id=s.started+'-'+Math.random().toString(36).slice(2);
  s.mode=config.mode;s.limit=config.limit;
  sec=0;tab=0;drug='';aim=false;notice='';
  timer=newClock(config.limit);stamp=performance.now();
  if($('command'))$('command').value='';
  closeDialog();update();
}
function preferences(){
  const restarting=s.log.length>0&&s.stage!=='done';
  show('Configurações',`<form id="preferences"><h3>Modo de jogo</h3>
    <label class="choice"><input type="radio" name="mode" value="easy" ${hard()?'':'checked'}><span><b>Fácil</b><small>Selecione condutas e consulte o guia e as dicas.</small></span></label>
    <label class="choice"><input type="radio" name="mode" value="hard" ${hard()?'checked':''}><span><b>Difícil</b><small>Digite uma conduta por vez, sem alternativas ou dicas. O jogo reconhece termos e sinônimos em português.</small></span></label>
    <h3>Tempo por decisão</h3>
    <label class="item"><input type="checkbox" id="timed" ${config.limit?'checked':''}>Ativar contagem regressiva</label>
    <label class="row">Segundos por decisão<input type="number" id="seconds" required min="15" max="300" value="${config.limit||90}" ${config.limit?'':'disabled'}></label>
    <p>De 15 a 300 segundos. O tempo se renova quando você avança. Durante a laringoscopia, o limite é de até 30 segundos para a tentativa inteira. Se o tempo acabar, a equipe assume e o caso termina.</p>
    <small>Os limites são regras de treino. Diálogos e abas em segundo plano pausam o jogo.</small>
    <h3>Pontuação e Game Over</h3>
    ${[['reward','Pontos por acerto',50],['penalty','Desconto por erro',50],['maxErrors','Erros até o Game Over',20]].map(([k,label,max])=>`<label class="row">${label}<input type="number" id="${k}" min="1" max="${max}" required value="${rules[k]}"></label>`).join('')}
    <p>O saldo começa em zero. Cada etapa correta pontua uma vez. Ao atingir o limite de erros acumulados, a partida termina. O fim do prazo desconta o valor de um erro e encerra a partida separadamente.</p>
    <button class="order primary" type="submit">${restarting?'Salvar e reiniciar este caso':'Salvar configurações'}</button>
    ${button('close','Cancelar','order')}</form>`,'settings');
}
function navigation(){
  document.body.classList.toggle('hard',hard());
  $('navigation').innerHTML=button('home',icon('sim')+'Simulador','selected')+button('cases',icon('cases')+'Casos clínicos')+(!hard()||s.stage==='done'?button('guide',icon('guide')+'Guia de IOT'):button('study',icon('guide')+'Estudar'))+button('archive',icon('history')+'Histórico')+button('settings',icon('settings')+'Configurações');
  $('options').innerHTML=ib(beep?'volume':'mute','sound',beep?'Silenciar monitor':'Ativar som do monitor')+ib('full','full','Alternar tela cheia');
  $('time').innerHTML=icon('clock',18)+'<div><small>'+(s.stage==='done'?'Total':config.limit?(s.stage==='scope'?'Tentativa':'Decisão'):'Total')+'</small><strong id="elapsed"></strong></div>'+ib('pause','pause','Pausar simulação')+ib('reset','restart','Reiniciar caso')+
    (s.stage==='done'?'':button('giveUp','Desisto','giveUp'));
  paintTime();
  if(hard()){
    if(!$('commandForm'))$('bar').innerHTML='<form id="commandForm"><span>Difícil</span><input type="text" maxlength="160" autocomplete="off" autocapitalize="off" spellcheck="false" id="command" aria-label="Conduta" placeholder="Digite sua conduta"><button type="submit">Enviar '+icon('next',18)+'</button></form>';
    if($('command'))$('command').disabled=s.stage==='done';
  }else $('bar').innerHTML=shortcuts.map(([i,name],k)=>button('tab:'+(k+1),icon(i,26)+'<span>'+name+'</span><kbd>'+(k+1)+'</kbd>',(tab===k+1?'active ':'')+(k===6&&!s.flags.confirmed?'idle':''))).join('');
  $('tools').innerHTML='<div class="scoreboard" aria-label="Pontuação">'+s.points+' pts · '+s.hits+' ✓ · '+s.errors+'/'+s.rules.maxErrors+' erros</div>'+(hard()?'':button('hint',icon('tip',18)+'Dica'))+button('history',icon('history',18)+'Registro'+(s.log.length?' · '+s.log.length:''));
}
function message(){
  return notice||(hard()&&s.stage!=='done'?s.log.at(-1)?.fact:s.message)||'';
}
function paintTime(){
  const counter=$('elapsed');
  if(!counter)return;
  const countdown=config.limit&&s.stage!=='done';
  const remaining=Math.ceil(timer.until-timer.elapsed);
  counter.textContent=clock(countdown?remaining:sec);
  $('time').classList.toggle('urgent',!!countdown&&remaining<=10);
}
function paintVitals(){
  visibleVitals=readings(s,sec);
  const [hr,sat,rr,sys,dia,et]=visibleVitals;
  [hr,sat,rr,sys+'/'+dia,et??'—'].forEach((v,i)=>{
    const el=$('v'+i);
    if(el)el.textContent=v;
  });
}
function sync(){
  const now=performance.now(),dt=(now-stamp)/1000;stamp=now;
  if(paused())return;
  const expired=tick(timer,dt),next=Math.floor(timer.elapsed);
  if(next!==sec||expired){sec=next;paintTime();paintVitals();}
  if(expired){
    const hint=suggest(s)[1];
    act(s,'timeout',null,sec);
    s.message+=' Para revisar — '+hint;
    s.log.at(-1).msg=s.message;
    saveRound();
    tab=0;update();report();return true;
  }
}
function update(){
  navigation();
  const {c,flags:f}=s;
  $('device').innerHTML=overlay(s);
  $('patient').innerHTML=`<div class="heading"><b>CASO ${pad(idx+1)}</b>${button('cases','Trocar caso '+icon('next',15),'link')}</div>
    <h1>${c.title}</h1><div class="tags"><strong>${c.name}</strong>${tags(c)}</div>
    <p>${c.story}</p>${button('chart',icon('clip',17)+'Ver prontuário','chart')}`;
  const metrics=[['FC','bpm','#60efa0'],['SpO₂','%','#45d9ff'],['FR','irpm','#ffdb6a'],['PA','mmHg','#e1a9ff'],['EtCO₂','mmHg','#f5f7ff']];
  $('monitor').innerHTML='<div class="heading">'+icon('monitor',19)+'Monitor <small>'+(s.stage==='done'?'FINAL':'<i></i> AO VIVO')+'</small></div>'+metrics.map(([name,unit,color],i)=>
    `<div class="metric" style="color:${color}"><div class="unit">${name}<small>${unit}</small></div>
    ${i<3?'<canvas width="340" height="108"></canvas>':''}
    <b id="v${i}" class="${(i===1&&s.v[1]<92)||(i===4&&s.v[5]===0)?'alarm':''}">${i===3?s.v[3]+'/'+s.v[4]:s.v[i===4?5:i]??'—'}</b></div>`).join('')+(s.v[5]!==null?'<canvas id="capno" width="500" height="55"></canvas>':'');
  document.body.classList.toggle('in-action',!!tab);
  $('feedback').innerHTML=!tab?button('history',nursingFeedback(),s.wrong||notice?'warning':''):'';
  paintVitals();drawPanel();
}
function examTable(){
  return '<div class="exam">'+s.c.exam.map((val,i)=>'<div><b>'+'ABCDE'[i]+'</b>'+val+'</div>').join('')+'</div>';
}
function chartGoals(){
  if(!s.flags.gear||s.c.care)return '';
  if(s.doses.infusion)return pumpScreen();
  const roles=s.flags.confirmed?['infusion']:['induction','paralysis'].filter(role=>!s.doses[role]);
  return roles.length?'<h3>Objetivos da equipe</h3>'+roles.map(role=>'<p>'+orderContext(s.c,role)+'</p>').join(''):'';
}
function scopePanel(){
  const poor=s.poor,done=s.stage==='verify';
  const info=poor?'Visão insuficiente':done?'Após a passagem':!s.positioned?(s.blade==='miller'?'Toque na epiglote para posicionar a lâmina reta.':'Toque na valécula para posicionar a lâmina.'):!s.lifted?'Lâmina posicionada.':'Toque na abertura glótica para passar o tubo.';
  return '<div class="camera"><div><i></i> VÍDEO · '+pad(s.attempts)+' / 02 <span>'+s.c.name+' · '+s.c.kg+' kg</span></div>'+
    airway({straight:s.blade==='miller',positioned:s.positioned,lifted:s.lifted,poor,blind:s.c.event==='blind',passed:done,hard:hard(),aim})+'</div>'+
    (hard()?(aim||!poor&&!s.positioned?'<small>Selecione o ponto anatômico na imagem.</small>':''):
    '<p>'+info+'</p>'+(done?order('verify','Checar capnografia, tórax, ausculta e profundidade',true):
    (s.positioned&&!s.lifted?order('lift','Elevar a lâmina sem alavancar',true):'')+order('abort','Interromper tentativa')));
}
function drawPanel(){
  const el=$('actions');el.hidden=!tab;
  el.className='glass'+(tab===4||tab===5&&phases[drug]?' wide':tab===6&&['scope','verify'].includes(s.stage)?' scopeView':'');
  if(!tab){el.innerHTML='';return;}
  const {c,flags:f,stage}=s;
  let body='';
  if(hard()&&tab===1)body=examTable();
  else switch(tab){
    case 1:
      body=(!f.exam?'<p>Verifique via aérea, respiração, circulação, estado neurológico e exposição.</p>'+order('exam','Avaliar ABCDE',true):examTable())+
       (!f.exam?'':!f.plan?'<h3>Qual é a sua conduta?</h3>'+order('iot','Indicar IOT em sequência rápida')+order('support','Manter suporte sem IOT'):order('finish','Reavaliar e concluir atendimento',true));break;
    case 2:
      body='<p>Observe a expansão do tórax e a resposta no monitor.</p>'+order('oxygen','Ofertar O₂ sem pressão positiva')+order('bag',stage==='rescue'?'Reoxigenar e mudar a estratégia':'Abrir via aérea e ventilar com bolsa e máscara a duas pessoas')+order('prep','Posicionar, pré-oxigenar e fazer checagem final');break;
    case 3:
      body='<p>Defina quem assume a via aérea, o preparo de medicações, o material e o resgate.</p>'+order('team',f.team?'Reconfirmar funções':'Chamar ajuda e delegar funções',true)+button('tab:4','Solicitar materiais à enfermagem'+icon('next'),'order');break;
    case 4:body=gearPanel();break;
    case 5:body=medicines();break;
    case 6:
      if(['scope','verify'].includes(stage))body=scopePanel();
      else if(stage==='deep')body=order('reposition','Corrigir profundidade com especialista e reconfirmar',true);
      else if(f.confirmed)body='<p>Posição confirmada. Continue monitorando a curva e a marca nos lábios.</p>'+button('tab:7','Abrir ventilador','order');
      else body='<p>Confira o plano de resgate e a oxigenação antes de instrumentar a via aérea.</p>'+order('scope','Iniciar laringoscopia',true);
      break;
    case 7: body=ventilator();break;
  }
  const [ic,title]=shortcuts[tab-1];
  const next=hard()||drug?0:suggest(s)[0];
  el.innerHTML='<div class="heading">'+icon(ic,23)+title+button('chart',c.age+' anos · '+c.kg+' kg','mini','Prontuário de '+c.name)+(stage==='scope'?'':ib('close','close','Fechar painel'))+'</div><div class="content">'+
   '<div role="status" class="note '+(s.wrong||notice?'warning':'')+'">'+nursingFeedback()+'</div>'+body+
   (s.log.length&&next&&next!==tab?button('tab:'+next,'Continuar em '+shortcuts[next-1][1]+icon('next',16),'jump'):'')+'</div>';
  el.querySelector('.content').scrollTop=0;
  if($('vc')) refreshVent();
}
function ventilator(){
  if(!s.flags.confirmed)return '<p>Em espera. A configuração fica disponível após confirmar a posição do tubo.</p>'+button('tab:6','Abrir intubação','order');
  if(s.stage==='disconnect')return order('dopes','Ventilar manualmente com O₂ e revisar DOPES',true)+order('ignore','Apenas aumentar a FiO₂');
  if(hard())return '<div class="manual"><h3>VCV</h3>'+[['vt','VC (mL/kg)'],['rate','FR (ciclos/min)'],['peep','PEEP (cmH₂O)'],['oxygen','FiO₂ (%)']].map(([k,label])=>'<label class="row">'+label+'<input type="text" inputmode="decimal" id="'+k+'" value="'+(s.vent?.[k]??'')+'"></label>').join('')+'</div>'+order('vent','Aplicar parâmetros',true);
  const preset=s.vent||{vt:6,rate:16,peep:5,oxygen:100};
  return '<div class="vent"><h3>VCV • Volume controlado</h3><div id="vc"></div>'+
    [['vt','VC','mL/kg',4,10,0.5],['rate','FR','ciclos/min',10,34,1],['peep','PEEP','cmH₂O',3,10,1],['oxygen','FiO₂','%',21,100,1]].map(([k,label,unit,min,max,step])=>
    `<label>${label}<output id="o${k}"></output><input type="range" aria-label="${label}" id="${k}" data-unit="${unit}" min="${min}" max="${max}" step="${step}" value="${preset[k]}"></label>`).join('')+'</div>'+order('vent','Aplicar parâmetros',true);
}
function ventValues(){
  return Object.fromEntries(['vt','rate','peep','oxygen'].map(key=>[key,numberInput($(key).value)]));
}
function refreshVent(){
  const v=ventValues();
  for(const [k,val] of Object.entries(v)) $('o'+k).textContent=String(val).replace('.',',')+' '+$(k).dataset.unit;
  $('vc').textContent='VC '+(v.vt*s.c.kg).toLocaleString('pt-BR')+' mL  ·  '+(v.vt*s.c.kg*v.rate/1000).toFixed(2).replace('.',',')+' L/min';
}
function show(title,body,kind=''){
  if(sync())return;

  dialog.className=kind;
  dialog.innerHTML='<div class="heading"><h2 id="title">'+title+'</h2>'+ib('close','close','Fechar')+'</div><section>'+body+'</section>';
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function closeDialog(){dialog.close();stamp=performance.now();}
function historyList(){
  return storageWarning()+reviewLog(s.log,hard()&&s.stage!=='done');
}
function report(){
  show(s.gaveUp?'Desistência registrada':s.gameOver?'Game Over':s.timeout?'Tempo esgotado':s.failed?'Resgate pela equipe':'Atendimento concluído',
    sessionSummary(roundData())+'<p>'+s.c.title+' · '+s.attempts+' tentativa(s) de IOT · Índice '+s.score+' / 100</p>'+
    '<div class="note '+(s.failed?'warning':'')+'">'+s.message+'</div>'+
    storageWarning()+discussion(s.c)+
    (s.failed?'<p class="warning">Caso não concluído. Pontos parciais.</p>':'')+
    (Object.keys(s.doses).length||s.c.care&&s.c.care!=='watch'?'<h3>Conferência de doses</h3>'+(s.c.care?[s.c.care]:Object.keys(s.doses)).map(k=>'<p>'+(s.doses[k]||calculation(s.c,k)).solution+'</p>').join(''):'')+
    '<small>O índice é o saldo dividido pelos pontos ganhos, com mínimo de zero. A pontuação mede adesão ao roteiro.</small>'+
    button('start:'+idx,'Repetir caso','order')+button('cases','Escolher outro caso','order primary')+
    button('archive','Histórico de partidas','order')+button('quiz','Praticar no quiz','order')+
    '<h3>Revisão das decisões</h3>'+historyList(),'review');
}
function runAction(key,data){
  if(sync()||s.stage==='done')return;
  if(['iot','support'].includes(key)&&s.flags.exam&&!s.flags.plan&&!data)return explainPlan(key);
  if(key==='gear'&&!hard()&&$('tube'))data={items:[...document.querySelectorAll('.item input:checked')].map(el=>+el.value),tube:+$('tube').value,blade:s.blade,cuff:s.cuff};
  if(key==='vent'&&$('vt'))data=ventValues();
  const before=progressKey(s);
  const oldStage=s.stage;
  const rx=key==='calculate'||key==='program';
  const attempt=rx||key==='asthma'||key==='croup';
  const draft=attempt?{...data}:null;
  act(s,key,data,sec);
  const entry=s.log.at(-1);
  if(attempt&&!rx&&data&&s.wrong){
    const shown=v=>Number.isFinite(numberInput(v))?decimal(numberInput(v)):'inválido';
    entry.msg+=' Resposta registrada para '+prescriptions[data.drug].name+' — '+shown(data.mg)+' mg e '+shown(data.ml)+' mL'+(key==='asthma'?', '+shown(data.mcg)+' µg inalados':'')+'.';
  }
  if(key==='gear'&&data){
    const plan=hard()?airwayKit.parse(data.written||{}):data;
    entry.msg+=' Seleção — '+({mac:'Macintosh',miller:'Miller'}[plan.blade]||'lâmina não reconhecida')+', '+({with:'com cuff',without:'sem cuff'}[plan.cuff]||'tipo de tubo não reconhecido')+', '+decimal(plan.tube)+' mm.';
    if(hard()&&data.written)entry.msg+=' Pedido digitado — '+data.written.list;
    else entry.msg+=' Pedido — '+plan.items.map(i=>airwayKit.labels[i]).join(' · ')+'.';
  }
  if(key==='vent'&&data)entry.msg+=' Parâmetros — VC '+decimal(data.vt)+' mL/kg, FR '+data.rate+', PEEP '+data.peep+', FiO₂ '+data.oxygen+'%.';
  entry.fact=observation(s,entry);
  if(hard()&&data?.written&&s.wrong&&s.flags.plan&&s.flags.team){
    const parsed=airwayKit.parse(data.written);
    entry.fact=parsed.ambiguous?'Liste apenas os itens solicitados, sem negações.':
      parsed.missing.length?'Pedido incompleto. Itens ausentes ou não reconhecidos na lista de materiais — '+parsed.missing.length+'.':
      'Pedido não confirmado. Confira os itens adicionais e as especificações.';
  }
  if(hard()&&s.flags.confirmed&&!s.doses.infusion&&!s.wrong&&['verify','reposition'].includes(key))entry.fact+=' '+orderContext(s.c,'infusion');
  entry.v=readings(s,sec);
  saveRound();
  notice='';aim=false;
  if(!s.wrong&&before!==progressKey(s)&&!(oldStage==='scope'&&s.stage==='scope'))renew(timer,s.stage);
  if(s.stage==='done'){
    if(!s.failed){
      completed[idx]=Math.max(Number(completed[idx])||0,s.score);
      try{localStorage.setItem('iot-v1',JSON.stringify(completed));}catch{}
    }
    tab=0;update();report();return;
  }
  if(!s.wrong||!attempt)drug='';
  if(hard()){
    tab=['scope','verify'].includes(s.stage)?6:s.wrong&&(attempt||key==='gear'||key==='vent')?tab:0;
    if(key==='exam'&&s.flags.exam&&!s.wrong)tab=1;
    if(['program','sedate'].includes(key)&&!s.wrong){tab=5;drug='infusion';}
  }else if(s.stage==='rescue')tab=2;
  update();
  if(s.wrong&&attempt){
    if(rx){
      const form=$('rxForm');
      if(form)for(const [name,value] of Object.entries(draft)){
        if(form.elements[name])form.elements[name].value=value;
      }
    }else for(const k of ['mg','ml','mcg'])if($(k))$(k).value=draft[k]||'';
  }
}
function submitCommand(raw){
  if(!hard()||s.stage==='done'||!raw.trim())return;
  const key=interpret(raw,s);
  if(!key||key==='position'&&s.stage==='scope'){
    notice=key?'Seleção anatômica pendente ou campo insuficiente.':'Comando não reconhecido. Reformule com uma única conduta curta.';
    update();return;
  }
  $('command').value='';notice='';drug='';
  if(s.stage==='scope'&&key==='pass'&&s.lifted){aim=true;tab=6;update();return;}
  if(['scope','deep','verify','rescue','disconnect'].includes(s.stage)){
    if(key==='gear'||key==='vent'||key==='induction'||key==='paralysis')return runAction('other');
    return runAction(key);
  }
  const named=agentIn(raw);
  if(key==='induce'&&named)return runAction(key,{agent:named});
  if(key==='block'&&named)return runAction(key,{agent:named});
  if(key==='inspectPump'){
    if(s.doses.infusion){drug='infusion';tab=5;}
    else notice=s.flags.confirmed?orderContext(s.c,'infusion'):'Canal sem programação.';
    update();return;
  }
  if(key==='sedate'&&named)return runAction(key,{agent:named});
  if(key==='sedate'&&!s.doses.infusion&&s.flags.confirmed){
    notice='Informe o fármaco para este canal. '+orderContext(s.c,'infusion');update();return;
  }
  if(phases[key]){
    if(!named||s.c.care||!s.flags.gear||(key==='infusion'&&!s.flags.confirmed)){
      notice=!named?'Informe um fármaco por vez.':'Etapa indisponível neste contexto.';update();return;
    }
    selectedAgent=named;drug=key;tab=5;update();return;
  }
  if(['asthma','croup'].includes(key)){
    drug=key;tab=5;update();return;
  }
  if(key==='gear'||key==='vent'){
    if(key==='vent'&&!s.flags.confirmed){notice='Dispositivo indisponível.';update();return;}
    tab=key==='gear'?4:7;update();return;
  }
  runAction(key);
}
function guide(){
  const list=chapters();
  const [title,art,...paragraphs]=list[chapter];
  const phase=['Fundamentos','Avaliação','Preparação','Preparação','Preparação','Preparação','Sequência rápida','Procedimento','Confirmação','Manutenção','Treinamento','Referências'][chapter];
  const index=list.map(([name],i)=>button('chapter:'+i,'<span>'+pad(i+1)+'</span>'+name,i===chapter?'current':'')).join('');
  const prev=chapter?button('chapter:'+(chapter-1),'Anterior','order'):'';
  const next=chapter<list.length-1?button('chapter:'+(chapter+1),list[chapter+1][0]+icon('next',16),'order primary'):button('close','Voltar ao simulador','order primary');
  show('Guia de IOT pediátrica',studyNav()+'<div class="book"><div class="contents" role="navigation" aria-label="Capítulos">'+index+'</div>'+
    '<article><div class="lessonPhase">'+phase+' · '+pad(chapter+1)+' de '+list.length+'</div><h2>'+title+'</h2>'+
    '<div class="illustration">'+art+'</div>'+renderLesson(paragraphs)+'<div class="lessonNav">'+prev+next+'</div></article></div>','guide');
  const current=dialog.querySelector('.contents .current');
  if(current?.parentElement){
    const box=current.parentElement;
    box.scrollTop=Math.max(0,current.offsetTop-box.clientHeight/2);
    box.scrollLeft=Math.max(0,current.offsetLeft-box.clientWidth/2);
  }
}
function handle(value){
  const [key,param]=value.split(':');const n=+param;
  const c=s.c;
  if(sync())return;
  if(key==='giveUp'&&s.stage!=='done')return show('Desistir deste caso?',
    '<p>O histórico registrará a desistência e manterá seus pontos parciais. A tentativa será encerrada.</p>'+
    button('confirmGiveUp','Sim, desisto','order giveUp')+button('close','Continuar o caso','order primary'));
  if(key==='confirmGiveUp'&&dialog.open&&s.stage!=='done'){closeDialog();return runAction('giveUp');}
  if(key==='settings')return preferences();
  if(key==='study'||(key==='archive'&&hard()&&s.stage!=='done'&&s.log.length)){
    if(s.log.length)return show('Encerrar a partida para revisar?', '<p>No modo difícil, o estudo e a revisão detalhada ficam disponíveis fora da partida. Esta tentativa ficará registrada como interrompida.</p>'+button('leave:'+key,'Encerrar e revisar','order primary')+button('close','Retomar','order'));
    return guide();
  }
  if(key==='leave'){
    saveRound();s.stage='done';s.failed=true;s.interrupted=true;s.message='Partida interrompida para revisão.';
    tab=0;update();return param==='archive'?archive():guide();
  }
  if(key==='archive'){archiveFilter=-1;archivePage=0;return archive();}
  if(key==='page'){archivePage=n;return archive();}
  if(key==='round')return roundDetails(n);
  if(hard()&&['tab','hint','drug'].includes(key))return;
  if(hard()&&s.log.length&&s.stage!=='done'&&['guide','chapter','quiz','flowchart','practice','practiceInduction','practicePump'].includes(key))return;
  if(studyAction(key,param))return;
  if(key==='drug'){
    if(phases[param]&&(!s.flags.gear||s.c.care)){
      notice='Confira a indicação e os materiais antes de abrir o preparo.';update();return;
    }
    if(s.doses[param]){notice=s.doses[param].solution;update();return;}
    drug=param;notice='';update();return;
  }
  if(key==='act')return runAction(param);
  if(['miss','pass','position'].includes(key)){
    if(hard()&&s.lifted&&!aim&&!s.poor){
      notice='Digite a conduta antes de selecionar a região.';update();return;
    }
    return runAction(key);
  }
  if(key==='home'||key==='close'){
    if(dialog.open)closeDialog();else{
      if(drug&&!hard())tab=5;else tab=s.stage==='scope'?6:0;
      drug='';notice='';update();
    }return;
  }
  if(key==='tab'){
    if(s.stage==='done')return report();
    closeDialog();drug='';notice='';tab=s.stage==='scope'?6:tab===n?0:n;update();return;
  }
  if(key==='start')return start(n);
  if(key==='pick'||key==='restart'){
    const target=key==='restart'?idx:n;
    if(!s.log.length||s.stage==='done')return start(target);
    return show('Iniciar '+cases[target].title+'?','<p>Esta tentativa será salva no histórico como interrompida.</p>'+button('start:'+target,'Iniciar caso','order primary')+button('close','Cancelar','order'));
  }
  if(key==='cases')return show('Casos clínicos','<div class="row"><span>'+Object.keys(completed).length+' de '+cases.length+' concluídos</span>'+button('pick:'+((idx+1+Math.floor(Math.random()*(cases.length-1)))%cases.length),icon('dice',18)+'Caso aleatório','chart')+'</div><div class="grid">'+cases.map((ca,i)=>button('pick:'+i,`<small>CASO ${pad(i+1)} · ${ca.level}</small><strong>${ca.title}</strong><span>${ca.name} · ${ca.age} anos · ${ca.kg} kg</span><em>${completed[i]!=null?'Concluído · '+Number(completed[i])+'/100':i===idx?'Caso atual':'Iniciar caso'} ${icon('next',15)}</em>`,'casecard '+(i===idx?'current':''))).join('')+'</div>','cases');
  if(key==='chapter'){chapter=n;return guide();}
  if(key==='guide')return guide();
  if(key==='hint'){
    const [step,tip]=suggest(s);
    return show('Dica do plantão','<p>'+tip+'</p>'+button('close','Voltar ao atendimento','order primary')+(step&&step!==tab?button('tab:'+step,'Abrir '+shortcuts[step-1][1],'order'):''));
  }
  if(key==='chart')return show('Prontuário de '+c.name,'<div class="tags">'+tags(c)+'</div><h3>'+c.title+'</h3><p>'+c.story+'</p><h3>Achados na admissão</h3>'+(s.flags.exam?examTable():'<p>Sem achados registrados.</p>')+'<h3>Evolução</h3><p>'+(message()||'Aguardando conduta.')+'</p>'+chartGoals()+'<small>Paciente fictício. O mesmo manequim representa todos os casos.</small>');
  if(key==='history')return s.stage==='done'&&!s.interrupted?report():show('Registro de ações',sessionSummary(roundData())+historyList(),'review');
  if(key==='pause')return show('Simulação pausada','<p>'+c.title+' · '+clock(sec)+'</p>'+button('close','Retomar simulação','order primary')+button('restart','Reiniciar caso','order'));
  if(key==='sound'){beep=!beep;enableMonitor();navigation();}
  if(key==='full'){
    if(!document.fullscreenEnabled)return show('Tela cheia','<p>Use F11 no navegador para alternar a tela cheia.</p>');
    (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>show('Tela cheia','<p>Use F11 no navegador para alternar a tela cheia.</p>'));
  }
}
document.addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.target;
  if(form.id==='reasonForm')return sendPlan(form);
  if(studySubmit(form))return;
  if(form.id==='preferences'){
    rules=scoringRules({reward:$('reward')?.value,penalty:$('penalty')?.value,maxErrors:$('maxErrors')?.value});
    try{localStorage.setItem('iot-points',JSON.stringify(rules));}catch{storageIssue=true;}
    config=settingsFor({mode:form.elements.mode.value,limit:$('timed').checked?$('seconds').value:0});
    try{localStorage.setItem('iot-settings',JSON.stringify(config));}catch{}
    start(idx);return;
  }
  if(dialog.open||sync()||s.stage==='done')return;
  if(form.id==='commandForm')return submitCommand($('command').value);
  if(form.id==='kitForm'&&hard()&&!s.flags.gear){
    s.kitDraft=readKit(form);
    return runAction('gear',{written:s.kitDraft});
  }
  if(form.id==='rxForm'){
    const role=form.dataset.key;
    const data={drug:role};
    for(const name of ['agent','unit','mode','strength','perKg','amount','volume'])data[name]=form.elements[name]?.value;
    return runAction(role==='infusion'?'program':'calculate',data);
  }
  if(form.id==='doseForm'){
    const key=form.dataset.key;
    runAction(key,{drug:key,mg:$('mg').value,ml:$('ml').value,mcg:$('mcg')?.value});
  }
});
dialog.addEventListener('change',e=>{
  if(e.target.id==='practiceKg'){weightIndex=+e.target.value;practice();}
  if(e.target.id==='practiceDrug'){practiceIndex=+e.target.value;practice();}
  if(e.target.id==='filterCase'){archiveFilter=Number(e.target.value);archivePage=0;archive();}
  if(e.target.id==='timed')$('seconds').disabled=!e.target.checked;});
dialog.addEventListener('close',()=>{stamp=performance.now();});
document.addEventListener('visibilitychange',()=>{stamp=performance.now();});
document.addEventListener('click',e=>{
  if(!e.target.closest('[data-do="sound"]'))enableMonitor();
  const b=e.target.closest('[data-do]');
  if(b)handle(b.dataset.do);
  else if(e.target===dialog){
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();
  }
});
document.addEventListener('keydown',e=>{
  enableMonitor();
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='Enter'&&e.target.matches('path[data-do]'))return handle(e.target.dataset.do);
  if(dialog.open||(e.key!=='Escape'&&e.target.matches('input,select,textarea')))return;
  if(e.key==='Escape')handle('close');
  if(/^[1-7]$/.test(e.key))handle('tab:'+e.key);
});
function readKit(form){
  return Object.fromEntries(['blade','cuff','tube','list'].map(k=>[k,form.elements[k].value]));
}
$('actions').addEventListener('input',e=>{
  if(e.target.form?.id==='kitForm'){s.kitDraft=readKit(e.target.form);return;}
  if(e.target.type==='range')refreshVent();
  if(e.target.type==='radio'&&['blade','cuff'].includes(e.target.name))s[e.target.name]=e.target.value;
  if(e.target.type==='checkbox')s.gear=[...document.querySelectorAll('.item input:checked')].map(el=>+el.value);
  if(e.target.id==='tube')s.tube=+e.target.value;
});
setInterval(sync,100);
let heartPhase=0,breathPhase=0;
let phase=0,lastFrame=0;
function trace(i,x){
  if(i===0)return .11*Math.exp(-((x-.18)**2)/.001)-.14*Math.exp(-((x-.33)**2)/.00025)+.92*Math.exp(-((x-.375)**2)/.00027)-.32*Math.exp(-((x-.425)**2)/.0003)+.23*Math.exp(-((x-.67)**2)/.006);
  if(i===1)return .85*Math.exp(-((x-.32)**2)/.016)+.32*Math.exp(-((x-.6)**2)/.02);
  if(i===2)return .41*Math.sin(2*Math.PI*x)+.07*Math.sin(4*Math.PI*x);
  return x>.25&&x<.78?.7+x*.13:0;
}
function frame(now){
  requestAnimationFrame(frame);
  if(now-lastFrame<32)return;
  const dt=Math.min(80,now-lastFrame)/1000; lastFrame=now;
  if(paused()&&document.querySelector('#monitor canvas')?.dataset.painted)return;
  phase+=dt;
  const [hr,,rr,,,co2]=visibleVitals;
  heartPhase+=dt*hr/60;breathPhase+=dt*rr/60;
  if(!paused()&&beep&&audio?.state==='running'&&phase-lastBeat>=60/hr){
    lastBeat=phase;
    const osc=audio.createOscillator(), gain=audio.createGain(),t=audio.currentTime;
    osc.frequency.value=visibleVitals[1]<92?630:860;gain.gain.value=.045;
    gain.gain.exponentialRampToValueAtTime(.0001,t+.09);osc.connect(gain).connect(audio.destination);
    osc.start();osc.stop(t+.1);
  }
  document.querySelectorAll('#monitor canvas').forEach((cv,i)=>{
    const ctx=cv.getContext('2d'),w=cv.width,h=cv.height;
    ctx.clearRect(0,0,w,h);
    ctx.strokeStyle=i===3?'#f7f7fc':cv.parentElement.style.color;ctx.lineWidth=3.2;ctx.lineJoin='round';ctx.beginPath();
    const freq=(i<2?hr:rr)/60,span=[1.36,1.36,9,10][i];
    for(let j=0;j<=w;j++){
      const x=(1000+(i<2?heartPhase:breathPhase)+(j/w-1)*span*freq)%1;
      const a=!freq||(i===3&&!co2)?0:trace(i,x);
      ctx.lineTo(j,h*([.66,.8,.5,.9][i]-a*(i===0?.64:.77)));
    }
    ctx.stroke();cv.dataset.painted='true';
  });
}
start(Math.floor(Math.random()*cases.length));
enableMonitor();
requestAnimationFrame(frame);

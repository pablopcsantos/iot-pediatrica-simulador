'use strict';
// Recognize one order at a time. Never treat an unknown string as an intervention.
const lexicon={
  exam:/\b(abcde?|avaliacao|examinar|examino|exame fisico|avaliar|avalio)\b/,
  bag:/\b(ambu|bvm|bolsa|reoxigen\w*|ventilacao (manual|assistida)|ventilar com mascara|ventilar|ventilo|ventilacao com mascara)\b/,
  team:/\b(ajuda|apoio|equipe|deleg\w+|funcoes|distribuir tarefas|anestesista|reforco)\b/,
  gear:/\b(materiais|material|equipamentos?|kit|carrinho|bandeja|lamina|instrumental)\b/,
  prep:/\b(preparo final|pre ?oxigen\w*|checagem final|checklist|posicionar (o )?(paciente|cabeca|crianca))\b/,
  induction:/\b([ck]etamina|quetamina|ketamine)\b/,
  paralysis:/\b(rocuronio|rocuronium)\b/,
  induce:/\b(induz\w*|inducao|hipnose)\b/,
  block:/\b(bloque\w*|paralis\w*|relaxante muscular)\b/,
  scope:/\b(laringoscop\w+|videolaringoscop\w+|expor a via aerea)\b/,
  position:/\b(valecula|posicionar a lamina|posicionar lamina)\b/,
  lift:/\b(elev\w+|levant\w+|tracion\w+|expor (a )?glote)\b/,
  pass:/\b(pass\w*|avanc\w*|inser\w*|introduz\w*) (o )?(tubo|tot|t\w+ endotraqueal)\b/,
  abort:/\b(abort\w+|interromp\w+|suspender|parar|recuar|desistir|retirar (a )?lamina)\b/,
  verify:/\b(capno\w*|auscult\w*|etco2|confirmar|verificar (a )?posicao|checar (o )?tubo|verifico (o )?tubo)\b/,
  reposition:/\b(reposicion\w*|tracionar (o )?tubo|recuar (o )?tubo|corrigir (a )?(posicao|profundidade)|retirar alguns)\b/,
  sedate:/\b(sed\w*|analges\w*|analgosed\w*|manutencao)\b/,
  vent:/\b(ventilador|ventilacao mecanica|vm|vcv|parametros|ventilacao invasiva)\b/,
  dopes:/\b(dopes?|circuito|reconectar|desconexao|reconecto|conexao)\b/,
  asthma:/\b(salbutamol|albuterol|broncodilat\w+|asma)\b/,
  croup:/\b(crupe|croup|corticoide|corticosteroide|prednisolona)\b/,
  watch:/\b(observ\w*|vigiar|investig\w+|vigilancia)\b/,
  finish:/\b(reavali\w+|conclu\w+|finaliz\w+|encerr\w+|transfer\w+|uti|terminar)\b/
};
function interpret(raw,s){
  let t=raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('₂','2')
    .replace(/[^a-z0-9]+/g,' ').trim();
  if(!t||/\b(ou|talvez|depois|entao|mg|ml|evitar|adiar|aguardar|cancelar)\b/.test(t)||raw.includes('?'))return null;
  if(/^(nao (indico |indicar |realizar |fazer )?(iot|intuba[rc]\w*|intubo)|(?:manter |mantenho |continuar )?(suporte|tratamento (?:clinico|conservador))(?: (?:sem|nao invasivo sem) (iot|intubacao))?|sem (iot|intubacao)|suporte nao invasivo)$/.test(t))return 'support';
  t=t.replace('sem alavancar','').replace('sem pressao positiva','');
  if(/\b(nao|sem|nunca|contraindico|suspendo|contraindicado)\b/.test(t))return null;
  const matches=new Set(Object.entries(lexicon).filter(([,re])=>re.test(t)).map(([k])=>k));
  const remove=(...keys)=>keys.forEach(k=>matches.delete(k));
  if(matches.has('asthma'))remove('croup');
  if(matches.has('reposition'))remove('lift','abort','verify');
  if(matches.has('abort'))remove('scope','gear');
  if(matches.has('lift')||matches.has('position')||matches.has('scope'))remove('gear');
  if(matches.has('verify')||matches.has('finish'))remove('exam');
  if(matches.has('vent'))remove('bag');
  if(matches.has('dopes'))remove('vent','bag','watch');
  if(matches.has('prep'))remove('bag');
  if(matches.has('induction'))remove('induce');
  if(matches.has('paralysis'))remove('block');
  if(matches.has('team')&&/\b(delegar|distribuir)\b/.test(t))remove('gear');
  if(matches.size>1)return null;
  if(matches.size&&/\b(e|apos|antes) (indicar |fazer )?(iot|intuba\w+|oxigenio|o2)\b/.test(t)&&!matches.has('bag'))return null;
  if(matches.size){
    const [key]=matches;
    if(key==='bag'&&s.stage==='disconnect')return 'dopes';
    if(key==='induction'&&s.doses.induction&&!t.includes('prepar'))return 'induce';
    if(key==='paralysis'&&s.doses.paralysis&&!t.includes('prepar'))return 'block';
    return key;
  }
  if(/\b(iot|intub\w*|sri|isr)\b/.test(t))return s.stage==='ready'?'scope':s.stage==='scope'?'pass':'iot';
  if(/\b(o2|oxigen\w*|ofertar oxigenio|cateter nasal|mascara com reservatorio)\b/.test(t))return 'oxygen';
  return null;
}
// During the blind exercise give findings, never the engine's coaching or next step.
function observation(s,entry){
  if(entry.loss&&entry.action==='vent'&&/^EtCO₂|^SpO₂|^Oxigenação/.test(entry.msg))return 'Parâmetros aplicados. Resposta fora do alvo do caso.';
  if(entry.loss)return 'Conduta bloqueada neste contexto.';
  const facts={
    exam:'Exame registrado.',bag:'Há expansão torácica bilateral. Ventilação assistida em curso.',
    oxygen:'Saturação atualizada no monitor.',team:'Equipe presente e funções distribuídas.',
    gear:'Material conferido.',prep:'Checagem concluída.',iot:'IOT indicada.',support:'Suporte sem IOT definido.',
    calculate:'Preparo conferido. Nenhum fármaco administrado.',induce:'Hipnose confirmada.',block:'Bloqueio estabelecido.',
    scope:s.poor?'Campo obstruído. Queda da SpO₂.':'Campo visual disponível.',
    position:'Ponta posicionada.',lift:'Campo exposto.',pass:'Tubo introduzido. Ventilação manual em curso.',
    abort:'Tentativa interrompida.',verify:s.stage==='deep'?'Curva sustentada e murmúrio ausente à esquerda. Marca avançada.':'Curva sustentada e expansão bilateral. Tubo fixado.',
    reposition:'Expansão bilateral e curva sustentada.',sedate:'Sedoanalgesia em curso.',
    vent:s.stage==='disconnect'?'Baixa pressão. Tórax imóvel e conexão solta.':'Parâmetros aplicados. Resposta no monitor.',
    dopes:'Ventilação retomada, curva presente.',watch:'Consciência em recuperação.',
    asthma:'Menor esforço respiratório.',croup:'Confortável em repouso.'
  };
  return facts[entry.action]||'Registro atualizado.';
}
if(typeof module!=='undefined')module.exports={interpret,observation};

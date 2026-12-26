'use strict';
// Dialogue is kept as plain text so a voice track can reuse the same lines.
function nurseLine(state,feedback){
  const last=state.log.at(-1);
  if(!last)return 'Sou a Lia, enfermeira do plantão. '+state.c.name+' está no monitor. Qual é sua primeira conduta?';
  if(state.stage==='done'||last.loss)return feedback;
  const lines={
    team:'Já distribuímos as funções. Estou com o acesso e o preparo das medicações.',
    calculate:'Conferi o preparo com você. Ainda não administrei a medicação.',
    program:'Conferi a programação da bomba. O canal continua em espera.',
    sedate:'Iniciei a infusão. Vou acompanhar o monitor com você.',
    exam:'Registrei o exame. '+(state.flags.plan?'Vou acompanhar a evolução.':'Qual é o seu plano?'),
    support:'Entendido, seguimos sem IOT por enquanto. Vou acompanhar a respiração.',
    iot:'Entendido, vamos preparar a intubação. Estou à disposição.',
    gear:'Material conferido. O equipamento de resgate está disponível.'
  };
  if(last.action==='bag'&&state.flags.bag&&last.outcome==='right'&&state.attempts===0)
    return 'O tórax expande com a bolsa. A respiração espontânea ainda é insuficiente.';
  return lines[last.action]||feedback;
}
function nurseBubble(line){
  return '<span class="lia"><span class="portrait" aria-hidden="true">👩🏽‍⚕️</span><span class="speech"><b>Enfermeira Lia</b>'+safe(line)+'</span></span>';
}
function nursingFeedback(){
  if(notice||s.stage==='done')return safe(message());
  const feedback=message(),line=nurseLine(s,feedback);
  const detail=!hard()&&feedback&&feedback!==line?'<span class="clinical">'+safe(feedback)+'</span>':'';
  return nurseBubble(line)+detail;
}
function discussion(c){
  return '<h3>Discussão do caso</h3><p><b>'+(c.care?'Manter suporte e reavaliar':'Indicar IOT')+'</b></p><p>'+c.reason+'</p>'+
    '<div class="note">Compare sua justificativa com estes achados.<ul>'+c.evidence.slice(0,2).map(t=>'<li>'+t+'</li>').join('')+'</ul></div>';
}
function explainPlan(action){
  const title=action==='iot'?'Indicar IOT':'Manter suporte sem IOT';
  let answer;
  if(hard()){
    answer='<label for="reasonText">Relacione os achados do caso à conduta em uma frase.</label>'+
      '<textarea id="reasonText" name="reason" rows="4" required maxlength="600" placeholder="Minha justificativa clínica…"></textarea>'+
      '<small>A resposta fica no histórico local para comparação com o modelo. Só a conduta recebe nota automática. Use apenas dados fictícios.</small>';
  }else{
    const ids=[0,1,2,3];
    for(let i=ids.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [ids[i],ids[j]]=[ids[j],ids[i]];
    }
    answer='<fieldset><legend>Marque um ou mais achados que sustentam sua decisão.</legend>'+
      ids.map(i=>'<label class="choice"><input type="checkbox" name="finding" value="'+i+'">'+s.c.evidence[i]+'</label>').join('')+'</fieldset>';
  }
  show(title,nurseBubble('Quais achados de '+s.c.name+' justificam essa decisão?')+
    '<form id="reasonForm" data-plan="'+action+'">'+answer+'<p class="warning" id="reasonError" role="alert"></p>'+
    '<button type="submit" class="order primary">Confirmar decisão</button>'+button('close','Rever conduta','order')+'</form>','review');
}
function sendPlan(form){
  if(!dialog.open||s.stage==='done'||s.flags.plan)return;
  const data=hard()?{text:form.elements.reason.value.trim()}:
    {ids:[...form.querySelectorAll('input:checked')].map(el=>Number(el.value))};
  if(hard()?!checkReason(s.c,s.mode,data).valid:!data.ids.length){
    $('reasonError').textContent=hard()?'Escreva uma frase com os achados que orientaram a decisão.':'Selecione ao menos um motivo.';
    return;
  }
  closeDialog();
  runAction(form.dataset.plan,data);
}
function enableMonitor(){
  if(!beep||typeof AudioContext==='undefined')return;
  try{
    audio??=new AudioContext();
    if(audio.state==='suspended')audio.resume().catch(()=>{});
  }catch{beep=false;navigation();}
}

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
let s,idx,tab,sec,chapter=0,beep=false,audio,lastBeat=0,completed={};
try{completed=JSON.parse(localStorage.getItem('iot-v1')||'{}')||{};}catch{}
function start(i){
  idx=i;s=createCase(cases[i]);sec=0;tab=0;closeDialog();update();
}
function navigation(){
  $('navigation').innerHTML=button('home',icon('sim')+'Simulador','selected')+button('cases',icon('cases')+'Casos clínicos')+button('guide',icon('guide')+'Guia de IOT');
  $('options').innerHTML=ib(beep?'volume':'mute','sound',beep?'Silenciar monitor':'Ativar som do monitor')+ib('full','full','Alternar tela cheia');
  $('time').innerHTML=icon('clock',18)+'<strong id="elapsed">'+clock(sec)+'</strong>'+ib('pause','pause','Pausar simulação')+ib('reset','restart','Reiniciar caso');
  $('bar').innerHTML=shortcuts.map(([i,name],k)=>button('tab:'+(k+1),icon(i,26)+'<span>'+name+'</span><kbd>'+(k+1)+'</kbd>',(tab===k+1?'active ':'')+(k===6&&!s.flags.confirmed?'idle':''))).join('');
  $('tools').innerHTML=button('hint',icon('tip',18)+'Dica')+button('history',icon('history',18)+'Registro'+(s.log.length?' · '+s.log.length:''));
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
  $('feedback').innerHTML=!tab&&s.message?button('history',icon(s.wrong?'alert':'check',20)+s.message,s.wrong?'warning':''):'';
  drawPanel();
}
function examTable(){
  return '<div class="exam">'+s.c.exam.map((val,i)=>'<div><b>'+'ABCDE'[i]+'</b>'+val+'</div>').join('')+'</div>';
}
function drawPanel(){
  const el=$('actions');el.hidden=!tab;
  if(!tab){$('time').style.visibility='visible';return;}
  const {c,flags:f,stage}=s;
  let body='';
  switch(tab){
    case 1:
      body=(!f.exam?'<p>Verifique via aérea, respiração, circulação, estado neurológico e exposição.</p>'+order('exam','Avaliar ABCDE',true):examTable())+
       (!f.plan?'<h3>Qual é a sua conduta?</h3>'+order('iot','Indicar IOT em sequência rápida')+order('support','Manter suporte sem IOT'):order('finish','Reavaliar e concluir atendimento',true));break;
    case 2:
      body='<p>Observe a expansão do tórax e a resposta no monitor.</p>'+order('oxygen','Ofertar O₂ sem pressão positiva')+order('bag',stage==='rescue'?'Reoxigenar e mudar a estratégia':'Abrir via aérea e ventilar com bolsa e máscara a duas pessoas')+order('prep','Posicionar, pré-oxigenar e fazer checagem final');break;
    case 3:
      body='<p>Defina quem assume a via aérea, o preparo de medicações, o material e o resgate.</p>'+order('team',f.team?'Reconfirmar funções':'Chamar ajuda e delegar funções',true)+button('tab:4','Solicitar materiais à enfermagem'+icon('next'),'order');break;
    case 4:
      body='<p>Selecione os itens para o técnico conferir.</p>'+materials.map((m,i)=>`<label class="item"><input type="checkbox" value="${i}" ${s.gear.includes(i)?'checked':''} ${f.gear?'disabled':''}>${m}</label>`).join('')+
      '<label class="row">Tubo com cuff<select id="tube" '+(f.gear?'disabled':'')+'><option value="0">Calibre</option>'+[3,3.5,4,4.5,5,5.5,6,6.5].map(t=>'<option value="'+t+'" '+(s.tube===t?'selected':'')+'>'+t.toFixed(1).replace('.',',')+' mm</option>').join('')+'</select></label>'+(f.gear?'<p>Pedido conferido pela equipe.</p>':order('gear','Enviar pedido',true));break;
    case 5:
      body='<p>Escolhas supervisionadas. Doses individualizadas pela equipe do caso.</p><h3>Sequência rápida</h3>'+order('induce','Induzir com cetamina')+order('block','Bloquear com rocurônio')+order('sedate','Iniciar sedoanalgesia pós-IOT')+'<h3>Tratamento e observação</h3>'+Object.entries(plans).map(([k,v])=>order(k,v)).join('');break;
    case 6:
      if(stage==='scope'){
        body=larynx(s.lifted,s.poor)+(!s.lifted?order('lift','Elevar a lâmina sem alavancar'):'')+order('abort','Interromper tentativa');
      }else if(stage==='verify')body=order('verify','Checar capnografia, tórax, ausculta e profundidade',true);
      else if(stage==='deep')body=order('reposition','Corrigir profundidade com especialista e reconfirmar',true);
      else if(f.confirmed)body='<p>Posição confirmada. Continue monitorando a curva e a marca nos lábios.</p>'+button('tab:7','Abrir ventilador','order');
      else body='<p>Confira o plano de resgate e a oxigenação antes de instrumentar a via aérea.</p>'+order('scope','Iniciar laringoscopia',true);
      break;
    case 7: body=ventilator();break;
  }
  const [ic,title]=shortcuts[tab-1];
  const next=suggest(s)[0];
  el.innerHTML='<div class="heading">'+icon(ic,23)+title+button('chart',c.age+' anos · '+c.kg+' kg','mini','Prontuário de '+c.name)+ib('close','close','Fechar painel')+'</div><div class="content">'+
   (s.message?'<div role="status" class="note '+(s.wrong?'warning':'')+'">'+s.message+'</div>':'')+body+
   (s.log.length&&next&&next!==tab?button('tab:'+next,'Continuar em '+shortcuts[next-1][1]+icon('next',16),'jump'):'')+'</div>';
  el.querySelector('.content').scrollTop=0;
  if($('vc')) refreshVent();
  $('time').style.visibility=el.getBoundingClientRect().top<$('time').getBoundingClientRect().bottom+6?'hidden':'visible';
}
function ventilator(){
  if(!s.flags.confirmed)return '<p>Em espera. A configuração fica disponível após confirmar a posição do tubo.</p>'+button('tab:6','Abrir intubação','order');
  if(s.stage==='disconnect')return order('dopes','Ventilar manualmente com O₂ e revisar DOPES',true)+order('ignore','Apenas aumentar a FiO₂');
  const preset=s.vent||{vt:6,rate:16,peep:5,oxygen:100};
  return '<div class="vent"><h3>VCV • Volume controlado</h3><div id="vc"></div>'+
    [['vt','VC','mL/kg',4,10,0.5],['rate','FR','ciclos/min',10,34,1],['peep','PEEP','cmH₂O',3,10,1],['oxygen','FiO₂','%',21,100,1]].map(([k,label,unit,min,max,step])=>
    `<label>${label}<output id="o${k}"></output><input type="range" aria-label="${label}" id="${k}" data-unit="${unit}" min="${min}" max="${max}" step="${step}" value="${preset[k]}"></label>`).join('')+'</div>'+order('vent','Aplicar parâmetros',true);
}
function ventValues(){
  return Object.fromEntries(['vt','rate','peep','oxygen'].map(key=>[key,+$(key).value]));
}
function refreshVent(){
  const v=ventValues();
  for(const [k,val] of Object.entries(v)) $('o'+k).textContent=String(val).replace('.',',')+' '+$(k).dataset.unit;
  $('vc').textContent='VC '+(v.vt*s.c.kg).toLocaleString('pt-BR')+' mL  ·  '+(v.vt*s.c.kg*v.rate/1000).toFixed(2).replace('.',',')+' L/min';
}
function show(title,body,kind=''){

  dialog.className=kind;
  dialog.innerHTML='<div class="heading"><h2 id="title">'+title+'</h2>'+ib('close','close','Fechar')+'</div><section>'+body+'</section>';
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function closeDialog(){dialog.close();}
function historyList(){
  return s.log.length?'<ol>'+s.log.slice().reverse().map(l=>'<li><small>'+clock(l.time)+' · FC '+l.v[0]+' · SpO₂ '+l.v[1]+'% '+(l.loss?' · −'+l.loss+' pontos':'')+'</small><p class="'+(l.loss?'warning':'')+'">'+l.msg+'</p></li>').join('')+'</ol>':'<p>Nenhuma ação registrada. Use os controles na base da tela para iniciar o atendimento.</p>';
}
function report(){
  show(s.failed?'Resgate pela equipe':'Atendimento concluído',
    '<div class="result">'+s.score+' / 100</div><p>'+s.c.title+' · '+clock(sec)+' · '+s.attempts+' tentativa(s) de IOT</p><h3>Discussão do caso</h3><p>'+s.c.reason+'</p><p>'+s.message+'</p>'+
    '<small>A pontuação começa em 100 e desconta erros registrados. Não mede competência clínica.</small>'+
    button('start:'+idx,'Repetir caso','order')+button('cases','Escolher outro caso','order primary')+'<h3>Revisão das decisões</h3>'+historyList(),'report');
}
function runAction(key){
  let data;
  if(key==='gear')data={items:[...document.querySelectorAll('.item input:checked')].map(el=>+el.value),tube:+$('tube').value};
  if(key==='vent')data=ventValues();
  act(s,key,data,sec);
  if(s.stage==='done'){
    if(!s.failed){
      completed[idx]=Math.max(Number(completed[idx])||0,s.score);
      try{localStorage.setItem('iot-v1',JSON.stringify(completed));}catch{}
    }
    tab=0;update();report();return;
  }
  if(s.stage==='rescue')tab=2;
  update();
}
function guide(){
  const list=chapters(s.c);
  const [title,art,...paragraphs]=list[chapter];
  show('Guia de IOT pediátrica','<div class="book"><div>'+list.map(([name],i)=>button('chapter:'+i,pad(i+1)+'  '+name,i===chapter?'current':'')).join('')+
   '</div><article><h2>'+title+'</h2><div class="illustration">'+art+'</div>'+paragraphs.map(t=>'<p>'+t+'</p>').join('')+
   (chapter<list.length-1?button('chapter:'+(chapter+1),'Próximo tópico'+icon('next',16),'order primary'):button('close','Voltar ao simulador','order primary'))+'</article></div>','guide');
}
function handle(value){
  const [key,param]=value.split(':');const n=+param;
  const c=s.c;
  if(key==='act')return runAction(param);
  if(['miss','pass'].includes(key))return runAction(key);
  if(key==='home'||key==='close'){
    if(dialog.open)closeDialog();else{tab=0;update();}return;
  }
  if(key==='tab'){
    if(s.stage==='done')return report();
    closeDialog();tab=tab===n?0:n;update();return;
  }
  if(key==='start')return start(n);
  if(key==='pick'||key==='restart'){
    const target=key==='restart'?idx:n;
    if(!s.log.length||s.stage==='done')return start(target);
    return show('Iniciar '+cases[target].title+'?','<p>O atendimento atual será descartado. Os resultados já concluídos serão mantidos.</p>'+button('start:'+target,'Iniciar caso','order primary')+button('close','Cancelar','order'));
  }
  if(key==='cases')return show('Casos clínicos','<div class="row"><span>'+Object.keys(completed).length+' de '+cases.length+' concluídos</span>'+button('pick:'+((idx+1+Math.floor(Math.random()*(cases.length-1)))%cases.length),icon('dice',18)+'Caso aleatório','chart')+'</div><div class="grid">'+cases.map((ca,i)=>button('pick:'+i,`<small>CASO ${pad(i+1)} · ${ca.level}</small><strong>${ca.title}</strong><span>${ca.name} · ${ca.age} anos · ${ca.kg} kg</span><em>${completed[i]!=null?'Concluído · '+Number(completed[i])+'/100':i===idx?'Caso atual':'Iniciar caso'} ${icon('next',15)}</em>`,'casecard '+(i===idx?'current':''))).join('')+'</div>','cases');
  if(key==='chapter'){chapter=n;return guide();}
  if(key==='guide')return guide();
  if(key==='hint'){
    const [step,tip]=suggest(s);
    return show('Dica do plantão','<p>'+tip+'</p>'+button('close','Voltar ao atendimento','order primary')+(step&&step!==tab?button('tab:'+step,'Abrir '+shortcuts[step-1][1],'order'):''));
  }
  if(key==='chart')return show('Prontuário de '+c.name,'<div class="tags">'+tags(c)+'</div><h3>'+c.title+'</h3><p>'+c.story+'</p><h3>Achados na admissão</h3>'+(s.flags.exam?examTable():'<p>Realize a avaliação ABCDE para registrar o exame inicial.</p>')+'<h3>Evolução</h3><p>'+(s.message||'Aguardando conduta.')+'</p><small>Paciente fictício. O mesmo manequim representa todos os casos.</small>');
  if(key==='history')return s.stage==='done'?report():show('Registro de ações',historyList());
  if(key==='pause')return show('Simulação pausada','<p>'+c.title+' · '+clock(sec)+'</p>'+button('close','Retomar simulação','order primary')+button('restart','Reiniciar caso','order'));
  if(key==='sound'){audio??=new AudioContext();audio.resume();beep=!beep;navigation();}
  if(key==='full'){
    if(!document.fullscreenEnabled)return show('Tela cheia','<p>Use F11 no navegador para alternar a tela cheia.</p>');
    (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>show('Tela cheia','<p>Use F11 no navegador para alternar a tela cheia.</p>'));
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-do]');
  if(b)handle(b.dataset.do);
  else if(e.target===dialog){
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();
  }
});
document.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='Enter'&&e.target.matches('path[data-do]'))return handle(e.target.dataset.do);
  if(dialog.open||(e.key!=='Escape'&&e.target.matches('input,select')))return;
  if(e.key==='Escape')handle('close');
  if(/^[1-7]$/.test(e.key))handle('tab:'+e.key);
});
$('actions').addEventListener('input',e=>{
  if(e.target.type==='range')refreshVent();
  if(e.target.type==='checkbox')s.gear=[...document.querySelectorAll('.item input:checked')].map(el=>+el.value);
  if(e.target.id==='tube')s.tube=+e.target.value;
});
const paused=()=>dialog.open||s.stage==='done'||document.hidden;
setInterval(()=>{if(!paused())$('elapsed').textContent=clock(++sec);},1000);
// Schematic waveforms. The elapsed clock is independent of the turn-based model.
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
  const [hr,,rr,,,co2]=s.v;
  if(!paused()&&beep&&phase-lastBeat>=60/hr){
    lastBeat=phase;
    const osc=audio.createOscillator(), gain=audio.createGain(),t=audio.currentTime;
    osc.frequency.value=s.v[1]<92?630:860;gain.gain.value=.045;
    gain.gain.exponentialRampToValueAtTime(.0001,t+.09);osc.connect(gain).connect(audio.destination);
    osc.start();osc.stop(t+.1);
  }
  document.querySelectorAll('#monitor canvas').forEach((cv,i)=>{
    const ctx=cv.getContext('2d'),w=cv.width,h=cv.height;
    ctx.clearRect(0,0,w,h);
    ctx.strokeStyle=i===3?'#f7f7fc':cv.parentElement.style.color;ctx.lineWidth=3.2;ctx.lineJoin='round';ctx.beginPath();
    const freq=(i<2?hr:rr)/60,span=[1.36,1.36,9,10][i];
    for(let j=0;j<=w;j++){
      const x=(1000+(phase+(j/w-1)*span)*freq)%1;
      const a=!freq||(i===3&&!co2)?0:trace(i,x);
      ctx.lineTo(j,h*([.66,.8,.5,.9][i]-a*(i===0?.64:.77)));
    }
    ctx.stroke();cv.dataset.painted='true';
  });
}
start(0);requestAnimationFrame(frame);

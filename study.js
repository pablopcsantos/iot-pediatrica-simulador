'use strict';
const sections={guide:'Guia',flowchart:'Fluxograma da SRI',quiz:'Quiz',practice:'Treino de doses'};
function studyNav(active='guide'){
  return '<div class="studyNav">'+Object.entries(sections).map(([k,v])=>button(k,v,k===active?'chart current':'chart')).join('')+'</div>';
}
function diagram(){
  const node=(title,text,n)=>button('chapter:'+n,'<b>'+title+'</b><span>'+text+'</span>','step');
  const down='<div class="down" aria-hidden="true">↓</div>';
  const onward='<div class="down"><small>Se sim, continuar</small> ↓</div>';
  const fork=(yes,no)=>'<div class="fork"><div><strong>Sim ↓</strong>'+yes+'</div><div><strong>Não ↓</strong>'+no+'</div></div>';
  const question=q=>'<div class="decision">'+q+'</div>';
  show('Sequência rápida de intubação',studyNav('flowchart')+
    '<p>Criança com pulso · Toque em cada etapa para abrir o capítulo correspondente. Fluxo educacional dos roteiros, com recomendações da SBA para via aérea difícil.</p>'+
    '<div class="diagram">'+node('1 · Avaliar e sustentar','Acione ajuda. Avalie ABCDE. Se necessário, ventile com bolsa e máscara com O₂ durante os preparativos.',0)+down+
    question('Há preditores de via aérea difícil?')+
    fork(node('Plano especializado','Ajuda experiente, oxigenação e estratégia que preserve ventilação espontânea quando viável. Reavaliar indicação e técnica antes de prosseguir.',1),node('Avaliar indicação','Verificar proteção, oxigenação e ventilação.',0))+
    down+question('A equipe considera a SRI indicada e apropriada?')+
    fork(node('Prosseguir para 2','Planejar com a equipe.',1),node('Manter suporte','Tratar a causa, monitorar e retornar à avaliação se houver piora.',0))+
    onward+node('2 · Preparar e pré-oxigenar','Distribuir funções. Otimizar posição, ventilação e perfusão. Conferir acesso, monitor, aspiração, tubo, capnografia e resgate.',1)+down+
    node('3 · Conferir doses e induzir','Checar peso, contraindicações, concentrações e cálculos em dupla. Planejar manutenção. Confirmar indução adequada antes do bloqueio.',3)+down+
    node('4 · Laringoscopia','Confirmar condições para instrumentação. Acompanhar oxigenação e frequência cardíaca.',4)+down+
    question('Glote visível e oxigenação mantida?')+
    fork(node('Passar o tubo sob visão','Seguir para a confirmação.',4),node('Interromper e reoxigenar','Chamar ajuda, corrigir causas, rever operador e técnica. Se não oxigenar, acionar o protocolo de resgate. Só retomar em 2 após recuperação.',1))+
    onward+question('Posição traqueal confirmada com curva sustentada de CO₂ e avaliação clínica?')+
    fork(node('5 · Conferir profundidade','Verificar simetria, marca do tubo e cuff. Corrigir e reconfirmar se necessário.',5),node('Reavaliar imediatamente','Verificar perfusão, equipamento e tubo. Persistindo dúvida, retirar e reoxigenar. Retomar em 2 ou acionar resgate.',5))+
    onward+node('6 · Fixar e manter suporte','Garantir sedoanalgesia. Conferir a bomba, ajustar ventilação, monitorar e reavaliar após cada movimentação.',6)+
    '</div><p>Não aguarde o cronômetro se houver deterioração. A via aérea difícil prevista e a impossibilidade de oxigenar exigem estratégias específicas com equipe experiente.</p>'+
    button('chapter:8','Fontes e limites','order'),'guide');
}
const quizGroups=['Teoria · Múltipla escolha','Teoria · Discursivas','Casos · Múltipla escolha','Casos · Discursivas','Todas as questões'];
const groupOf=q=>(q.topic==='Teoria'?0:2)+(q.choices?0:1);
const groupIds=g=>questions.map((q,i)=>g===4||groupOf(q)===g?i:-1).filter(i=>i>=0);
let quizState=null;
const quizRecords=new Map();
function quizHome(){
  show('Quiz de IOT pediátrica',studyNav('quiz')+
    '<p>Escolha um bloco ou misture os quatro. As objetivas têm correção automática. Nas discursivas, compare sua resposta com o modelo e marque os critérios que cumpriu.</p>'+
    (quizState&&!quizState.finished?button('resumeQuiz','Continuar quiz · questão '+(quizState.rows.length+1),'order primary'):'')+
    quizGroups.map((g,i)=>button('beginQuiz:'+i,g+'<small>'+groupIds(i).length+' questões</small>','order')).join('')+
    '<p>O resultado fica separado das partidas. Ao concluir, as respostas ficam neste navegador. Use apenas dados fictícios.</p>'+
    button('quizHistory','Resultados anteriores','order'),'review');
}
function beginQuiz(g,ids=groupIds(g)){
  const list=[...ids];
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [list[i],list[j]]=[list[j],list[i]];
  }
  quizState={g,list,rows:[],pending:null,finished:false};
  quizScreen();
}
function quizScreen(){
  const {rows,list,pending}=quizState,id=list[rows.length],q=questions[id];
  const header=`<small>${quizGroups[groupOf(q)]} · Questão ${rows.length+1} de ${list.length}</small>
    <progress max="${list.length}" value="${rows.length+(pending?1:0)}"></progress><h2>${q.question}</h2>`;
  let body='';
  if(!pending){
    body='<form id="quizForm">'+(q.choices?q.choices.map((x,i)=>`<label class="choice"><input type="radio" name="answer" required value="${i}"><b>${'ABCD'[i]}</b>${x}</label>`).join(''):
      '<label>Resposta discursiva<textarea name="answer" rows="6" maxlength="1800" required placeholder="Justifique sua resposta"></textarea></label>')+
      '<button class="order primary" type="submit">'+(q.choices?'Corrigir resposta':'Comparar com a resposta de referência')+'</button></form>';
  }else{
    const next=rows.length===list.length-1?'Ver resultado':'Próxima questão';
    body=quizFeedback(q,pending)+
      (q.choices?button('nextQuiz',next,'order primary'):
      '<form id="rubric"><h3>Quais pontos você abordou?</h3>'+q.criteria.map((x,i)=>'<label class="item"><input type="checkbox" name="criteria" value="'+i+'">'+x+'</label>').join('')+
      '<small>Cada critério vale uma parte igual da questão. Deixe todos desmarcados se nenhum estiver presente.</small><button class="order primary" type="submit">Registrar autoavaliação · '+next+'</button></form>');
  }
  show('Quiz',header+body,'review quiz');
}
function quizFeedback(q,r){
  const answer=q.choices?q.choices[Number(r.answer)]:r.answer;
  return '<h3>Sua resposta</h3><p class="written">'+safe(answer)+'</p>'+
    '<div class="note '+(q.choices&&!r.credit?'warning':'')+'"><strong>'+
    (q.choices?(r.credit?'Acerto':'Erro')+' · '+safe(q.choices[q.answer]):'Resposta de referência')+'</strong><p>'+safe(q.why)+'</p></div>';
}
function advanceQuiz(criteria=[]){
  const session=quizState,row=session?.pending;
  if(!row||session.finished)return;
  const q=questions[row.id];
  if(!q.choices){
    row.criteria=criteria;
    row.credit=criteria.length/q.criteria.length;
  }
  session.rows.push(row);session.pending=null;
  if(session.rows.length<session.list.length)return quizScreen();
  session.finished=true;
  const record={at:Date.now(),rows:session.rows,g:session.g};
  const key='iot-quiz-v1-'+record.at;
  quizRecords.set(key,record);
  try{localStorage.setItem(key,JSON.stringify(record));}catch{storageIssue=true;}
  quizResult(record);
}
function quizRate(rows){
  return rows.length?Math.round(rows.reduce((a,b)=>a+b.credit,0)*100/rows.length)+'%':'—';
}
let reviewedQuiz;
function quizResult(record){
  reviewedQuiz=record;
  const {rows}=record;
  const missed=rows.filter(r=>r.credit<1);
  show('Resultado do quiz',storageWarning()+'<div class="result">'+quizRate(rows)+'</div><p>'+rows.length+' questões · '+missed.length+' para revisar</p>'+
    ['Objetivas · correção automática','Discursivas · autoavaliação'].map((label,i)=>{
      const part=rows.filter(r=>Boolean(questions[r.id].choices)===!i);
      return part.length?'<div class="note">'+label+' · '+quizRate(part)+'</div>':'';
    }).join('')+
    (missed.length?button('retryQuiz','Refazer as questões a revisar','order primary'):'')+
    button('quiz','Escolher outro quiz','order')+button('quizHistory','Resultados anteriores','order')+
    rows.map((r,i)=>{
      const q=questions[r.id];
      return '<details><summary>'+(i+1)+' · '+quizRate([r])+' · '+q.question+'</summary>'+quizFeedback(q,r)+
        (q.criteria?q.criteria.map((v,j)=>'<p>'+(r.criteria?.includes(j)?'✓ ':'○ ')+v+'</p>').join(''):'')+'</details>';
    }).join(''),'review');
}
let quizList=[];
function quizHistory(){
  try{
    for(let i=0;i<localStorage.length;i++){
      const k=localStorage.key(i);
      if(!k?.startsWith('iot-quiz-v1-')||quizRecords.has(k))continue;
      const r=JSON.parse(localStorage.getItem(k));
      if(Number.isInteger(r.g)&&quizGroups[r.g]&&Array.isArray(r.rows)&&r.rows.every(x=>Number.isInteger(x.id)&&questions[x.id]&&Number.isFinite(x.credit)))quizRecords.set(k,r);
    }
  }catch{storageIssue=true;}
  quizList=[...quizRecords.values()].sort((a,b)=>b.at-a.at);
  show('Histórico de quizzes',storageWarning()+button('quiz','Escolher quiz','order primary')+
    (quizList.map((r,i)=>button('reviewQuiz:'+i,'<span>'+quizGroups[r.g]+'<br><small>'+new Date(r.at).toLocaleString('pt-BR')+' · '+r.rows.length+' questões</small></span>'+quizRate(r.rows),'order')).join('')||'<p>Nenhum quiz concluído.</p>'),'review');
}
// Reuse the game's labels. Each exercise specifies a single fictional order.
const practiceOrders=[['ketamine',1],['rocuronium',1.2],['fentanyl',1],['midazolam',.05],['propofol',2]].map(([key,perKg])=>{
  const a=agents[key],suffix=a.pump?'/h':'';
  return {...a,key,perKg,massUnit:a.unit,unit:a.unit+suffix,volume:'mL'+suffix,rateUnit:a.unit+'/kg'+suffix};
});
let practiceIndex=0,weightIndex=0;
const weights=[12,15,16,22,26];
function practiceValues(p,kg){
  const raw=Math.round(p.perKg*10000)*kg;
  return [roundDose(raw),roundDose(raw,p.strength)];
}
function solutionSteps(p,kg){
  const [mass,volume]=practiceValues(p,kg);
  const u=p.massUnit;
  return '<ol class="mathSteps">'+[
    ['Concentração',p.strength*p.pack+' '+u+' ÷ '+p.pack+' mL = '+p.strength+' '+u+'/mL'],
    [p.pump?'Massa por hora':'Massa da dose',kg+' kg × '+decimal(p.perKg)+' '+p.rateUnit+' = '+decimal(mass)+' '+p.unit],
    [p.pump?'Vazão':'Volume',decimal(mass)+' '+p.unit+' ÷ ('+p.strength+' '+u+'/mL) = '+decimal(volume)+' '+p.volume],
    ['Prova real',decimal(volume)+' '+p.volume+' × '+p.strength+' '+u+'/mL ÷ '+kg+' kg = '+decimal(p.perKg)+' '+p.rateUnit]
  ].map(([label,line])=>'<li><b>'+label+'</b>'+line+'</li>').join('')+'</ol>';
}
function calculationFeedback(p,kg,values){
  const [mass,volume]=practiceValues(p,kg);
  const expected=[p.strength,mass,volume];
  const errors=['Concentração incorreta. Divida a massa de todo o rótulo pelo volume total.',
    'Revise a massa. Multiplique o peso pela ordem por kg, conservando a unidade de tempo.',
    'Revise '+(p.pump?'a vazão':'o volume')+'. Divida a massa calculada pela concentração.'];
  const wrong=expected.findIndex((v,i)=>v!==values[i]);
  const factor=wrong<0?1:values[wrong]/expected[wrong];
  const warning=[1000,.001].some(n=>Math.abs(n-factor)<1e-8)?' Diferença de mil vezes. Verifique mg e µg.':
    [10,.1].some(n=>Math.abs(n-factor)<1e-8)?' Confira a posição da vírgula.':'';
  return '<div class="note '+(wrong<0?'':'warning')+'" role="status"><b>'+(wrong<0?'Cálculo correto':errors[wrong]+warning)+'</b></div>'+solutionSteps(p,kg);
}
function practice(response=null){
  const p=practiceOrders[practiceIndex],kg=weights[weightIndex],u=p.massUnit;
  show('Treino de doses',studyNav('practice')+
    '<p>Confira a ordem fictícia usando o rótulo. Os pesos e as apresentações pertencem ao exercício. Não use para prescrever.</p>'+
    '<label class="row">Medicamento<select id="practiceDrug">'+practiceOrders.map((o,i)=>'<option value="'+i+'" '+(i===practiceIndex?'selected':'')+'>'+o.name+'</option>').join('')+'</select></label>'+
    '<label class="row">Peso<select id="practiceKg">'+weights.map((v,i)=>'<option value="'+i+'" '+(i===weightIndex?'selected':'')+'>'+v+' kg</option>').join('')+'</select></label>'+
    '<div class="note"><b>'+p.name+' IV · '+(p.pump?'Infusão pós-IOT':'Dose única')+'</b><p>Ordem de '+decimal(p.perKg)+' '+p.rateUnit+' · '+(p.pump?'Seringa pronta':'Frasco')+' com '+p.strength*p.pack+' '+u+' em '+p.pack+' mL</p></div>'+
    '<form id="mathForm"><div class="mathInputs">'+[['Concentração',u+'/mL'],[p.pump?'Massa por hora':'Dose',p.unit],[p.pump?'Vazão':'Volume',p.volume]].map(([label,unit],i)=>'<label>'+label+' ('+unit+')<input type="text" name="field'+i+'" inputmode="decimal" required maxlength="10" autocomplete="off" value="'+(Number.isFinite(response?.[i])?decimal(response[i]):'')+'"></label>').join('')+
    '</div><button class="order primary" type="submit">Conferir cálculo</button></form>'+
    (response?calculationFeedback(p,kg,response)+button('another','Outro peso','order'):'<details><summary>Preciso de uma pista</summary>Rótulo ÷ volume total → concentração. Peso × ordem por kg → massa. Massa ÷ concentração → volume ou vazão.</details>')+
    '<small>Uma taxa por hora não corresponde a um bolus. Confira a fonte e o protocolo da instituição.</small>'+
    button('chapter:7','Revisar cálculo de doses','order')+button('chapter:8','Fontes e limites','order'),'review');
}
function studyAction(key,param){
  switch(key){
    case 'flowchart':diagram();break;
    case 'quiz':quizHome();break;
    case 'beginQuiz':beginQuiz(+param);break;
    case 'resumeQuiz':quizScreen();break;
    case 'nextQuiz':advanceQuiz();break;
    case 'quizHistory':quizHistory();break;
    case 'reviewQuiz':quizResult(quizList[+param]);break;
    case 'retryQuiz':beginQuiz(reviewedQuiz.g,reviewedQuiz.rows.filter(r=>r.credit<1).map(r=>r.id));break;
    case 'practice':practice();break;
    case 'another':weightIndex=(weightIndex+1)%weights.length;practice();break;
    default:return false;
  }
  return true;
}
function studySubmit(form){
  if(form.id==='quizForm'){
    const id=quizState.list[quizState.rows.length],q=questions[id];
    const answer=form.elements.answer.value.trim();
    if(!answer){form.elements.answer.focus();return true;}
    quizState.pending={id,answer,credit:q.choices?Number(Number(answer)===q.answer):0};
    quizScreen();return true;
  }
  if(form.id==='rubric'){
    advanceQuiz([...form.querySelectorAll('input:checked')].map(el=>+el.value));return true;
  }
  if(form.id==='mathForm'){
    practice([0,1,2].map(i=>numberInput(form.elements['field'+i].value)));return true;
  }
  return false;
}

'use strict';
// Test the controller and HTML output with a minimal DOM double, without a browser dependency.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const html=read('index.html');
const submitRx=(submit,key,agent,unit,strength,perKg,amount,volume,mode='continuous')=>{
  const fields={agent,unit,strength,perKg,amount,volume,mode};
  submit('rxForm',{dataset:{key},elements:Object.fromEntries(Object.entries(fields).map(([k,value])=>[k,{value:String(value)}]))});
};
function controller(saved={},random=0){
  const nodes={};
  const checked=[],events={};
  let time=0;
  const storage={get length(){return Object.keys(saved).length;},key(i){return Object.keys(saved)[i];},setItem(k,v){saved[k]=v;},getItem(k){return saved[k];}};
  const document={
    addEventListener(key,fn){events[key]=fn;},
    body:{classList:{toggle(){}}},
    querySelectorAll(){return checked;},
    getElementById(id){return nodes[id];}
  };
  for(const [,id] of html.matchAll(/ id="([^"]+)"/g)){
    nodes[id]={style:{},innerHTML:'',addEventListener(){},querySelector(){return {};},
      getBoundingClientRect(){return {top:100,bottom:60};},
      showModal(){this.open=true;},close(){this.open=false;}};
  }
  const context=vm.createContext({document,performance:{now:()=>time},localStorage:storage,requestAnimationFrame(){},setInterval(){}});
  context.random=random;
  vm.runInContext('const roll=Math.random;Math.random=()=>{Math.random=roll;return random}',context);
  for(const [,file] of html.matchAll(/script defer src="([^"]+)"/g)){
    vm.runInContext(read(file),context,{filename:file});
  }
  function click(...keys){
    for(const key of keys){
      const available=nodes.modal.open?[nodes.modal]:Object.values(nodes).filter(n=>n!==nodes.modal&&!n.hidden);
      assert.ok(available.some(n=>n.innerHTML?.includes('data-do="'+key+'"')),'Ação ausente: '+key);
      context.handle(key);
    }
  }
  const submit=(id,props={})=>events.submit({preventDefault(){},target:{id,...props}});
  const wait=ms=>{time+=ms;context.sync();};
  const justify=(plan,ids=[0],text='Pausas recorrentes e tosse ineficaz.')=>{
    assert.match(nodes.modal.innerHTML,/id="reasonForm"/);
    assert.ok(nodes.modal.innerHTML.includes('data-plan="'+plan+'"'));
    nodes.reasonError={};
    submit('reasonForm',{dataset:{plan},elements:{reason:{value:text}},querySelectorAll:()=>ids.map(value=>({value}))});
  };
  return {click,nodes,checked,context,submit,wait,saved,justify};
}
test('Interface oferece as ações até a revisão, inclusive após reoxigenação',()=>{
  const {click,nodes,checked,context,submit,justify}=controller();
  click('tab:2','act:bag','tab:1','act:exam','act:iot');justify('iot');click('tab:3','act:team','tab:4');
  for(const [,value] of nodes.actions.innerHTML.matchAll(/type="checkbox" value="(\d+)"/g))if(+value<8)checked.push({value});
  nodes.tube={value:'4.5'};
  vm.runInContext("s.blade='mac';s.cuff='with'",context);
  click('act:gear','tab:5','drug:induction');
  assert.match(nodes.actions.innerHTML,/Propofol/);
  submitRx(submit,'induction','ketamine','mg',50,1,16,'0,32');
  click('drug:paralysis');
  submitRx(submit,'paralysis','rocuronium','mg',10,'1,2','19,2','1,92');
  click('tab:2','act:prep','tab:5','act:induce','act:block','tab:6','act:scope','act:abort','act:bag','tab:6','act:scope','position','act:lift','pass','act:verify','tab:5','drug:infusion');
  assert.match(nodes.actions.innerHTML,/Seringa pronta/);
  submitRx(submit,'infusion','fentanyl','µg',10,1,16,'1,6');
  assert.match(nodes.actions.innerHTML,/EM ESPERA/);
  click('act:sedate');
  assert.match(nodes.actions.innerHTML,/EM INFUSÃO/);
  for(const [key,value] of Object.entries({vt:7,rate:20,peep:5,oxygen:40})){
    nodes[key]={value,dataset:{unit:''}};nodes['o'+key]={};
  }
  nodes.vc={};
  click('tab:7','act:vent','tab:1','act:finish');
  assert.match(nodes.modal.innerHTML,/100 \/ 100/);
});
test('Guia, troca de caso e observação sem IOT',()=>{
  const {click,nodes,justify}=controller();
  click('guide','chapter:7');
  assert.match(nodes.modal.innerHTML,/Prega vocal/);
  click('close','cases','pick:5','tab:1','act:exam','act:support');justify('support');click('tab:5','act:watch','tab:1','act:finish');
  assert.match(nodes.modal.innerHTML,/100 \/ 100/);
});
test('Recursos locais presentes',()=>{
  for(const [,file] of (html+read('style.css')).matchAll(/(?:src="|href="|url\()([^")]+)/g))
    assert.ok(fs.existsSync(path.join(__dirname,file)),file);
});
test('Configurações, pausa, repetição sem renovação e fim de prazo',()=>{
  const {nodes,click,wait,context,submit,saved}=controller();
  click('settings');
  nodes.seconds={value:'15'};nodes.timed={checked:true};
  submit('preferences',{elements:{mode:{value:'easy'}}});
  assert.equal(JSON.parse(saved['iot-settings']).limit,15);
  wait(13000);click('tab:2','act:bag');wait(9000);click('pause');wait(30000);click('close','act:bag');
  assert.equal(vm.runInContext('timer.until-timer.elapsed',context),6);
  wait(6100);
  assert.match(nodes.modal.innerHTML,/Tempo esgotado/);
  assert.ok(!saved['iot-v1']);
  click('start:0');wait(12000);
  assert.ok(!nodes.modal.open);
});
test('Modo difícil até o final, sem atalhos, alternativas, dicas ou vazamento pelo registro',()=>{
  const {click,nodes,checked,context,submit,wait,justify}=controller();
  click('settings');
  nodes.seconds={value:'90'};nodes.timed={checked:true};
  submit('preferences',{elements:{mode:{value:'hard'}}});
  nodes.command={value:''};
  const cmd=value=>{nodes.command.value=value;submit('commandForm');};
  cmd('texto desconhecido');wait(3500);context.handle('tab:5');context.handle('hint');
  assert.ok(!nodes.modal.open&&nodes.actions.hidden);
  assert.doesNotMatch(nodes.bar.innerHTML+nodes.navigation.innerHTML+nodes.tools.innerHTML,/data-do="(tab|guide|hint)/);
  cmd('Ventilar com bolsa e máscara');cmd('ABCDE');
  assert.doesNotMatch(nodes.actions.innerHTML,/Indicar IOT|Continuar em|Manter suporte/);
  cmd('indicar IOT');justify('iot');cmd('pedir ajuda');cmd('materiais');
  assert.doesNotMatch(nodes.actions.innerHTML,/Macintosh|Miller|checkbox|type="radio"|<select|Capnógrafo/);
  assert.match(nodes.actions.innerHTML,/kitForm/);
  submit('kitForm',{elements:{blade:{value:'Macintosh'},cuff:{value:'com cuff'},tube:{value:'4,5'},list:{value:'BVM, O2 com reservatório, aspirador e sondas, videolaringoscópio, tubos de reserva e guia, capnografia, monitor e estetoscópio, máscara laríngea, Guedel, seringa, manômetro, fixador, acesso venoso, medicações, ventilador'}}});
  assert.equal(vm.runInContext('s.flags.gear',context),true);
  click('chart');
  assert.match(nodes.modal.innerHTML,/perfil dissociativo/);
  assert.doesNotMatch(nodes.modal.innerHTML,/Cetamina|Propofol|Rocurônio/);
  click('close');
  for(const [name,key,mg,ml] of [['cetamina','induction',16,'0,32'],['rocurônio','paralysis','19,2','1,92']]){
    cmd(name);assert.match(nodes.actions.innerHTML,/rxForm/);
    assert.doesNotMatch(nodes.actions.innerHTML,/Continuar em|Induzir com|Bloquear com/);
    const induction=key==='induction';
    assert.doesNotMatch(nodes.actions.innerHTML,/Propofol|Succinilcolina/);
    submitRx(submit,key,induction?'ketamine':'rocuronium','mg',induction?50:10,induction?1:1.2,mg,ml);
  }
  cmd('pré oxigenar');cmd('induzir com cetamina');cmd('bloquear com rocurônio');
  cmd('laringoscopia');
  assert.match(nodes.actions.innerHTML,/Campo obstruído/);
  assert.doesNotMatch(nodes.actions.innerHTML,/data-do="(position|pass|act:abort)/);
  click('history');assert.doesNotMatch(nodes.modal.innerHTML,/Interrompa|reoxigene|Continuar em/);click('close');
  cmd('abortar');cmd('ambu');cmd('laringoscopia');wait(8000);click('position');cmd('elevar lâmina');
  assert.equal(vm.runInContext('timer.until-timer.elapsed',context),22);
  assert.doesNotMatch(nodes.actions.innerHTML,/data-do="pass"/);
  cmd('passar o tubo');click('pass');cmd('capnografia e ausculta');cmd('programar bomba com fentanil');
  assert.match(nodes.actions.innerHTML,/Fentanil/);
  assert.doesNotMatch(nodes.actions.innerHTML,/Midazolam/);
  submitRx(submit,'infusion','fentanyl','µg',10,.5,8,.8);
  assert.match(nodes.actions.innerHTML,/EM ESPERA/);
  cmd('conferir bomba');
  assert.match(nodes.actions.innerHTML,/EM ESPERA/);
  cmd('iniciar bomba');
  assert.match(nodes.actions.innerHTML,/EM INFUSÃO/);
  cmd('ventilador');
  for(const [key,value] of Object.entries({vt:7,rate:20,peep:5,oxygen:40}))nodes[key]={value};
  click('act:vent');cmd('reavaliar e concluir');
  assert.match(nodes.modal.innerHTML,/100 \/ 100/);
  assert.match(nodes.modal.innerHTML,/1,92 mL/);
});
test('Game Over configurável, saldo, histórico persistente e fim sem salvar vitória',()=>{
  const {nodes,click,submit,saved,context}=controller();
  click('settings');
  nodes.timed={checked:false};
  for(const [id,value] of Object.entries({reward:7,penalty:12,maxErrors:2}))nodes[id]={value:String(value)};
  submit('preferences',{elements:{mode:{value:'easy'}}});
  click('tab:2','act:bag','act:bag','act:prep','act:prep');
  assert.match(nodes.modal.innerHTML,/Game Over/);
  assert.ok(!saved['iot-v1']);
  assert.equal(vm.runInContext('s.points',context),-17);
  const log=JSON.parse(saved[Object.keys(saved).find(k=>k.startsWith('iot-round'))]).log;
  assert.deepEqual(log.map(e=>e.outcome),['right','neutral','wrong','wrong']);
  const reload=controller(saved);
  reload.click('archive','round:0');
  assert.match(reload.nodes.modal.innerHTML,/Game Over/);
  assert.match(reload.nodes.modal.innerHTML,/Limite de erros 2/);
  assert.match(reload.nodes.modal.innerHTML,/Sem pontuação/);
  assert.match(reload.nodes.modal.innerHTML,/Pré-oxigenação e checagem/);
  reload.click('close','settings');
  assert.match(reload.nodes.modal.innerHTML,/id="maxErrors"[^>]+value="2"/);
});
test('Histórico separa partidas interrompidas, prazo e conclusão, sem duplicação',()=>{
  const {nodes,click,wait,context,saved,justify}=controller();
  click('tab:2','act:bag','restart','start:0');wait(91000);
  click('cases','pick:5','tab:1','act:exam','act:support');justify('support');click('tab:5','act:watch','tab:1','act:finish');
  click('archive');
  assert.match(nodes.modal.innerHTML,/Partidas 3 · Concluídas 1/);
  for(const text of ['Interrompido','Tempo esgotado','Concluído'])assert.ok(nodes.modal.innerHTML.includes(text));
  assert.equal(vm.runInContext('getRounds().length',context),3);
  assert.equal(Object.keys(saved).filter(k=>k.startsWith('iot-round')).length,3);
});
test('Fluxograma navegável e exercícios de dose independentes da partida',()=>{
  const {click,submit,nodes,context,wait}=controller();
  click('guide','flowchart');
  assert.match(nodes.modal.innerHTML,/Interromper e reoxigenar/);
  click('chapter:3','practice');
  submit('mathForm',{elements:{field0:{value:'50'},field1:{value:'12'},field2:{value:'0,24'}}});
  assert.match(nodes.modal.innerHTML,/Cálculo correto/);
  for(const [i,amount,volume] of [[1,19.2,1.92],[2,16,1.6],[3,.8,.8]]){
    vm.runInContext('practiceIndex='+i+';weightIndex=2;practice()',context);
    submit('mathForm',{elements:{field0:{value:i===3?1:10},field1:{value:amount},field2:{value:volume}}});
    assert.match(nodes.modal.innerHTML,/Cálculo correto/);
  }
  wait(100000);click('close');
  assert.equal(vm.runInContext('timer.elapsed+s.log.length',context),0);
});
test('Quatro blocos de quiz, correção, autoavaliação, revisão e persistência',()=>{
  const {click,submit,nodes,context,saved}=controller();
  click('guide','quiz');
  const seen=new Set();
  for(let group=0;group<4;group++){
    click('beginQuiz:'+group);
    for(let n=0;n<15;n++){
      const q=vm.runInContext('questions[quizState.list[quizState.rows.length]]',context);
      assert.equal(seen.has(q.question),false);seen.add(q.question);
      if(q.choices){
        assert.equal(q.choices.length,4);
        submit('quizForm',{elements:{answer:{value:String(q.answer)}}});
        assert.match(nodes.modal.innerHTML,/Acerto/);
        click('nextQuiz');
      }else{
        assert.doesNotMatch(nodes.modal.innerHTML,/Resposta de referência/);
        submit('quizForm',{elements:{answer:{value:'Minha resposta <img src=x>'}}});
        assert.match(nodes.modal.innerHTML,/Resposta de referência/);
        assert.doesNotMatch(nodes.modal.innerHTML,/<img src=x>/);
        submit('rubric',{querySelectorAll:()=>q.criteria.map((_,i)=>({value:String(i)}))});
      }
    }
    assert.match(nodes.modal.innerHTML,/100%/);
    click('quiz');
  }
  assert.equal(seen.size,60);
  const reload=controller(saved);
  reload.click('archive','quizHistory','reviewQuiz:0');
  assert.match(reload.nodes.modal.innerHTML,/15 questões/);
});
test('Resposta incompleta dá crédito parcial e pode ser refeita',()=>{
  const {click,submit,nodes,context}=controller();
  vm.runInContext('beginQuiz(1,[5])',context);
  submit('quizForm',{elements:{answer:{value:'Conferir materiais'}}});
  submit('rubric',{querySelectorAll:()=>[{value:'0'}]});
  assert.match(nodes.modal.innerHTML,/33%/);
  click('retryQuiz');
  assert.match(nodes.modal.innerHTML,/Questão 1 de 1/);
});

test('Lâmina reta e curva têm alvos distintos e o modo difícil omite as legendas',()=>{
  const {context}=controller();
  assert.match(context.airway({straight:true}),/Posicionar sob a epiglote/);
  assert.match(context.airway({}),/Posicionar na valécula/);
  assert.doesNotMatch(context.airway({straight:true,hard:true}),/Posicionar sob a epiglote/);
});

test('Sorteio inicial cobre os oito casos. O monitor começa com som habilitado',()=>{
  for(let i=0;i<8;i++){
    const {context,nodes}=controller({},(i+.5)/8);
    assert.equal(vm.runInContext('idx',context),i);
    assert.match(nodes.options.innerHTML,/Silenciar monitor/);
    assert.match(nodes.feedback.innerHTML,/Enfermeira Lia/);
    context.handle('sound');
    assert.match(nodes.options.innerHTML,/Ativar som/);
  }
});
test('Desistência antes da primeira ação e depois de avançar, sem duplicar nem pontuar',()=>{
  const {click,context,saved,nodes}=controller();
  click('giveUp','close');
  assert.equal(context.getRounds().length,0);
  click('giveUp','confirmGiveUp');
  assert.match(nodes.modal.innerHTML,/Desistência registrada/);
  assert.equal(context.getRounds()[0].points,0);
  click('start:0','tab:2','act:bag','giveUp','confirmGiveUp');
  const reload=controller(saved);
  reload.click('archive');
  assert.match(reload.nodes.modal.innerHTML,/Desistências 2/);
  const rows=reload.context.getRounds();
  assert.deepEqual(Array.from(rows,r=>r.points).sort(),[0,10]);
  assert.ok(rows.every(r=>!r.errors&&r.result==='gaveUp'&&r.log.at(-1).delta===0));
  assert.ok(!saved['iot-v1']);
});
test('Fácil exige motivos coerentes em todos os casos e não renova o tempo ao cancelar',()=>{
  for(let i=0;i<8;i++){
    const {click,context,nodes,justify,wait}=controller({},i/8);
    const plan=i===1||i===3||i===5?'support':'iot';
    click('tab:1','act:exam','act:'+plan);wait(99000);click('close');
    assert.equal(vm.runInContext('timer.elapsed',context),0);
    click('act:'+plan);justify(plan,[]);
    assert.ok(nodes.modal.open&&nodes.reasonError.textContent);
    justify(plan,[0,2]);
    assert.equal(vm.runInContext('s.errors',context),1);
    assert.ok(!vm.runInContext('s.flags.plan',context));
    click('act:'+plan);justify(plan,[0,1]);
    assert.ok(vm.runInContext('s.flags.plan&&s.log.at(-1).rationale.includes(s.c.evidence[1])',context));
  }
});
test('Difícil exige texto livre para não intubar e protege a revisão do HTML digitado',()=>{
  const {click,context,nodes,submit,justify,saved}=controller({'iot-settings':'{"mode":"hard","limit":0}'},5/8);
  nodes.command={value:'ABCDE'};submit('commandForm');
  nodes.command.value='não intubar';submit('commandForm');
  assert.match(nodes.modal.innerHTML,/textarea/);
  assert.doesNotMatch(nodes.modal.innerHTML,/checkbox|Tosse eficaz/);
  justify('support',[],'  ');
  assert.ok(nodes.modal.open);
  justify('support',[],'Ventila regularmente e desperta. <img src=x>');
  assert.ok(vm.runInContext('s.flags.plan',context));
  click('giveUp','confirmGiveUp');
  const reload=controller(saved);reload.click('archive','round:0');
  assert.match(reload.nodes.modal.innerHTML,/Ventila regularmente e desperta. &lt;img/);
  assert.doesNotMatch(reload.nodes.modal.innerHTML,/<img src=x>/);
});

test('Guia tem doze capítulos, nove tabelas com fontes e três imagens locais com créditos',()=>{
  const {nodes,click}=controller();
  click('guide');
  let figures=0,tables=0;
  for(let i=0;i<12;i++){
    click('chapter:'+i);
    const html=nodes.modal.innerHTML;
    for(const [block] of html.matchAll(/<figure[^>]*>[\s\S]*?<\/figure>/g)){
      assert.match(block,/<figcaption>[\s\S]*https:/);
      if(block.includes('<table>')){tables++;continue;}
      const [,src]=block.match(/<img src="([^"]+)" alt="[^"]+"/);
      assert.ok(fs.statSync(path.join(__dirname,src)).size>5000);
      figures++;
    }
    if(i===6)assert.match(html,/Cálculo de doses[\s\S]*0,32 mL/);
    assert.doesNotMatch(html,/No jogo|Neste caso|este exercício usa|roteiros|Lucas|Marina/);
  }
  assert.equal(figures,3);assert.equal(tables,9);
});
test('25 combinações de peso e ordem, com detecção de erros de 10 e 1000 vezes',()=>{
  const {context,nodes,submit}=controller();
  const answer=(...values)=>submit('mathForm',{elements:Object.fromEntries(values.map((value,i)=>['field'+i,{value}]))});
  for(const [i,[dose,strength]] of [[1,50],[1.2,10],[1,10],[.05,1],[2,10]].entries()){
    for(const [j,kg] of [12,15,16,22,26].entries()){
      vm.runInContext('practiceIndex='+i+';weightIndex='+j+';practice()',context);
      answer(strength,(kg*dose).toFixed(2),(kg*dose/strength).toFixed(2));
      assert.match(nodes.modal.innerHTML,/Cálculo correto/);
      assert.match(nodes.modal.innerHTML,/Prova real/);
    }
  }
  vm.runInContext('practiceIndex=0;weightIndex=2;practice()',context);
  answer(50,16,'3,2');assert.match(nodes.modal.innerHTML,/posição da vírgula/);
  answer('0,05',16,'0,32');assert.match(nodes.modal.innerHTML,/mil vezes/);
});
test('O áudio suspenso é retomado por interação e respeita o botão de silêncio',()=>{
  const {context,click}=controller();
  vm.runInContext("class AudioContext{state='suspended';resume(){this.state='running';return Promise.resolve()}}",context);
  context.enableMonitor();
  assert.ok(vm.runInContext("beep&&audio.state==='running'",context));
  click('sound');context.enableMonitor();
  assert.equal(vm.runInContext("beep",context),false);
  click('sound');
  assert.equal(vm.runInContext("beep",context),true);
});

test('Fácil mistura o kit, rejeita marcar tudo e permite corrigir sem mudar ordem',()=>{
  const {click,nodes,checked,context,justify}=controller();
  click('tab:2','act:bag','tab:1','act:exam','act:iot');justify('iot');
  click('tab:3','act:team','tab:4');
  const order=()=>[...nodes.actions.innerHTML.matchAll(/type="checkbox" value="(\d+)"/g)].map(m=>Number(m[1]));
  const first=order();
  assert.equal(new Set(first).size,13);
  for(const value of first)checked.push({value});
  nodes.tube={value:'4.5'};
  vm.runInContext("s.blade='mac';s.cuff='with'",context);
  click('act:gear');assert.deepEqual(order(),first);
  assert.match(nodes.actions.innerHTML,/outros procedimentos/);
  assert.ok(!vm.runInContext('s.flags.gear',context));
  checked.length=0;for(let value=0;value<8;value++)checked.push({value});
  click('act:gear');assert.ok(vm.runInContext('s.flags.gear',context));
});
test('Difícil mantém rascunho protegido e oculta a solução até a revisão',()=>{
  const {nodes,context,submit,justify,click}=controller({'iot-settings':'{"mode":"hard","limit":0}'});
  nodes.command={value:''};
  for(const action of ['ambu','ABCDE','indicar IOT'])context.submitCommand(action);
  justify('iot');
  context.submitCommand('ajuda');context.submitCommand('kit');
  submit('kitForm',{elements:{blade:{value:'curva'},cuff:{value:'balonete'},tube:{value:'4,5'},list:{value:'O₂ </textarea><img src=x>'}}});
  assert.match(nodes.actions.innerHTML,/ausentes ou não reconhecidos/);
  assert.doesNotMatch(nodes.actions.innerHTML,/seringa|laringoscópio|<img src=x>/i);
  assert.match(nodes.actions.innerHTML,/&lt;img src=x&gt;/);
  click('giveUp','confirmGiveUp');
  assert.match(nodes.modal.innerHTML,/laringoscópio/i);
  assert.doesNotMatch(nodes.modal.innerHTML,/<img src=x>/);
});
test('O guia é independente da partida e as referências do fluxograma abrem as aulas',()=>{
  const {context,click,nodes}=controller();
  const data=()=>vm.runInContext('JSON.stringify(chapters())',context);
  const a=data();
  for(let i=1;i<8;i++){context.start(i);assert.equal(data(),a);}
  click('guide','flowchart');
  for(const i of [0,1,2,3,4,5,6,7,8,9,10,11])assert.ok(nodes.modal.innerHTML.includes('data-do="chapter:'+i+'"'));
  click('chapter:6');
  assert.match(nodes.modal.innerHTML,/1º Indutor[\s\S]*2º Bloqueador/);
  click('practice','chapter:6');assert.match(nodes.modal.innerHTML,/Etomidato/);
});

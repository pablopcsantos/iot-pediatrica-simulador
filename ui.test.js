'use strict';
// Test the controller and HTML output with a minimal DOM double, without a browser dependency.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const html=read('index.html');
function controller(){
  const nodes={};
  const checked=[],events={};
  let time=0;
  const saved={};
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
  const context=vm.createContext({document,performance:{now:()=>time},localStorage:{setItem(k,v){saved[k]=v;},getItem(k){return saved[k];}},requestAnimationFrame(){},setInterval(){}});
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
  return {click,nodes,checked,context,submit,wait,saved};
}
test('Interface oferece as ações até a revisão, inclusive após reoxigenação',()=>{
  const {click,nodes,checked,context}=controller();
  click('tab:2','act:bag','tab:1','act:exam','act:iot','tab:3','act:team','tab:4');
  for(const [,value] of nodes.actions.innerHTML.matchAll(/type="checkbox" value="(\d+)"/g))checked.push({value});
  nodes.tube={value:'4.5'};
  vm.runInContext("s.blade='mac';s.cuff='with'",context);
  click('act:gear','tab:5','drug:induction');
  context.runAction('calculate',{drug:'induction',mg:16,ml:'0,32'});
  click('drug:paralysis');
  context.runAction('calculate',{drug:'paralysis',mg:'19,2',ml:'1,92'});
  click('tab:2','act:prep','tab:5','act:induce','act:block','tab:6','act:scope','act:abort','act:bag','tab:6','act:scope','position','act:lift','pass','act:verify','tab:5','act:sedate');
  for(const [key,value] of Object.entries({vt:7,rate:20,peep:5,oxygen:40})){
    nodes[key]={value,dataset:{unit:''}};nodes['o'+key]={};
  }
  nodes.vc={};
  click('tab:7','act:vent','tab:1','act:finish');
  assert.match(nodes.modal.innerHTML,/100 \/ 100/);
});
test('Guia, troca de caso e observação sem IOT',()=>{
  const {click,nodes}=controller();
  click('guide','chapter:4');
  assert.match(nodes.modal.innerHTML,/Prega vocal/);
  click('close','cases','pick:5','tab:1','act:exam','act:support','tab:5','act:watch','tab:1','act:finish');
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
  const {click,nodes,checked,context,submit,wait}=controller();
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
  cmd('indicar IOT');cmd('pedir ajuda');cmd('materiais');
  assert.match(nodes.actions.innerHTML,/Macintosh/);
  assert.match(nodes.actions.innerHTML,/Miller/);
  for(let i=0;i<8;i++)checked.push({value:i});
  nodes.tube={value:'4.5'};vm.runInContext("s.blade='mac';s.cuff='with'",context);
  click('act:gear');
  for(const [name,key,mg,ml] of [['cetamina','induction',16,'0,32'],['rocurônio','paralysis','19,2','1,92']]){
    cmd(name);assert.match(nodes.actions.innerHTML,/doseForm/);
    assert.doesNotMatch(nodes.actions.innerHTML,/Continuar em|Induzir com|Bloquear com/);
    nodes.mg={value:mg};nodes.ml={value:ml};
    submit('doseForm',{dataset:{key}});
  }
  cmd('pré oxigenar');cmd('induzir com cetamina');cmd('bloquear com rocurônio');
  cmd('laringoscopia');
  assert.match(nodes.actions.innerHTML,/Campo obstruído/);
  assert.doesNotMatch(nodes.actions.innerHTML,/data-do="(position|pass|act:abort)/);
  click('history');assert.doesNotMatch(nodes.modal.innerHTML,/Interrompa|reoxigene|Continuar em/);click('close');
  cmd('abortar');cmd('ambu');cmd('laringoscopia');wait(8000);click('position');cmd('elevar lâmina');
  assert.equal(vm.runInContext('timer.until-timer.elapsed',context),22);
  assert.doesNotMatch(nodes.actions.innerHTML,/data-do="pass"/);
  cmd('passar o tubo');click('pass');cmd('capnografia e ausculta');cmd('sedoanalgesia');cmd('ventilador');
  for(const [key,value] of Object.entries({vt:7,rate:20,peep:5,oxygen:40}))nodes[key]={value};
  click('act:vent');cmd('reavaliar e concluir');
  assert.match(nodes.modal.innerHTML,/100 \/ 100/);
  assert.match(nodes.modal.innerHTML,/1,92 mL/);
});

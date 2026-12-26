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
  const checked=[];
  const document={
    addEventListener(){},
    body:{classList:{toggle(){}}},
    querySelectorAll(){return checked;},
    getElementById(id){return nodes[id];}
  };
  for(const [,id] of html.matchAll(/ id="([^"]+)"/g)){
    nodes[id]={style:{},innerHTML:'',addEventListener(){},querySelector(){return {};},
      getBoundingClientRect(){return {top:100,bottom:60};},
      showModal(){this.open=true;},close(){this.open=false;}};
  }
  const context=vm.createContext({document,requestAnimationFrame(){},setInterval(){}});
  for(const [,file] of html.matchAll(/script defer src="([^"]+)"/g)){
    vm.runInContext(read(file),context,{filename:file});
  }
  function click(...keys){
    for(const key of keys){
      const available=nodes.modal.open?[nodes.modal]:Object.values(nodes).filter(n=>n!==nodes.modal&&!n.hidden);
      assert.ok(available.some(n=>n.innerHTML.includes('data-do="'+key+'"')),'Ação ausente: '+key);
      context.handle(key);
    }
  }
  return {click,nodes,checked};
}
test('Interface oferece as ações até a revisão, inclusive após reoxigenação',()=>{
  const {click,nodes,checked}=controller();
  click('tab:2','act:bag','tab:1','act:exam','act:iot','tab:3','act:team','tab:4');
  for(const [,value] of nodes.actions.innerHTML.matchAll(/type="checkbox" value="(\d+)"/g))checked.push({value});
  nodes.tube={value:'4.5'};
  click('act:gear','tab:2','act:prep','tab:5','act:induce','act:block','tab:6','act:scope','act:abort','act:bag','tab:6','act:scope','act:lift','pass','act:verify','tab:5','act:sedate');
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

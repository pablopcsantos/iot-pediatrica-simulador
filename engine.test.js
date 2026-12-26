'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createCase,act,suggest,tubeSize,targetRate,materials}=require('./engine');
const cases=require('./cases');
const gear=c=>({blade:'mac',cuff:'with',items:materials.map((_,i)=>i),tube:tubeSize(c)});
const {calculation}=require('./training');
function prepare(s){
  for(const key of ['bag','exam','iot','team','gear'])act(s,key,key==='gear'?gear(s.c):null);
  for(const drug of ['induction','paralysis'])act(s,'calculate',{drug,...calculation(s.c,drug)});
  for(const key of ['prep','induce','block'])act(s,key);
  assert.equal(s.stage,'ready');
}
function intubate(s){
  prepare(s);
  act(s,'scope');
  if(s.poor){
    assert.ok(s.v[1]<94);
    act(s,'abort');
    assert.equal(s.stage,'rescue');
    act(s,'bag');
    assert.ok(s.v[1]>=94);
    act(s,'scope');
  }
  for(const key of ['position','lift','pass','verify'])act(s,key);
  if(s.c.event==='deep'){
    assert.equal(s.stage,'deep');
    assert.ok(!s.flags.confirmed);
    act(s,'reposition');
  }
  assert.ok(s.flags.confirmed);
  act(s,'sedate');
}
for(const c of cases)test(c.title,()=>{
  const s=createCase(c);
  if(c.care){
    act(s,'exam');
    if(c.care==='asthma')act(s,'oxygen');
    act(s,'support');
    act(s,c.care,c.care==='watch'?null:{...calculation(c,c.care),mcg:1200});
    assert.equal(s.attempts,0);
  }else{
    intubate(s);
    act(s,'vent',{vt:7,rate:targetRate(c),peep:5,oxygen:c.lung?60:40});
    if(c.event==='disconnect'){
      assert.equal(s.stage,'disconnect');
      assert.equal(s.v[5],0);
      act(s,'dopes');
    }
    assert.equal(s.v[5],40);
    assert.equal(s.flags.stable,true);
  }
  assert.equal(suggest(s)[0],1);
  act(s,'finish');
  assert.equal(s.stage,'done');
  assert.equal(s.score,100);
  assert.equal(s.v[1],97);
  assert.equal(s.log.some(x=>x.loss),false);
});
test('Bloqueio sem anestesia, atraso e recuperação',()=>{
  const s=createCase(cases[0]);
  act(s,'block');
  assert.ok(!s.flags.block);
  assert.ok(s.v[1]<cases[0].vitals[1]);
  act(s,'bag');
  assert.ok(s.v[1]>cases[0].vitals[1]);
  act(s,'finish');
  assert.notEqual(s.stage,'done');
});
test('Materiais incompletos e calibre inadequado',()=>{
  const s=createCase(cases[0]);
  for(const k of ['bag','exam','iot','team'])act(s,k);
  act(s,'gear',{items:[1],tube:4.5});
  assert.ok(!s.flags.gear);
  act(s,'gear',{...gear(s.c),tube:6.5});
  act(s,'prep');
  act(s,'induce');
  assert.ok(!s.flags.induced);
});
test('Não é possível avançar sem visão e repetir sem oxigenação',()=>{
  const s=createCase(cases[0]);
  prepare(s);act(s,'scope');act(s,'miss');act(s,'scope');
  assert.equal(s.stage,'rescue');
  assert.equal(s.attempts,1);
  act(s,'bag');act(s,'scope');act(s,'abort');
  assert.ok(s.failed);
  assert.equal(s.stage,'done');
});
test('Pressão e volume fora de limites, resposta à FiO₂ e ventilação minuto',()=>{
  const s=createCase(cases[4],{maxErrors:10});
  intubate(s);
  const v={vt:7,rate:18,peep:5,oxygen:40};
  act(s,'vent',{...v,vt:10});
  assert.equal(s.vent,null);
  act(s,'vent',{...v,peep:10});
  assert.equal(s.vent,null);
  act(s,'vent',{...v,oxygen:21});
  assert.ok(s.v[1]<94);
  act(s,'vent',{...v,rate:30});
  assert.ok(s.v[5]<35);
  act(s,'finish');assert.notEqual(s.stage,'done');
  act(s,'vent',v);act(s,'finish');assert.equal(s.stage,'done');
});
test('Suporte isolado ou IOT indevida não concluem o roteiro',()=>{
  for(const c of cases){
    const s=createCase(c);act(s,'exam');act(s,c.care?'iot':'support');
    assert.ok(!s.flags.plan);
    assert.equal(s.points,0);assert.equal(s.errors,1);
  }
});

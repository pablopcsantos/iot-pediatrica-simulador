'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const cases=require('./cases');
const {createCase,act,materials}=require('./engine');
const {interpret}=require('./commands');
const {validateOrder}=require('./pharmacy');
const {checkDose,settingsFor,newClock,renew,tick,readings}=require('./training');
test('Conferência independente de massa e volume em todos os pesos da SRI',()=>{
  for(const [kg,ml,mgR,mlR] of [[12,.24,14.4,1.44],[15,.3,18,1.8],[16,.32,19.2,1.92],[22,.44,26.4,2.64],[26,.52,31.2,3.12]]){
    assert.ok(validateOrder({kg,inducers:['ketamine']},'induction',{agent:'ketamine',unit:'mg',strength:50,perKg:1,amount:kg,volume:ml}).order);
    assert.ok(validateOrder({kg,inducers:['ketamine']},'paralysis',{agent:'rocuronium',unit:'mg',strength:10,perKg:1.2,amount:mgR,volume:mlR}).order);
  }
  assert.equal(checkDose(cases[1],'asthma',{mg:40,ml:8,mcg:1200}),'');
  assert.match(checkDose(cases[1],'asthma',{mg:40,ml:8,mcg:12}),/µg/);
  assert.equal(checkDose(cases[3],'croup',{mg:17,ml:'3,40'}),'');
});
test('Via, lâmina, balonete, preparo e cálculos não podem ser pulados',()=>{
  const s=createCase(cases[0],{maxErrors:20});
  for(const key of ['exam','bag','iot','team'])act(s,key,key==='iot'?{ids:[1]}:null);
  const kit={items:materials.map((_,i)=>i),blade:'mac',cuff:'with',tube:4.5};
  for(const bad of [{blade:'miller'},{cuff:'without'},{tube:5}]){
    act(s,'gear',{...kit,...bad});assert.ok(s.wrong&&!s.flags.gear);
  }
  act(s,'gear',kit);
  for(const ml of [3.2,-.32,'','0,32 mL','0,3.2','3.2e-1',NaN,Infinity]){
    act(s,'calculate',{drug:'induction',agent:'ketamine',unit:'mg',strength:50,perKg:1,amount:16,volume:ml});
    assert.ok(s.wrong&&!s.doses.induction);
  }
  act(s,'calculate',{drug:'induction',agent:'ketamine',unit:'mg',strength:50,perKg:1,amount:16,volume:'0,32'});
  act(s,'prep');act(s,'induce');assert.ok(!s.flags.induced);
  act(s,'calculate',{drug:'paralysis',agent:'rocuronium',unit:'mg',strength:10,perKg:1.2,amount:192,volume:'1,92'});
  assert.ok(!s.doses.paralysis);
  act(s,'calculate',{drug:'paralysis',agent:'rocuronium',unit:'mg',strength:10,perKg:1.2,amount:19.2,volume:'1,92'});
  act(s,'prep');act(s,'block');assert.ok(!s.flags.block);
  act(s,'induce');act(s,'block');assert.equal(s.stage,'ready');
});
test('Variação limitada, sem deriva, inclusive em apneia, desconexão e VCV',()=>{
  for(const c of cases){
    const s=createCase(c);
    const series=Array.from({length:240},(_,i)=>readings(s,i));
    assert.deepEqual(s.v,c.vitals);
    for(const [i,max] of [4,1,2,3,2].entries()){
      assert.ok(new Set(series.map(v=>v[i])).size>1);
      assert.ok(series.every(v=>Math.abs(v[i]-c.vitals[i])<=max));
    }
    assert.ok(series.every(v=>v[5]===null));
    s.v=[130,91,0,94,60,0];s.flags.bag=true;
    for(let i=1;i<100;i++)assert.deepEqual(readings(s,i).filter((_,i)=>i===2||i===5),[0,0]);
    s.v=[110,97,18,94,60,40];s.flags.stable=true;
    for(let i=1;i<100;i++){
      const v=readings(s,i);
      assert.equal(v[2],18);assert.ok(v[5]>=39&&v[5]<=41);
    }
  }
});
test('Relógio fracionário, prazo da tentativa inteira, limites e modo sem prazo',()=>{
  assert.deepEqual(settingsFor({mode:'x',limit:1}),{mode:'easy',limit:90});
  const t=newClock(90);tick(t,20.5);renew(t,'scope');
  assert.equal(t.until,50.5);assert.equal(tick(t,29.99),false);
  assert.equal(tick(t,10),true);assert.equal(t.elapsed,50.5);
  const short=newClock(15);renew(short,'scope');assert.equal(short.until,15);
  assert.equal(tick(newClock(0),99999),false);
});
test('Ordens em português com e sem acentos, negações e ambiguidades',()=>{
  const s=createCase(cases[0]);
  for(const [q,result] of [['não intubar','support'],['ofertar O₂','oxygen'],['pré-oxigenar','prep'],
    ['ventilar com bolsa e máscara','bag'],['chamo ajuda','team'],['separar material','gear'],
    ['indicar IOT','iot'],['rocurônio','paralysis'],['não administrar rocurônio',null],
    ['cetamina ou rocuronio',null],['cetamina 100 mg',null],['elevar a lâmina sem alavancar','lift'],
    ['intubar?',null],['abortar tentativa','abort'],['investigar DOPES','dopes'],['reavaliar ABCDE','finish']]){
      assert.equal(interpret(q,s),result,q);
  }
});

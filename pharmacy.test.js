'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const cases=require('./cases');
const {validateOrder}=require('./pharmacy');
const {createCase,act}=require('./engine');
const {interpret}=require('./commands');
const bag={drug:'infusion',agent:'fentanyl',mode:'continuous',perKg:1,strength:10,unit:'µg',amount:16,volume:1.6};
const ket={drug:'induction',agent:'ketamine',strength:50,unit:'mg',perKg:1,amount:16,volume:.32};
test('SBA, limites, concentração, agente e perfil do paciente',()=>{
  const valid=(d,c=cases[0])=>validateOrder(c,'induction',{...ket,...d}).order;
  assert.ok(valid({}));
  assert.ok(valid({perKg:'1,5',amount:24,volume:.48}));
  assert.ok(valid({perKg:2,amount:32,volume:.64}));
  for(const invalid of [{perKg:.5,amount:8,volume:.16},{perKg:2.1},{amount:160},{volume:3.2},{strength:10,volume:1.6},{agent:'rocuronium'},{unit:'µg'},{agent:'constructor'}])assert.ok(!valid(invalid));
  assert.ok(!valid({},cases[4]));
  assert.ok(valid({agent:'propofol',strength:10,perKg:2,amount:52,volume:5.2},cases[4]));
  assert.match(validateOrder(cases[4],'paralysis',{agent:'succinylcholine'}).error,/hipercalemia/);
  assert.ok(validateOrder(cases[0],'paralysis',{agent:'rocuronium',unit:'mg',perKg:.6,amount:9.6,volume:.96,strength:10}).error);
});
test('Programação exige posição confirmada, canal contínuo e conferência independente de cada parâmetro',()=>{
  const s=createCase(cases[0],{maxErrors:20});
  s.flags.gear=true;
  act(s,'program',bag);assert.ok(s.wrong&&!s.doses.infusion);
  s.flags.confirmed=true;s.stage='confirmed';
  act(s,'sedate');assert.ok(!s.flags.sedation);
  for(const d of [{mode:'bolus'},{unit:'mg'},{strength:50},{agent:'midazolam'},{perKg:1.1},{amount:1.6},{volume:16},{volume:'1e0'},{drug:'induction'}]){
    act(s,'program',{...bag,...d});
    assert.ok(s.wrong&&!s.doses.infusion);
    assert.equal(s.log.at(-1).delta,-10);
  }
  act(s,'program',bag);
  assert.equal(s.doses.infusion.volume,1.6);
  assert.ok(!s.flags.sedation);
  act(s,'vent',{vt:7,rate:20,peep:5,oxygen:40});
  assert.ok(!s.vent);
  act(s,'sedate',{agent:'midazolam'});assert.ok(s.wrong&&!s.flags.sedation);
  act(s,'sedate');assert.ok(s.flags.sedation);
  const score=s.points;
  act(s,'sedate');act(s,'program',bag);assert.equal(s.points,score);
});
test('Taxas, arredondamento decimal, negações e termos de bomba',()=>{
  const dose={...bag,agent:'midazolam',unit:'mg',strength:1,perKg:.08,amount:.96,volume:.96};
  assert.ok(validateOrder(cases[2],'infusion',dose).order);
  assert.ok(validateOrder(cases[7],'infusion',{...bag,perKg:.75,amount:11.25,volume:1.13}).order);
  const s=createCase(cases[0]);
  for(const [text,key] of [['não iniciar bomba',null],['fentanil ou midazolam',null],['preparar propofol','induction'],['iniciar bomba','sedate'],['bomba','inspectPump'],['iniciar bomba com fentanil','sedate'],['programar infusão com midazolam','infusion']])assert.equal(interpret(text,s),key);
});

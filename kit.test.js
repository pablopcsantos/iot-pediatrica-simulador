'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createCase,act}=require('./engine');
const cases=require('./cases');
const kit=require('./kit');
const fields={blade:'Macintosh 2',tube:'4,5 mm',cuff:'com balonete',list:'BVM, O2 com reservatório, aspirador e sondas, videolaringoscópio, tubos de reserva e guia, capnografia, monitor e estetoscópio, máscara laríngea, Guedel, seringa, manômetro, fixador, acesso venoso, medicações, ventilador'};
function submit(written){
  const s=createCase(cases[0]);s.mode='hard';s.flags={team:true,plan:true,bag:true};
  act(s,'gear',{written});return s;
}
test('Kit aceita vocabulário do guia, sinônimos e pontuação brasileira',()=>{
  assert.ok(submit(fields).flags.gear);
  const plain=kit.names.join('\n').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  assert.ok(submit({...fields,blade:'curva',tube:'4.5',cuff:'TOT com cuff',list:plain}).flags.gear);
  assert.equal(kit.parse({...fields,blade:'Miller'}).blade,'miller');
});
test('Kit escrito rejeita omissões, negações, intrusos e especificações incompatíveis',()=>{
  for(const bad of [{tube:'4,5 ou 5'},{blade:'reta ou curva'},{cuff:'sem cuff'},{tube:'5.0'},{list:''},
    ...kit.names.map((_,i)=>({list:kit.names.filter((_,j)=>j!==i).join(', ')})),
    ...kit.labels.slice(8).map(label=>({list:fields.list+', '+label})),
    {list:fields.list.replace('máscara laríngea','seringa de 5 mL')},
    {list:fields.list.replace('tubos de reserva','bateria reserva')},
    {list:fields.list.replace('BVM','bolsa')},{list:fields.list.replace('monitor','sem monitor')}]){
    const s=submit({...fields,...bad});
    assert.ok(!s.flags.gear,JSON.stringify(bad));assert.equal(s.errors,1);
  }
});
test('O modo difícil rejeita enviar os índices do modo fácil',()=>{
  const s=createCase(cases[0]);s.mode='hard';s.flags={plan:true,team:true};
  act(s,'gear',{items:kit.names.map((_,i)=>i),blade:'mac',tube:4.5,cuff:'with'});
  assert.ok(!s.flags.gear);
});

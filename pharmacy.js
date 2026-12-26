'use strict';
// Fixed fictional bedside inventory. The infusion entries are premixed syringes.
const agents={
  ketamine:{name:'Cetamina',unit:'mg',strength:50,pack:5,color:'#efbf5a',low:1,high:2},
  propofol:{name:'Propofol',unit:'mg',strength:10,pack:20,color:'#bbaffc',low:2,high:2},
  rocuronium:{name:'Rocurônio',unit:'mg',strength:10,pack:5,color:'#ff826f',low:.6,high:1.2},
  succinylcholine:{name:'Succinilcolina',unit:'mg',strength:20,pack:10,color:'#eb8b99'},
  fentanyl:{name:'Fentanil',unit:'µg',strength:10,pack:50,color:'#7ce1d8',low:.5,high:1,pump:true},
  midazolam:{name:'Midazolam',unit:'mg',strength:1,pack:50,color:'#89bffc',low:.05,high:.1,pump:true}
};
const pharmaNumbers=typeof module!=='undefined'?require('./training'):{numberInput,decimal};
// Inputs have at most four decimals. Keep integer ten-thousandths until each final rounding.
const roundDose=(scaled,divisor=1)=>Math.round(scaled/(100*divisor))/100;
function orderContext(c,role){
  if(role==='infusion')return c.pump==='fentanyl'?
    'Hipnose mantida pela equipe. Após reavaliação, a meta deste canal é analgesia opioide contínua. Monitorização respiratória e hemodinâmica em curso.':
    'Analgesia mantida pela equipe. Após reavaliação, a meta deste canal é sedação contínua com benzodiazepínico. Monitore ventilação, pressão e profundidade da sedação.';
  if(role==='paralysis')return (c.specialist?'Suspeita de doença neuromuscular. O especialista reviu indicação, dose e possibilidade de ação prolongada. ':'')+
    'Para este roteiro, escolha bloqueador não despolarizante na extremidade superior da faixa IV da tabela 7. Hipnose e resgate devem estar assegurados.';
  return c.inductionGoal;
}
function allowedAgent(c,role,key){
  if(role==='induction')return c.inducers?.includes(key);
  if(role==='paralysis')return key==='rocuronium';
  return role==='infusion'&&key===c.pump;
}
function validateOrder(c,role,d){
  const {numberInput,decimal}=pharmaNumbers;
  const fail=error=>({error});
  if(c.care||!c.inducers||!Object.hasOwn(agents,d?.agent))return fail('Escolha um medicamento disponível neste cenário.');
  const a=agents[d.agent];
  if(!allowedAgent(c,role,d.agent)){
    if(c.specialist&&d.agent==='succinylcholine')return fail('A doença neuromuscular suspeita aumenta o risco de hipercalemia grave com succinilcolina.');
    if(role==='induction'&&d.agent==='propofol')return fail('O propofol pode precipitar hipotensão e não cumpre o objetivo farmacológico deste cenário.');
    return fail('O agente não atende à meta deste canal ou etapa. '+orderContext(c,role));
  }
  const hourly=role==='infusion', suffix=hourly?'/h':'';
  if(hourly&&d.mode!=='continuous')return fail('Modo incompatível com uma infusão contínua. Bolus bloqueado.');
  if(d.unit!==a.unit)return fail('Unidade incompatível com o rótulo. Confira mg e µg antes de calcular.');
  const rate=numberInput(d.perKg);
  if(!(rate>=a.low&&rate<=a.high)||role==='paralysis'&&rate!==a.high){
    const expected=role==='paralysis'||a.low===a.high?decimal(a.high):decimal(a.low)+' a '+decimal(a.high);
    return fail('Dose fora do critério deste exercício. Revise '+expected+' '+a.unit+'/kg'+suffix+' para '+a.name+'.');
  }
  if(numberInput(d.strength)!==a.strength)return fail('Concentração incorreta. Divida a quantidade do rótulo pelo volume da apresentação.');
  const raw=Math.round(rate*10000)*c.kg;
  const amount=roundDose(raw),volume=roundDose(raw,a.strength);
  if(numberInput(d.amount)!==amount)return fail('Massa'+(hourly?' por hora':'')+' divergente. Verifique o peso e a dose por kg.');
  if(numberInput(d.volume)!==volume)return fail((hourly?'Vazão':'Volume')+' divergente. Use a concentração do rótulo e arredonde apenas o resultado final.');
  const solution=a.name+' IV · '+c.kg+' kg × '+decimal(rate)+' '+a.unit+'/kg'+suffix+' ≈ '+decimal(amount)+' '+a.unit+suffix+
    ' · '+decimal(a.strength)+' '+a.unit+'/mL → '+decimal(volume)+' mL'+suffix+'.';
  return {order:{agent:d.agent,perKg:rate,unit:a.unit,amount,volume,strength:a.strength,mode:hourly?'continuous':'single',solution}};
}
function describeOrder(d){
  const a=Object.hasOwn(agents,d?.agent)?agents[d.agent]:null;
  if(!a)return '';
  const {numberInput,decimal}=pharmaNumbers;
  const show=k=>Number.isFinite(numberInput(d[k]))?decimal(numberInput(d[k])):'—';
  const u=['mg','µg'].includes(d.unit)?d.unit:'—',h=d.drug==='infusion'?'/h':'';
  return ' Informado — '+a.name+' · '+show('perKg')+' '+u+'/kg'+h+' · '+show('strength')+' '+u+'/mL · '+show('amount')+' '+u+h+' · '+show('volume')+' mL'+h+(h?(d.mode==='continuous'?' · contínua':' · modo incorreto'):'')+'.';
}
if(typeof module!=='undefined')module.exports={agents,orderContext,validateOrder,describeOrder};

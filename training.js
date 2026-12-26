'use strict';
// Orders belong only to the fictional scenarios. No patient input or clinical dosing service.
const prescriptions={
  induction:{name:'Cetamina',route:'IV',perKg:1,strength:50,pack:5,color:'#efbf5a'},
  paralysis:{name:'Rocurônio',route:'IV',perKg:1.2,strength:10,pack:5,color:'#ff826f'},
  croup:{name:'Prednisolona',route:'oral',perKg:1,strength:5,pack:30,color:'#79cbfe'},
  asthma:{name:'Prednisolona',route:'oral',perKg:2,max:50,strength:5,pack:30,color:'#79cbfe'}
};
const decimal=n=>String(n).replace('.',',');
function numberInput(x){
  const value=String(x).trim();
  return /^\d{1,4}([.,]\d{1,4})?$/.test(value)?Number(value.replace(',','.')):NaN;
}
function calculation(c,key){
  const p=prescriptions[key];
  const mg=Math.min(Math.round(c.kg*p.perKg*100)/100,p.max??Infinity);
  const ml=Math.round(100*mg/p.strength)/100;
  return {mg,ml,solution:p.name+' '+p.route+' · '+c.kg+' kg × '+decimal(p.perKg)+' mg/kg = '+decimal(mg)+' mg'+
    (p.max?' (máximo '+p.max+' mg)':'')+' ÷ '+p.strength+' mg/mL = '+decimal(ml)+' mL.'+
    (key==='asthma'?' Salbutamol · 12 jatos × 100 µg = 1200 µg.':'')};
}
function checkDose(c,key,answer){
  const {mg,ml}=calculation(c,key);
  if(numberInput(answer?.mg)!==mg)return 'Dose em mg divergente.';
  if(numberInput(answer?.ml)!==ml)return 'Volume em mL divergente.';
  if(key==='asthma'&&numberInput(answer?.mcg)!==1200)return 'Dose inalada em µg divergente.';
  return '';
}
const defaults={mode:'easy',limit:90};
function settingsFor(input){
  const limit=Number(input?.limit);
  return {mode:input?.mode==='hard'?'hard':'easy',
    limit:Number.isInteger(limit)&&(limit===0||limit>=15&&limit<=300)?limit:defaults.limit};
}
function newClock(limit){
  return {elapsed:0,limit,until:limit||Infinity};
}
function renew(t,stage){
  // One deadline for the whole laryngoscopy, including exposure and tube placement.
  t.until=t.elapsed+(t.limit?(stage==='scope'?Math.min(t.limit,30):t.limit):Infinity);
}
function tick(t,seconds){
  t.elapsed=Math.min(t.elapsed+Math.max(0,seconds),t.until);
  return t.elapsed>=t.until;
}
// A non-accumulating display signal. Treatment targets always use the underlying case state.
function readings(s,time){
  const v=s.v.slice(),b=s.c.kg;
  const drift=(period,seed)=>.68*Math.sin(time/period+seed)+.32*Math.sin(time/(period*2.3)+seed/2);
  const oscillate=(period,amplitude,seed)=>Math.round(amplitude*drift(period,b+seed));
  if(time<1)return v;
  v[0]+=oscillate(2.1,4,2);
  v[1]=Math.min(100,Math.max(72,v[1]+(v[1]===100?0:oscillate(4.7,1,9))));
  if(!s.flags.bag&&v[2])v[2]+=oscillate(3.4,v[2]<15?1:2,6);
  const pressure=Math.floor(time/30);
  if(pressure){
    const delta=Math.round(3*drift(1,b+pressure));
    v[3]+=delta;v[4]+=Math.round(delta*.6);
  }
  if(v[5]>0){
    v[5]+=oscillate(3,1,5);
    if(s.flags.stable)v[5]=Math.max(35,Math.min(v[5],45));
  }
  return v;
}
if(typeof module!=='undefined')module.exports={prescriptions,numberInput,calculation,checkDose,settingsFor,newClock,renew,tick,readings};

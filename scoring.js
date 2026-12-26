'use strict';
function scoringRules(input){
  const valid=(key,max,fallback)=>{
    const n=Number(input?.[key]);
    return Number.isInteger(n)&&n>=1&&n<=max?n:fallback;
  };
  return {reward:valid('reward',50,10),penalty:valid('penalty',50,10),maxErrors:valid('maxErrors',20,5)};
}
function progressKey(s){
  return JSON.stringify([s.stage,s.flags,Object.keys(s.doses),s.positioned,s.lifted]);
}
function grade(s,entry,before,drug){
  const {reward,penalty,maxErrors}=s.rules;
  const key=entry.action==='calculate'?entry.action+':'+drug:entry.action;
  const changed=before!==progressKey(s);
  entry.outcome='neutral';
  entry.delta=0;
  if(entry.action==='giveUp'){entry.balance=s.points;return;}
  if(entry.loss){
    entry.outcome=entry.action==='timeout'?'timeout':'wrong';
    entry.delta=-penalty;
    if(entry.outcome==='wrong')s.errors++;
  }else if(changed&&!s.credited.includes(key)){
    entry.outcome='right';
    entry.delta=reward;
    s.hits++;
    s.credited.push(key);
  }
  entry.loss=Math.max(0,-entry.delta);
  s.points+=entry.delta;
  entry.balance=s.points;
  // A comparable index for legacy best results. The actual game balance may be negative.
  const earned=s.hits*reward;
  s.score=earned?Math.round(100*Math.max(0,s.points)/earned):0;
  if(s.errors>=maxErrors){
    s.stage='done';s.failed=true;s.gameOver=true;
    s.message='Limite de erros atingido. '+s.message;
  }
}
if(typeof module!=='undefined')module.exports={scoringRules,progressKey,grade};

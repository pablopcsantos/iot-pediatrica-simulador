'use strict';
const actionNames={
  giveUp:'Desistência',exam:'Avaliação ABCDE',bag:'Ventilação com bolsa',oxygen:'Oxigênio isolado',team:'Mobilização da equipe',
  iot:'Indicação de IOT',support:'Suporte sem IOT',gear:'Seleção de materiais',prep:'Pré-oxigenação e checagem',
  program:'Programação da bomba',calculate:'Cálculo de medicamentos',induce:'Indução',block:'Bloqueio neuromuscular',scope:'Laringoscopia',
  abort:'Interrupção da tentativa',position:'Posição da lâmina',lift:'Exposição da glote',pass:'Passagem do tubo',
  miss:'Seleção anatômica',verify:'Confirmação do tubo',reposition:'Correção da profundidade',sedate:'Sedoanalgesia',
  vent:'Parâmetros ventilatórios',dopes:'Revisão DOPES',ignore:'Aumento isolado da FiO₂',finish:'Reavaliação final',
  asthma:'Tratamento da asma',watch:'Observação',croup:'Tratamento do crupe',timeout:'Prazo encerrado'
};
const outcomes={right:'Acerto',wrong:'Erro',neutral:'Sem pontuação',timeout:'Tempo esgotado'};
const results={gaveUp:'Desistência',won:'Concluído',lost:'Game Over',timeout:'Tempo esgotado',rescue:'Resgate da equipe',left:'Interrompido'};
const signed=n=>(n>0?'+':'')+n;
const safe=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const logKey='iot-round-v2-';
let storageIssue=false,archiveFilter=-1,archivePage=0;
const recentRounds=new Map();
function roundData(){
  return {id:s.id,at:s.started,idx,mode:s.mode,limit:s.limit,rules:s.rules,seconds:sec,points:s.points,
    hits:s.hits,errors:s.errors,attempts:s.attempts,log:s.log,
    result:s.gaveUp?'gaveUp':s.interrupted||s.stage!=='done'?'left':s.gameOver?'lost':s.timeout?'timeout':s.failed?'rescue':'won'};
}
// Save one snapshot per round, so closing the tab also preserves interrupted games.
function saveRound(){
  if(!s?.log.length)return;
  const row=roundData();
  recentRounds.set(row.id,row);
  try{localStorage.setItem(logKey+row.id,JSON.stringify(row));}
  catch{storageIssue=true;}
}
function getRounds(){
  const rows=new Map(recentRounds);
  try{
    for(let i=0;i<localStorage.length;i++){
      const k=localStorage.key(i);
      if(!k?.startsWith(logKey))continue;
      try{
        const r=JSON.parse(localStorage.getItem(k));
        if(k===logKey+r.id&&Number.isInteger(r.idx)&&cases[r.idx]&&Object.hasOwn(results,r.result)&&
          Array.isArray(r.log)&&r.log.every(l=>l&&Array.isArray(l.v))&&r.rules&&
          [r.seconds,r.at,r.hits,r.errors,r.points].every(Number.isFinite)&&!rows.has(r.id))rows.set(r.id,r);
      }catch{storageIssue=true;}
    }
  }catch{storageIssue=true;}
  return [...rows.values()].filter(r=>r.id!==s.id||s.stage==='done').sort((a,b)=>b.at-a.at);
}
const storageWarning=()=>storageIssue?'<p class="note warning">O navegador não permitiu ler ou gravar todo o histórico. Os novos registros podem ficar disponíveis só nesta aba.</p>':'';
function sessionSummary(r){
  return '<div class="stats">'+[[r.points,'Pontos'],[r.hits,'Acertos'],[r.errors,'Erros'],[clock(r.seconds),'Tempo']].map(([v,label])=>'<div><strong>'+safe(v)+'</strong><small>'+label+'</small></div>').join('')+'</div>';
}
function reviewLog(log,blind=false){
  if(!log.length)return '<p>Nenhuma ação registrada.</p>';
  return '<ol class="decisions">'+log.map(l=>`<li>
    <div class="row"><b class="${l.loss?'warning':'positive'}">${safe(outcomes[l.outcome])} · ${safe(signed(l.delta))} pts</b>
    <small>${clock(Number(l.time))} · Saldo ${safe(l.balance)}</small></div>
    ${blind?'':'<strong>'+safe(actionNames[l.action]||'Outra conduta')+'</strong>'}
    <p>${safe(blind?l.fact:l.msg)}</p>
    ${l.rationale?'<div class="reasonReview"><b>Justificativa'+(l.written?' escrita':'')+'</b><p>'+safe(l.rationale)+'</p>'+(l.written?'<small>O jogo avalia a conduta. Revise o texto com o modelo ao fim do caso.</small>':'')+'</div>':''}
    <small>FC ${safe(l.v[0])} bpm · SpO₂ ${safe(l.v[1])}% · FR ${safe(l.v[2])} irpm</small>
  </li>`).join('')+'</ol>';
}
function archive(){
  const rows=getRounds().filter(r=>archiveFilter<0||r.idx===archiveFilter);
  const won=rows.filter(r=>r.result==='won').length;
  const withdrawals=rows.filter(r=>r.result==='gaveUp').length;
  const errors=rows.reduce((n,r)=>n+r.errors,0);
  const hits=rows.reduce((n,r)=>n+r.hits,0);
  const rate=hits+errors?Math.round(100*hits/(hits+errors))+'%':'—';
  const first=archivePage*10;
  const list=rows.slice(first,first+10).map((r,i)=>button('round:'+(i+first),
    `<span><small>${new Date(r.at).toLocaleString('pt-BR')} · ${r.mode==='hard'?'Difícil':'Fácil'}</small>
    <b>${cases[r.idx].title}</b>${results[r.result]} · ${r.points} pts</span>
    <span>${r.hits} acertos<br>${r.errors} erros</span>${icon('next',16)}`,'order round')).join('');
  show('Histórico de partidas',storageWarning()+(hard()&&s.stage!=='done'&&s.log.length?'':button('quizHistory','Histórico de quizzes','chart'))+
    '<label class="row">Caso<select id="filterCase"><option value="-1">Todos os casos</option>'+cases.map((c,i)=>'<option value="'+i+'" '+(archiveFilter===i?'selected':'')+'>'+c.title+'</option>').join('')+'</select></label>'+
    '<div class="note">'+'Partidas '+rows.length+' · Concluídas '+won+' · Desistências '+withdrawals+' · '+rate+' de acertos nas condutas avaliadas</div>'+
    (list||'<p>Nenhuma partida anterior neste filtro.</p>')+
    '<div class="row">'+(first?button('page:'+(archivePage-1),'Anteriores','chart'):'')+
    (rows.length>first+10?button('page:'+(archivePage+1),'Próximas','chart'):'')+'</div>'+
    '<small>Os registros ficam neste navegador. Partidas interrompidas entram na análise. O tempo esgotado aparece separado dos erros de conduta.</small>','review');
}
function roundDetails(i){
  const row=getRounds().filter(r=>archiveFilter<0||r.idx===archiveFilter)[i];
  if(!row)return archive();
  const {rules:r}=row;
  show(cases[row.idx].title,button('page:'+archivePage,'Voltar ao histórico','chart')+
    '<p>'+results[row.result]+' · '+new Date(row.at).toLocaleString('pt-BR')+' · '+(row.mode==='hard'?'Difícil':'Fácil')+'</p>'+
    sessionSummary(row)+'<p>Acerto +'+safe(r.reward)+' · Erro −'+safe(r.penalty)+' · Limite de erros '+safe(r.maxErrors)+
    ' · '+(row.limit?safe(row.limit)+' s por decisão':'Sem prazo')+' · Tentativas de IOT '+safe(row.attempts)+'</p>'+
    discussion(cases[row.idx])+'<h3>Decisões em ordem cronológica</h3>'+reviewLog(row.log)+button('pick:'+row.idx,'Treinar este caso','order primary'),'review');
}

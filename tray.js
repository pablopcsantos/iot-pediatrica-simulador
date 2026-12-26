'use strict';
function instrument(kind){
  const blade=kind==='mac'||kind==='miller',curved=kind==='mac';
  const metal='url(#metal'+kind+')';
  const shaft=curved?'M25 67Q109 78 156 19':'M25 67L157 50';
  const tube='M18 16Q32 84 146 61';
  return `<svg viewBox="0 0 170 90" aria-hidden="true">
    <defs><linearGradient id="metal${kind}" x2=".2" y2="1"><stop stop-color="#818f9c"/><stop offset=".33" stop-color="#fff"/><stop offset=".7" stop-color="#8693a4"/><stop offset="1" stop-color="#e2f4ff"/></linearGradient></defs>
    ${blade?`<path d="M12 50h21l4 23H13zM13 52V40h12v12" fill="${metal}"/><circle cx="22" cy="62" r="4" fill="#4a5c68"/>
      <path d="${curved?'M30 47Q91 56 151 23Q104 76 31 69Z':'M30 47Q64 53 153 44L31 68Z'}" fill="${metal}"/>
      <path d="${shaft}" stroke="#738396" stroke-width="8" fill="none"/><path d="${shaft}" stroke="#e0eef5" stroke-width="4" fill="none"/>
      <path d="${curved?'M24 52Q75 67 116 45':'M24 52L118 48'}" stroke="#687884" stroke-width="6" fill="none"/><circle cx="117" cy="46" r="4" fill="#fff9cb"/>`:
      `<path d="${tube}" stroke="#8abbd1" stroke-width="16" fill="none"/><path d="${tube}" stroke="#d4effb" stroke-width="10" fill="none"/><path d="${tube}" stroke="#377999" stroke-width="2" fill="none"/>
       <path d="M8 9L23 4L30 20L13 26Z" fill="${metal}"/><path d="M45 51L50 43M55 56L59 48M65 60L69 52M75 62L77 54M85 63L87 55M94 70L96 57" stroke="#263746" stroke-width="2"/>
       <ellipse cx="139" cy="61" rx="4" ry="2.8" fill="#204458"/>
       ${kind==='with'?'<rect x="101" y="48" width="30" height="33" rx="12" fill="#8fdaf9" fill-opacity=".64" stroke="#d8f6ff"/><path d="M114 62Q51 65 45 37T94 18" fill="none" stroke="#bbdeea" stroke-width="2"/><rect x="84" y="11" width="28" height="16" rx="8" fill="#38bde0"/><path d="M112 19h13" stroke="#d4effb" stroke-width="8"/>':''}`}
  </svg>`;
}
function vial(key){
  const p=prescriptions[key];
  return `<svg viewBox="0 0 146 142" aria-hidden="true">
    <defs><linearGradient id="v${key}"><stop stop-color="#476174"/><stop offset=".25" stop-color="#edfaff"/><stop offset=".6" stop-color="#98b6c6"/><stop offset=".93" stop-color="#415965"/><stop offset="1" stop-color="#adcddb"/></linearGradient></defs>
    <path d="M48 18h50v15q18 5 18 18v73q0 10-11 10H41q-11 0-11-10V51q0-13 18-18Z" fill="url(#v${key})"/>
    <rect x="43" y="6" width="60" height="17" rx="4" fill="${p.color}"/><path d="M38 49v74M50 11h43" stroke="#ffffff99" stroke-width="4"/>
    <path d="M30 53H116V117H30Z" fill="#f7f7f4"/><path d="M30 53H116V62H30Z" fill="${p.color}"/>
    <g fill="#0f2233" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold"><text x="73" y="77">${p.name}</text><text x="73" y="93">${p.strength} mg/mL</text><text x="73" y="108" font-size="10">${p.pack} mL · ${p.route}</text></g></svg>`;
}
function gearPanel(){
  const locked=s.flags.gear?'disabled':'';
  if(hard()){
    const draft=s.kitDraft||{};
    const field=(key,label,size=40)=>'<label>'+label+'<input type="text" name="'+key+'" maxlength="'+size+'" autocomplete="off" value="'+safe(draft[key])+'" required '+locked+'></label>';
    return '<form id="kitForm"><h3>Conferência do kit</h3>'+
      '<div class="kitFields">'+field('blade','Lâmina')+field('cuff','Tipo de tubo')+field('tube','Diâmetro interno (mm)',8)+'</div>'+
      '<label>Materiais e equipamentos<textarea name="list" rows="6" required maxlength="1400" autocomplete="off" '+locked+'>'+safe(draft.list)+'</textarea></label>'+
      '<small>Escreva os itens separados por vírgula ou por linha. Inclua só o que você solicita. O reconhecimento é local e aceita abreviações comuns.</small>'+
      (locked?'<p>Conferência concluída.</p>':'<button class="order primary" type="submit">Conferir pedido</button>')+'</form>';
  }
  s.kitOrder??=airwayKit.shuffled();
  const pick=(group,k,title,subtitle)=>`<label class="pick"><input type="radio" name="${group}" value="${k}" ${s[group]===k?'checked':''} ${locked}>${instrument(k)}<strong>${title}</strong><small>${subtitle}</small></label>`;
  return `<div class="tray"><div><h3>Lâmina</h3><div class="pair">${pick('blade','mac','Macintosh','Curva')}${pick('blade','miller','Miller','Reta')}</div>
    <h3>Tubo orotraqueal</h3><div class="pair">${pick('cuff','with','Com cuff','Balão piloto')}${pick('cuff','without','Sem cuff','Sem balonete')}</div>
    <label class="row">Diâmetro interno<select id="tube" ${locked}><option value="0">Calibre</option>${[3,3.5,4,4.5,5,5.5,6,6.5].map(t=>'<option value="'+t+'" '+(s.tube===t?'selected':'')+'>'+decimal(t.toFixed(1))+' mm</option>').join('')}</select></label></div>
    <div><h3>Conferência do kit</h3><small>Selecione o necessário para a IOT e deixe de fora os itens de outros procedimentos.</small>${s.kitOrder.map(i=>`<label class="item"><input type="checkbox" value="${i}" ${s.gear.includes(i)?'checked':''} ${locked}>${airwayKit.labels[i]}</label>`).join('')}
    ${locked?'<p>Pedido conferido pela equipe.</p>':order('gear','Enviar pedido',true)}</div></div>`;
}
function dosePanel(key){
  const p=prescriptions[key];
  const input=(id,label)=>`<label>${label}<input id="${id}" type="text" inputmode="decimal" autocomplete="off" maxlength="10" required></label>`;
  return `<form id="doseForm" data-key="${key}">
    <div class="drug">${vial(key)}<div><small>Ordem simulada · ${s.c.kg} kg</small>
    <h3>${p.name} · ${p.route}</h3><b>${decimal(p.perKg)} mg/kg</b>${p.max?' · máx. '+p.max+' mg':''}<p>${p.strength} mg/mL · ${p.pack} mL</p></div></div>
    ${!hard()?'<p>Peso × dose por kg = mg. Divida pela concentração para obter mL.</p>':''}
    <div class="pair">${input('mg','Dose (mg)')}${input('ml','Volume (mL)')}</div>
    ${key==='asthma'?'<p>Salbutamol com espaçador · 12 jatos de 100 µg nesta etapa.</p>'+input('mcg','Dose inalada (µg)'):''}
    <small>Use até duas casas decimais. Não faça diluição neste exercício.</small>
    <button class="order primary" type="submit">Conferir e simular tratamento${icon('check')}</button></form>`;
}
const phases={induction:'Indução',paralysis:'Bloqueio',infusion:'Bomba pós-IOT'};
let selectedAgent='';
function ampoule(id){
  const a=agents[id],syringe=a.pump||id==='succinylcholine';
  const body=syringe?
    '<path d="M17 18H36V7h7v41h-7V37H17v9h-6V10h6zM42 13H135v28H42zM135 22h16v10h-16z" fill="#cbdfeb"/><path d="M55 18h78v18H55z" fill="'+a.color+'"/><path d="M60 13v7m10-7v5m10-5v7m10-7v5m10-5v7m10-7v5m10-5v7" stroke="#243440" stroke-width="2"/>':
    '<rect x="65" y="2" width="30" height="10" rx="3" fill="'+a.color+'"/><path d="M68 12h24v4q11 1 11 11v22q0 4-5 4H62q-5 0-5-4V27q0-10 11-11z" fill="#bad3df"/><path d="M58 26h44v20H58z" fill="white"/><path d="M58 26h44v6H58z" fill="'+a.color+'"/><path d="M62 36h27m-27 5h34" stroke="#3d5469"/>';
  return '<svg viewBox="0 0 160 56" aria-hidden="true">'+body+'</svg><b>'+a.name+'</b><span>'+decimal(a.strength*a.pack)+' '+a.unit+' / '+a.pack+' mL</span>';
}
function pumpScreen(){
  const order=s.doses.infusion;
  if(!order)return '';
  return `<div class="pump"><small>CANAL 01 · ${s.flags.sedation?'EM INFUSÃO':'EM ESPERA'}</small>
   <strong>${decimal(order.volume)} mL/h</strong><span>${agents[order.agent].name} · ${decimal(order.strength)} ${order.unit}/mL</span>
   <span>${decimal(order.perKg)} ${order.unit}/kg/h · ${decimal(order.amount)} ${order.unit}/h</span></div>`;
}
function orderForm(role){
  if(s.doses[role])return (role==='infusion'?pumpScreen():'')+'<p>'+s.doses[role].solution+'</p>';
  const pump=role==='infusion',h=pump?'/h':'';
  const field=(name,title)=>`<label>${title}<input name="${name}" type="text" inputmode="decimal" maxlength="10" autocomplete="off" required></label>`;
  const rack=hard()?[selectedAgent]:Object.keys(agents).filter(id=>!!agents[id].pump===pump);
  const cards=rack.map(id=>`<label class="pick"><input name="agent" required type="radio" value="${id}" ${hard()?'checked':''}>${ampoule(id)}</label>`).join('');
  return `<form id="rxForm" data-key="${role}">
    <h3>${phases[role]} IV · ${s.c.name} · ${s.c.kg} kg</h3>
    <p>${orderContext(s.c,role)}</p>
    <div class="rxBody"><div><small>${pump?'Seringa pronta · solução final simulada':'Apresentação disponível · conteúdo total'}</small><div class="rack ${hard()?'single':''}">${cards}</div></div>
    <div>
    ${pump?'<label class="row">Canal 01<select name="mode" required><option value="">Modo</option><option value="bolus">Bolus</option><option value="continuous">Contínuo</option></select></label>':''}
    <label class="row">Unidade de massa<select required name="unit"><option value="">Selecionar</option><option>mg</option><option>µg</option></select></label>
    <div class="pair">${field('strength','Concentração (/mL)')}${field('perKg','Dose (/kg'+h+')')}${field('amount','Massa total'+h)}${field('volume',pump?'Vazão (mL/h)':'Volume (mL)')}</div>
    <small>Use a unidade selecionada nos três primeiros campos. Arredonde massa e volume ou vazão separadamente a duas casas, sem arredondar os passos intermediários.</small>
    ${!hard()?'<p class="rxTip">'+(pump?'Taxa horária × peso ÷ concentração = mL/h.':'Dose por kg × peso ÷ concentração = mL.')+'</p>':''}
    <button type="submit" class="order primary">${pump?'Conferir e programar':'Conferir preparo'}${icon('check')}</button>
    </div></div>
  </form>`;
}
function medicines(){
  if(drug)return phases[drug]?orderForm(drug):dosePanel(drug);
  const section=k=>button('drug:'+k,phases[k]+'<small>'+(s.doses[k]?agents[s.doses[k].agent].name+' ✓':'Selecionar fármaco')+'</small>','order');
  if(s.flags.confirmed)return pumpScreen()+(s.doses.infusion?(s.flags.sedation?'':order('sedate','Confirmar e iniciar infusão',true)):section('infusion'));
  return '<h3>Preparo da sequência rápida</h3>'+section('induction')+section('paralysis')+
    '<h3>Administração</h3>'+order('induce','Administrar indutor conferido')+order('block','Administrar bloqueador conferido')+
    '<h3>Tratamento e observação</h3>'+button('drug:asthma',plans.asthma,'order')+button('drug:croup',plans.croup,'order')+order('watch',plans.watch);
}

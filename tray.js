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
  const pick=(group,k,title,subtitle)=>`<label class="pick"><input type="radio" name="${group}" value="${k}" ${s[group]===k?'checked':''} ${locked}>${instrument(k)}<strong>${title}</strong><small>${subtitle}</small></label>`;
  return `<div class="tray"><div><h3>Lâmina</h3><div class="pair">${pick('blade','mac','Macintosh','Curva')}${pick('blade','miller','Miller','Reta')}</div>
    <h3>Tubo orotraqueal</h3><div class="pair">${pick('cuff','with','Com cuff','Balão piloto')}${pick('cuff','without','Sem cuff','Sem balonete')}</div>
    <label class="row">Diâmetro interno<select id="tube" ${locked}><option value="0">Calibre</option>${[3,3.5,4,4.5,5,5.5,6,6.5].map(t=>'<option value="'+t+'" '+(s.tube===t?'selected':'')+'>'+decimal(t.toFixed(1))+' mm</option>').join('')}</select></label></div>
    <div><h3>Conferência do kit</h3>${materials.map((m,i)=>`<label class="item"><input type="checkbox" value="${i}" ${s.gear.includes(i)?'checked':''} ${locked}>${m}</label>`).join('')}
    ${locked?'<p>Pedido conferido pela equipe.</p>':order('gear','Enviar pedido',true)}</div></div>`;
}
function dosePanel(key){
  const p=prescriptions[key],injection=p.route==='IV';
  const input=(id,label)=>`<label>${label}<input id="${id}" type="text" inputmode="decimal" autocomplete="off" maxlength="10" required></label>`;
  return `<form id="doseForm" data-key="${key}">
    <div class="drug">${vial(key)}<div><small>Ordem simulada · ${s.c.kg} kg</small>
    <h3>${p.name} · ${p.route}</h3><b>${decimal(p.perKg)} mg/kg</b>${p.max?' · máx. '+p.max+' mg':''}<p>${p.strength} mg/mL · ${p.pack} mL</p></div></div>
    ${!hard()?'<p>Peso × dose por kg = mg. Divida pela concentração para obter mL.</p>':''}
    <div class="pair">${input('mg','Dose (mg)')}${input('ml','Volume (mL)')}</div>
    ${key==='asthma'?'<p>Salbutamol com espaçador · 12 jatos de 100 µg nesta etapa.</p>'+input('mcg','Dose inalada (µg)'):''}
    <small>Use até duas casas decimais. Não faça diluição neste exercício.</small>
    <button class="order primary" type="submit">${injection?'Conferir preparo':'Conferir e simular tratamento'}${icon('check')}</button></form>`;
}
function medicines(){
  if(drug)return dosePanel(drug);
  const card=k=>button('drug:'+k,vial(k)+'<strong>'+prescriptions[k].name+'</strong><small>'+(s.doses[k]?'Conferido ✓':'Calcular dose')+'</small>','pick');
  return '<h3>Preparo da sequência rápida</h3><div class="pair">'+card('induction')+card('paralysis')+
    '</div><h3>Administração</h3>'+order('induce','Induzir com cetamina')+order('block','Bloquear com rocurônio')+order('sedate','Iniciar sedoanalgesia pós-IOT')+
    '<h3>Tratamento e observação</h3>'+button('drug:asthma',plans.asthma,'order')+button('drug:croup',plans.croup,'order')+order('watch',plans.watch);
}

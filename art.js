'use strict';
const paths={
  sim:'M2 4h20v14H2z M8 22h8M12 18v4M5 11h3l2-4 3 8 2-4h4',
  cases:'M3 6V4h6l2 2h10v14H3zM3 10h18',
  guide:'M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-6-2-10 1v15',
  volume:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
  mute:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',
  full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  clock:'M9 2h6m-3 0v3m6 2 2-2M12 9v5m8-1a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
  pause:'M9 6v12m6-12v12', reset:'M4 4v6h6M4 10a8 8 0 1 1 1 8',
  clip:'M9 5H5v16h14V5h-4M9 3h6v4H9zM9 12h6m-6 4h4',
  person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a8 5 0 0 1 16 0v2',
  weight:'M9 6a3 3 0 1 1 6 0 3 3 0 1 1-6 0M6 9h12l3 12H3z',
  heart:'M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5z',
  monitor:'M1 12h6l3-9 4 18 3-9h6',
  tip:'M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM10 21h4',
  history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v6l4 2',
  close:'M6 6l12 12M6 18 18 6', next:'M9 5l7 7-7 7', check:'M4 12l5 5L20 6',
  steth:'M5 3H3v6a5 5 0 0 0 10 0V3h-2M8 14v1a5.5 5.5 0 0 0 11 0v-3m2.5-2.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  lungs:'M12 2v9l-5 4m5-4 5 4M9 8C7 4 3 10 2 17q-1 6 5 4l3-2v-5m5-6c2-4 6 2 7 9q1 6-5 4l-3-2v-5',
  team:'M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2a7 5 0 0 1 14 0v2M17 4q6 3 0 7m1 4q4 1 4 6',
  kit:'M3 7h18a1 1 0 0 1 1 1v12H2V8a1 1 0 0 1 1-1M8 7V4h8v3M9 13.5h6m-3-3v6',
  meds:'M14 4l6 6M16 6l4-4m-2 0 4 4M14 4 4 14l6 6 10-10M7 17l-5 5m9-15 3 3m-6 0 3 3',
  scope:'M5 3h5v12H5zM5 15v3c3 1 10 2 16-4-2 6-10 9-16 7zM5 7h3m-3 4h3',
  vent:'M2 3h20v15H2zM2 14h20M6 21h12M12 18v3M5 9h3l2-3 3 6 2-3h4M18 16h1',
  pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  dice:'M3 3h18v18H3zM7 7h.5m9 10h.5M12 12h.5M7 17h.5M16 7h.5',
  alert:'M12 3 2 21h20zM12 9v5m0 3v.2'
};
function icon(name,size=20){
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='pause'?3.5:1.8)+'" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[name]+'"/></svg>';
}
// Coordinates match the fixed camera and remain aligned when the viewport crops the room.
function overlay(s){
  if(!s.flags.bag||s.stage==='scope'||s.stage==='rescue'||s.failed) return '';
  const tube=s.flags.confirmed||['verify','deep'].includes(s.stage);
  const d=tube?'M443 254C472 247 468 205 510 226S665 352 907 303':'M444 256C432 210 400 204 355 236S258 290 178 287';
  return `<defs><linearGradient id="g"><stop stop-color="#438ba2"/><stop offset=".4" stop-color="#d0f7ff"/><stop offset=".9" stop-color="#5bafbd"/></linearGradient></defs>
  ${tube?'<path d="M399 244l85 13-4 15-83-13z" fill="#faebd8" opacity=".9"/>':'<path d="M444 306 Q465 306 493 255 Q506 209 445 209 Q382 209 394 255 Q422 306 444 306Z" fill="#60d5ff55" stroke="url(#g)" stroke-width="10"/><ellipse cx="444" cy="257" rx="22" ry="19" fill="url(#g)"/><path d="M110 284Q95 247 158 253T230 289Q216 330 149 321T110 284Z" fill="url(#g)" stroke="#477887" stroke-width="3"/>'}
  <g fill="none" stroke-linecap="round"><path d="${d}" stroke="#29556c" stroke-width="${tube?14:23}"/><path d="${d}" stroke="#9bd7df" stroke-width="${tube?11:20}"/><path d="${d}" stroke="#efffff" stroke-width="4" opacity=".7" transform="translate(0 -3)"/></g>`;
}
// Schematic view from the blade. The selectable glottic aperture shares its shape with the guide.
function larynx(lift,poor=false,study=false){
  return `<svg class="larynx" viewBox="0 0 400 245" role="group" aria-label="Vista esquemática da laringe">
    <defs><radialGradient id="mucosa"><stop stop-color="#541a2d"/><stop offset=".55" stop-color="#c06168"/><stop offset=".8" stop-color="#85313e"/><stop offset="1" stop-color="#310f23"/></radialGradient>
    <linearGradient id="flap" x2="0" y2="1"><stop stop-color="#8c344a"/><stop offset=".75" stop-color="#fc9d91"/><stop offset="1" stop-color="#a2364f"/></linearGradient></defs>
    <g ${study?'':'data-do="miss"'}><rect width="400" height="245" fill="url(#mucosa)"/>
    <path d="M88 66Q118 130 126 163C110 209 180 206 200 171C220 206 290 209 274 163Q282 130 312 66Q200 100 88 66" fill="url(#flap)"/>
    <path d="M200 53Q172 97 123 154Q144 192 200 160Q256 192 277 154Q228 97 200 53" fill="#ffdfc4"/>
    <ellipse cx="200" cy="207" rx="40" ry="8" fill="#380e21"/>
    </g>
    <path ${lift&&!poor&&!study?'data-do="pass" role="button" tabindex="0" aria-label="Passar entre as pregas vocais"':''} d="M200 65Q181 124 146 152Q200 144 254 152Q219 124 200 65" fill="#210e1b"/>
    <path ${study?'':'data-do="miss"'} d="M54 0Q130 ${lift?120:370} 200 ${lift?46:178}Q270 ${lift?120:370} 346 0" fill="url(#flap)" stroke="#ffafa2" stroke-width="4"/>
    ${poor?'<path d="M0 40Q135 0 260 55T400 20V245H0" fill="#bd9568" opacity=".85" data-do="miss"/>':''}
    ${study?'<g stroke="white" fill="none"><path d="M93 25h65M205 126h103M150 139 88 112H22M195 206H95"/></g><g fill="white" style="font:bold 13px Arial"><text x="15" y="29">Epiglote</text><text x="310" y="130">Glote</text><text x="15" y="105">Prega vocal</text><text x="15" y="210">Esôfago</text></g>':''}
  </svg>`;
}

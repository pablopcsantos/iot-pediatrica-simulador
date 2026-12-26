'use strict';
// The same contours define the visible landmarks and the interactive surface.
function airway({straight=false,study=false,positioned=false,lifted=false,poor=false,blind=false,passed=false,hard=false,aim=false}={}){
  const exposed=study||lifted||passed, blade=positioned||exposed;
  const shift=exposed?0:positioned?63:117;
  const target=(key,label)=>study||passed||poor?'':`data-do="${key}" role="button" tabindex="0" aria-label="${hard?'Região central':label}"`;
  const sheen=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff9e9" opacity=".68"/>`;
  const aperture='M300 108 Q293 152 254 225 Q300 240 346 225 Q307 152 300 108Z';
  const valley='M169 48 Q300 104 431 48 Q417 111 300 112 Q183 111 169 48Z';
  const side=`
    <path d="M0 0H245Q97 79 128 201T260 348L0 405Z" fill="url(#wall)"/>
    <path d="M30 330Q162 289 139 175T196 26Q77 90 103 187T30 330" fill="#56101e" opacity=".54"/>
    <path d="M187 37C89 153 229 163 175 266Q161 317 101 310C193 369 220 283 201 226Q157 118 187 37" fill="url(#fold)"/>
    <path d="M300 76 C225 65 180 144 199 222 Q204 335 297 256 L300 234 Q234 260 237 205 Q263 100 300 76" fill="url(#fold)"/>
    <path d="M302 92Q251 122 224 207 Q237 205 254 225 Q292 161 302 92" fill="url(#cord)"/>
    <path d="M296 116Q278 173 251 218" stroke="#fff9dc" stroke-width="4" fill="none"/>
    <path d="M160 272Q235 200 265 229Q305 274 263 284C225 294 234 232 160 272" fill="url(#hump)"/>
    <path d="M241 249Q252 240 263 250M193 120Q171 167 207 212M87 160Q71 120 122 78" stroke="#ffdfce" stroke-width="4" opacity=".38" fill="none"/>
    ${sheen(250,245,9,3)}${sheen(263,249,3,2)}${sheen(185,148,3,10)}${sheen(100,109,3,4)}
    ${Array.from({length:18},(_,i)=>`<path d="M${i*6} 345q${30+i} -50 ${8+i} -148t20 -149" fill="none" stroke="#ffbfaf" opacity=".07"/>`).join('')}`;
  return `<svg class="larynx" viewBox="0 0 600 360" role="group" aria-label="Campo de videolaringoscopia" ${study||passed?'':'data-do="miss"'}>
    <defs>
      <radialGradient id="wall" cx=".43" cy=".47" r=".58"><stop stop-color="#260812"/><stop offset=".47" stop-color="#681226"/><stop offset=".73" stop-color="#dd716b"/><stop offset="1" stop-color="#4e101c"/></radialGradient>
      <linearGradient id="fold"><stop stop-color="#7b2333"/><stop offset=".46" stop-color="#f99c8c"/><stop offset=".69" stop-color="#b2434c"/><stop offset="1" stop-color="#621324"/></linearGradient>
      <linearGradient id="cord"><stop stop-color="#bb6863"/><stop offset=".4" stop-color="#f8cbac"/><stop offset=".85" stop-color="#fff1d3"/></linearGradient>
      <linearGradient id="epi" x2="0" y2="1"><stop stop-color="#642238"/><stop offset=".45" stop-color="#bd4951"/><stop offset=".88" stop-color="#ffb09a"/><stop offset="1" stop-color="#932935"/></linearGradient>
      <radialGradient id="hump" cx=".55" cy=".32" r=".65"><stop stop-color="#ffceaf"/><stop offset=".51" stop-color="#ec887d"/><stop offset="1" stop-color="#951c35"/></radialGradient>
      <radialGradient id="shadow"><stop offset=".52" stop-opacity="0"/><stop offset="1" stop-color="#140514" stop-opacity=".81"/></radialGradient>
      <linearGradient id="blade"><stop stop-color="#334355"/><stop offset=".25" stop-color="#cde1ec"/><stop offset=".6" stop-color="#84909c"/><stop offset=".93" stop-color="#f5faff"/><stop offset="1" stop-color="#435066"/></linearGradient>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".57" numOctaves="2"/></filter>
    </defs>
    <rect width="600" height="360" fill="url(#wall)"/>
    <g transform="translate(0 ${exposed?0:38})">
    ${side}<g transform="translate(600 0) scale(-1 1)">${side}</g>
    <path d="M161 324Q300 259 439 324Q300 314 161 324" fill="#440e20"/>
    <path d="M146 329Q300 300 454 329L550 375H50Z" fill="url(#hump)"/>
    <path d="${aperture}" fill="#190811" ${exposed&&(!hard||aim)?target('pass','Passar entre as pregas vocais'):''}/>
    <path d="M277 201Q300 188 323 201M272 211Q300 197 328 211M267 220Q300 205 333 220" fill="none" stroke="#602830" stroke-width="4" opacity=".52" pointer-events="none"/>
    </g>
    <g transform="translate(0 ${shift})">
      <path d="M0 -142H600V18Q495 6 399 68Q300 110 201 68Q107 8 0 18" fill="url(#epi)"/>
      <path d="M60 -56Q259 77 291 36L300 87Q160 71 60 -56M540 -56Q341 77 309 36L300 87Q440 71 540 -56" fill="url(#hump)"/>
      <path d="${valley}" fill="#4a1221"/>
      <path d="M99 -4Q202 115 300 92Q398 115 501 -4C451 157 397 118 300 114C203 118 149 157 99 -4" fill="url(#epi)" stroke="#ffd4b763" stroke-width="3"/>
      <path d="M156 71Q213 119 267 104M340 105Q407 115 446 70" fill="none" stroke="#ffdbcc" opacity=".68" stroke-width="4"/>
      ${!blade&&!poor?`<path d="${straight?'M170 76Q300 135 430 76L410 102Q300 143 190 102Z':valley}" fill="transparent" stroke="transparent" stroke-width="20" ${target('position',straight?'Posicionar sob a epiglote':'Posicionar na valécula')}/>`:''}
      ${blade&&!study&&straight?'<path d="M202 -173L212 105Q255 120 300 109L290 -173Z" fill="url(#blade)" stroke="#342c3b" stroke-width="3"/>':''}
      ${blade&&!study&&!straight?'<path d="M140 -173L213 66Q221 86 340 76L324 -173" fill="url(#blade)" stroke="#342c3b" stroke-width="3"/><path d="M229 -165L255 70" stroke="#eff6fc" stroke-width="6"/>':''}
    </g>
    ${poor?blind?'<path d="M0 0H600V360H0" fill="url(#wall)"/><path d="M-74 317Q278 25 639 300V360H0" fill="url(#epi)"/>':
    '<path d="M0 107Q102 181 217 119T615 79V370H0" fill="#ecc7a4" opacity=".94"/>'+Array.from({length:67},(_,i)=>`<circle cx="${(i*103)%600}" cy="${146+(i*89)%210}" r="${4+i%14}" fill="#f6e7cd91" stroke="#fffcea" stroke-width="2"/>`).join(''):''}
    <rect width="600" height="360" fill="url(#shadow)" pointer-events="none"/>
    <rect width="600" height="360" filter="url(#grain)" opacity=".09" pointer-events="none"/>
    ${passed?'<path d="M301 207Q402 212 570 417" stroke="#143242" stroke-width="56" fill="none" stroke-linecap="round"/><path d="M301 207Q402 212 570 417" stroke="url(#blade)" stroke-width="50" fill="none" stroke-linecap="round"/><path d="M301 207Q402 212 570 417" stroke="#227f9a" stroke-width="4" fill="none"/>':''}
    ${study?`<g stroke="white" stroke-width="2" fill="none"><path d="M140 92H200M303 180H478M260 160L179 200H38M290 306H105M298 77L406 31H543"/></g><g fill="white" style="font:bold 19px Arial;paint-order:stroke;stroke:#391322;stroke-width:4"><text x="42" y="98">Epiglote</text><text x="485" y="185">Glote</text><text x="38" y="192">Prega vocal</text><text x="67" y="330">Entrada esofágica</text><text x="448" y="24">Valécula</text></g>`:''}
  </svg>`;
}

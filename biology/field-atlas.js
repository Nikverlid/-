/* State-driven field notebook illustrations. Values come from the original activities. */
(()=>{
'use strict';
const svg=(d)=>`<svg class="field-atlas-figure" viewBox="0 0 640 330" aria-hidden="true" focusable="false">${d}</svg>`;
const grain=(id,n,box,colors)=>Array.from({length:n},(_,i)=>{const [x,y,w,h]=box;const u=(i*163.415)%1,v=(i*77.643)%1;return `<ellipse cx="${(x+u*w).toFixed(1)}" cy="${(y+v*h).toFixed(1)}" rx="${.6+(i%7)*.45}" ry="${.4+(i%4)*.35}" fill="${colors[i%colors.length]}" opacity=".43"/>`}).join('');
const leaf='<path d="M8 80C2 45 39 15 98 7C95 61 74 97 32 91Z"/><path d="M5 98L82 23M21 82L21 60M32 73L58 71M46 57L47 34M57 47L77 46" fill="none" stroke="#fff4b1" stroke-opacity=".62" stroke-width="2.7" stroke-linecap="round"/>';
const fish='<path d="M-21 0Q-1-26 27 0Q-1 24-21 0L-37-11V12Z" fill="#a8d7c6" stroke="#304f51" stroke-width="1.6"/><path d="M-2-9q9 3 6 14m-12-11 5-10 12 6" fill="none" stroke="#527c7c" opacity=".8"/><circle cx="18" cy="-2" r="2" fill="#263e3a"/>';
const sites=['Дно','Средний слой','Подо льдом'];
function pond(depth){
 const y=[259,180,102][depth], bandY=[218,139,60][depth];
 return svg(`<defs><linearGradient id="fa-water" x2="0" y2="1"><stop stop-color="#bfe7e5"/><stop offset=".48" stop-color="#569aaa"/><stop offset="1" stop-color="#2a5065"/></linearGradient><linearGradient id="fa-ice" x2="0" y2="1"><stop stop-color="#fbfff8"/><stop offset="1" stop-color="#9ad1d9"/></linearGradient><pattern id="fa-stones" width="72" height="23" patternUnits="userSpaceOnUse"><ellipse cx="9" cy="12" rx="8" ry="4" fill="#948d74"/><ellipse cx="41" cy="18" rx="13" ry="4" fill="#85998a"/><circle cx="54" cy="8" r="3" fill="#b9b493"/></pattern></defs>
 <rect width="640" height="330" fill="url(#fa-water)"/>
 <path d="M9 61H624L486 267H338Z" fill="#e7fff5" opacity=".11"/><path d="M136 61H257L408 262H364Z" fill="#e7fff5" opacity=".19"/>
 <rect x="17" y="${bandY}" width="606" height="73" rx="14" fill="#f3fbdc" fill-opacity=".12" stroke="#f8f6df" stroke-opacity=".83" stroke-width="2.5" stroke-dasharray="7 6"/>
 <path d="M0 143Q80 136 166 144T337 143T510 143T654 143M-10 221Q90 211 186 220T379 221T667 219" fill="none" stroke="#d7f1df" opacity=".43"/>
 <path d="M0 264Q98 282 190 288T369 291T640 270V330H0Z" fill="#535f53"/><path d="M0 264Q98 282 190 288T369 291T640 270V330H0Z" fill="url(#fa-stones)"/>
 <g fill="none" stroke="#94bd9d" stroke-width="4" stroke-linecap="round"><path d="M75 285q-15-41 0-67m0 54q17-17 16-28m-18 17q-13-3-18-15M542 272q-16-30-4-55m0 26q14 1 17-11m-21 10q-8 1-12-10M573 267q-11-40 8-63m-8 42q-10 1-17-12"/></g>
 <g transform="translate(193 173) scale(1.05)">${fish}</g><g transform="translate(258 201) scale(-.73 .73)">${fish}</g>
 ${grain('pond',85,[16,60,604,228],['#dff2d3','#b7d9d3','#f1f8d7'])}
 <path d="M0 36Q77 22 161 39T331 39T512 39T640 36V61Q527 64 402 55T197 62T0 60Z" fill="url(#fa-ice)" stroke="#fafff0" stroke-width="2"/><path d="M0 34Q82 20 163 38T333 37T511 37T640 33" fill="none" stroke="#f7fcf5" stroke-width="14"/><path d="M106 34l21 8-14 3 12 8m361-19 10 5 15 2-13 9" fill="none" stroke="#74aab4" opacity=".6" stroke-width="2"/>
 <g transform="translate(448 ${y})"><path d="M0 ${-y+24}V0" fill="none" stroke="#493f33" stroke-width="4"/><path d="M0 ${-y+24}V0" fill="none" stroke="#f3d9a1" stroke-width="1.1"/><rect x="-14" width="28" height="18" rx="6" fill="#ecd9a2" stroke="#394a46" stroke-width="2"/><rect x="-16" y="12" width="32" height="26" rx="8" fill="#b58247" stroke="#4b463d" stroke-width="2"/><rect x="-8" y="18" width="16" height="12" rx="3" fill="#d7efdb" stroke="#4d7268"/><circle r="2.3" cx="4" cy="24" fill="#40865b"/></g>
 <g transform="translate(25 ${bandY+10})"><rect rx="9" width="143" height="27" fill="#173c43"/><text x="12" y="19" fill="#f0faec" font-weight="750" font-size="15">${sites[depth]}</text></g>`);
}
function light(hour){
 const sky=[['#edb68d','#f7dec0','#a5b88a'],['#dcf4cf','#fdf0b0','#78a988'],['#dfa587','#f2d5a5','#829497'],['#23374d','#50727b','#2d554a']][hour];
 const night=hour===3;
 const positions=[[149,86],[320,54],[477,87],[435,62]];
 const [sx,sy]=positions[hour];
 return svg(`<defs><linearGradient id="fa-sky" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset=".53" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient><linearGradient id="fa-leaf"><stop stop-color="${night?'#4a7768':'#a2bd4b'}"/><stop offset=".55" stop-color="${night?'#315e51':'#42824b'}"/><stop offset="1" stop-color="#204e40"/></linearGradient><marker id="fa-air" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9Z" fill="context-stroke"/></marker></defs>
 <rect width="640" height="330" fill="url(#fa-sky)"/><circle cx="${sx}" cy="${sy}" r="45" fill="${night?'#e1ead5':'#fff3ba'}" opacity=".34"/><circle cx="${sx}" cy="${sy}" r="23" fill="${night?'#e4f0e2':'#fff6b8'}"/>
 ${night?grain('stars',48,[12,12,620,114],['#edf5dd','#c0d8c5']):'<path d="M30 90q32-22 60-7 24-12 43 2m326 34q33-11 50-8 26-21 53-4" stroke="#fff8d8" opacity=".44" stroke-width="10" stroke-linecap="round" fill="none"/>'}
 <path d="M0 254Q130 204 276 245T640 246V330H0Z" fill="#48775d" opacity=".32"/><path d="M0 287Q188 242 310 284T640 274V330H0Z" fill="#365e49" opacity=".35"/>
 <rect x="34" y="32" width="572" height="266" rx="22" fill="none" stroke="#f4fae8" stroke-opacity=".68" stroke-width="1.5"/>
 <path d="M145 299Q234 251 294 194Q318 158 356 88" fill="none" stroke="#264d43" stroke-width="11"/><path d="M145 295Q234 247 294 192Q318 155 356 88" fill="none" stroke="#9eaa65" stroke-width="4"/>
 <g transform="translate(242 99) rotate(13 50 50) scale(1.7)" fill="url(#fa-leaf)">${leaf}</g>
 <g transform="translate(301 212) rotate(97 25 36) scale(.96)" fill="url(#fa-leaf)">${leaf}</g>
 <g transform="translate(189 169) rotate(-52 40 33) scale(.94)" fill="url(#fa-leaf)">${leaf}</g>
 <g fill="none" stroke-width="4.4" marker-end="url(#fa-air)"><path d="${night?'M232 166Q194 138 133 139':'M132 139Q188 142 235 167'}" stroke="#8e432d"/><path d="${night?'M514 173Q474 203 416 185':'M417 185Q474 203 515 174'}" stroke="#145c6b"/></g>
 <g font-size="18" font-weight="800" text-anchor="middle" fill="#284742"><rect x="68" y="111" width="67" height="28" rx="8" fill="#f9edca"/><text x="101" y="131">CO₂</text><rect x="516" y="149" width="58" height="28" rx="8" fill="#e4f8e9"/><text x="545" y="169">O₂</text></g>`);
}
function litter(week,layer){
 const zones=['Поверхность','Подстилка','Влажный слой'];
 const ys=[64,129,211];
 const leafs=[[86,40,9,1],[196,53,-5,.82],[344,42,15,.79],[462,54,-7,1.05]].map(([x,y,a,z],i)=>`<g transform="translate(${x} ${y+(week===1?52:0)}) rotate(${a}) scale(${z*(week===1?.71:1)})" fill="${['#a15e40','#b88047','#cf9b51','#b28040'][i]}">${leaf}</g>`).join('');
 const mycelium=Array.from({length:10},(_,i)=>`<path d="M${172+i*21} ${266+i%3*7}q${(i%2?1:-1)*36}-60 ${(i%2?1:-1)*64} -53m${(i%2?1:-1)*27} 18q-12-18 -38 -24" stroke-width="${i%3===0?2.3:1.55}"/>`).join('');
 return svg(`<defs><linearGradient id="fa-dirt" x2="0" y2="1"><stop stop-color="#e2bb79"/><stop offset=".38" stop-color="#966646"/><stop offset=".68" stop-color="#674830"/><stop offset="1" stop-color="#463f33"/></linearGradient></defs>
 <rect width="640" height="330" fill="#cadbbc"/><path d="M0 62Q113 29 263 64T640 56V330H0Z" fill="url(#fa-dirt)"/><path d="M0 132Q96 108 229 138T443 138T640 129M0 212Q128 189 211 215T407 211T644 216" fill="none" stroke="#eacb8d" stroke-opacity=".45" stroke-width="3"/>
 ${grain('soil',210,[2,59,632,265],['#fbe0ad','#b6956d','#292b26','#bdb58a'])}
 <rect x="13" y="${ys[layer]}" width="614" height="64" rx="12" fill="#faeeaf" fill-opacity=".11" stroke="#fff1ba" stroke-width="2.5" stroke-opacity=".8" stroke-dasharray="10 6"/>
 ${week<2?leafs:''}
 ${week===1?'<g transform="translate(322 191) rotate(-17)"><ellipse rx="39" ry="19" fill="#463f32" stroke="#c7ac82" stroke-width="2.5"/><path d="M-23-15q9 14 0 29m11-31q9 14 0 33M0-17q9 14 0 33m12-29q9 14 0 25m12-21q9 10 0 17" fill="none" stroke="#bca784" opacity=".74" stroke-width="3"/><path d="M38-2l18-14m-18 17 20 6" fill="none" stroke="#493f33" stroke-width="2"/></g>':''}
 ${week===2?`<g fill="none" stroke="#f2dfa9" opacity=".84" stroke-linecap="round">${mycelium}</g>`:''}
 <g transform="translate(25 ${ys[layer]+10})"><rect rx="8" width="131" height="26" fill="#4d4636"/><text x="10" y="18" fill="#fff2cb" font-size="14" font-weight="750">${zones[layer]}</text></g>`);
}
function columns(samples){
 const render=(i,n,out)=>{const x=i?393:114;let top=85-(n/60)*31,bottom=279-out*1.17;const chunks=grain('col',144,[x+17,88,100,103],['#c59f78','#ad815f','#4e3729','#d5aa80','#b7996f']);
 return `<g><rect x="${x+24}" y="45" width="90" height="246" rx="14" fill="#c6d9cd" opacity=".57"/><rect x="${x}" y="44" width="137" height="251" rx="16" fill="url(#fa-glass)" stroke="#79a194" stroke-width="2.2"/>
 <path d="M${x+13} ${top}h111v${198-top}h-111Z" fill="#659da7" fill-opacity=".32"/><rect x="${x+13}" y="85" width="111" height="106" rx="4" fill="${i?'#765644':'#8f6c4a'}"/>${chunks}
 <path d="M${x+14} 190h109v13h-109Z" fill="#b8c2ad" stroke="#637b70"/>
 <path d="M${x+12} ${bottom}h113v${280-bottom}h-113Z" fill="url(#fa-colwater)"/><path d="M${x+12} ${bottom}h113" stroke="#83bcc2" stroke-width="2"/>
 ${[228,250,272].map(y=>`<path d="M${x+107} ${y}h17" stroke="#57756a" stroke-width="2"/>`).join('')}
 <path d="M${x+9} 57v224M${x+129} 57v224" stroke="#fff" opacity=".6" stroke-width="3"/>
 ${out?`<path d="M${x+70} 204q-7 10 0 16 7-6 0-16Z" fill="#7dc2c7" stroke="#548f91" stroke-width="1"/>`:''}
 <rect x="${x-4}" y="285" width="145" height="14" rx="5" fill="#576c58" stroke="#3b5349"/><text x="${x+69}" y="321" text-anchor="middle" fill="#304e43" font-size="19" font-weight="700">${i?'Уплотнённая':'Рыхлая'}</text></g>`;};
 return svg(`<defs><linearGradient id="fa-glass"><stop stop-color="#f8fff8" stop-opacity=".85"/><stop offset=".48" stop-color="#ddf3e8" stop-opacity=".18"/><stop offset="1" stop-color="#abcfca" stop-opacity=".81"/></linearGradient><linearGradient id="fa-colwater" x2="0" y2="1"><stop stop-color="#b5e3d7"/><stop offset="1" stop-color="#66a5ae"/></linearGradient></defs><rect width="640" height="330" fill="#e8f1df"/><path d="M0 296H640V330H0Z" fill="#c9d6bc"/><text x="320" y="29" text-anchor="middle" fill="#476956" font-size="17" font-weight="750">Сравнение двух колонок</text>${samples.map(([,n,o],i)=>render(i,n,o)).join('')}`);
}
function strata(fitted,tree){
 const layers=['Крона','Подлесок','Травяной ярус'];
 const crown='<path d="M119 101Q74 73 121 54Q102 22 168 17Q215 2 240 36Q295 27 308 55Q351 76 312 103Q271 130 225 112Q157 125 119 101Z" fill="url(#fa-crown)" stroke="#487658" stroke-width="2.5"/>';
 return svg(`<defs><linearGradient id="fa-crown"><stop stop-color="#bccd67"/><stop offset="1" stop-color="#42785b"/></linearGradient><linearGradient id="fa-forest" x2="0" y2="1"><stop stop-color="#e4efd0"/><stop offset="1" stop-color="#91b172"/></linearGradient></defs><rect width="640" height="330" fill="url(#fa-forest)"/>
 <path d="M0 183Q179 150 293 192T640 182V330H0Z" fill="#b3cb92"/><path d="M0 269Q82 240 247 269T640 264V330H0Z" fill="#789766"/>
 <path d="M412 258q-6-88 12-155m64 151q1-113-13-160M51 257q8-101-2-133" fill="none" stroke="#5d7e5e" opacity=".46" stroke-width="7"/>
 ${tree?`<path d="M185 284q9-36 11-95l-7-84 37-6q16 100-1 183Z" fill="#8d704b" stroke="#674f3a" stroke-width="3"/><path d="M203 269q9-89 2-154m19 24q-6 31-4 58" fill="none" stroke="#c0a472" opacity=".65" stroke-width="4"/>${crown}`:'<path d="M168 287q22-23 23-45l33 4 11 34Z" fill="#997c56" stroke="#654c3a" stroke-width="3"/><ellipse cx="207" cy="244" rx="17" ry="7" fill="#b79a69" stroke="#785c43" stroke-width="2"/>'}
 ${tree&&(fitted&1)?'<ellipse cx="211" cy="144" rx="11" ry="16" fill="#40372e"/><g transform="translate(244 144)"><ellipse rx="14" ry="9" fill="#deb444" stroke="#48644e"/><ellipse cx="8" cy="-6" rx="8" ry="7" fill="#465a4a"/><path d="M15-8 23-5 15-3Z" fill="#77563b"/><circle cx="10" cy="-8" r="1.5" fill="#fff8dc"/></g>':''}
 ${Array.from({length:7},(_,i)=>`<ellipse cx="${76+i*71}" cy="${221+i%2*13}" rx="${24+i%3*7}" ry="${18+i%3*4}" fill="${['#7fa762','#5b925e','#75a161'][i%3]}" stroke="#5e8557" stroke-width="1.5"/>`).join('')}
 ${fitted&2?'<g fill="#eebfc1" stroke="#bc7f83" stroke-width="1.5"><circle cx="385" cy="198" r="6"/><circle cx="403" cy="207" r="6"/><circle cx="422" cy="195" r="6"/></g><ellipse cx="414" cy="170" rx="8" ry="5" fill="#d9aa47" stroke="#543e2d" stroke-width="3"/>':''}
 ${Array.from({length:28},(_,i)=>{let x=10+i*23;return `<path d="M${x} 310q-4-22-12-27m12 27q1-24 13-34" fill="none" stroke="${i%2?'#9db46b':'#597f55'}" stroke-width="2.5" stroke-linecap="round"/>`}).join('')}
 ${fitted&4?'<g fill="none" stroke="#c9ee9a" stroke-width="4"><path d="M391 314q8-29 1-40m20 43q12-22 6-34"/><path d="M392 289q-9-9-19-8m19 6q12-12 21-8m4 15q10-9 19-4"/></g>':''}
 <g stroke="#365d4d" stroke-dasharray="7 6" opacity=".45"><path d="M13 136H624M13 251H624"/></g>${layers.map((l,i)=>`<g transform="translate(451 ${26+i*107})"><rect rx="8" width="160" height="26" fill="#254942" fill-opacity=".91"/><text x="13" y="19" font-size="16" font-weight="750" fill="#f7f9e9">${l}</text></g>`).join('')}`);
}

function network(from,edges,mode){
 const centers=[[107,109],[325,104],[539,109],[446,263],[201,263]];
 const names=['Трава','Кузнечик','Лягушка','Грибы','Остатки листьев'];
 const glyphs=[
 '<g transform="translate(-39 -40) scale(.8)" fill="#498768">'+leaf+'</g>',
 '<g fill="#81924b" stroke="#516747" stroke-width="2.8" stroke-linecap="round"><ellipse cx="-5" rx="26" ry="12"/><circle cx="-24" cy="-4" r="8"/><path d="M5 8l17-28 15 34M-12 9l-14 10m10-26-19-13m48 28-3 13" fill="none"/></g>',
 '<g fill="#6caa7d" stroke="#467658" stroke-width="2.7"><path d="M-25 11q-15 13-27 4 8-20 25-16m52 12q14 14 26 5-8-20-26-15"/><ellipse rx="32" ry="20"/><circle cx="-16" cy="-16" r="9"/><circle cx="16" cy="-16" r="9"/><path d="M-16 7q16 12 32 0" fill="none"/><circle cx="-16" cy="-16" r="2" fill="#294a41"/><circle cx="16" cy="-16" r="2" fill="#294a41"/></g>',
 '<path d="M-15 25v-25h12v24m12 4v-41h12v41" fill="#e1c192" stroke="#806a52" stroke-width="2.5"/><path d="M-30 3q7-24 23-22 14 2 17 20m-10-14q8-30 23-26 13 3 19 26" fill="#a16b54" stroke="#805845" stroke-width="2.5"/>',
 '<g fill="#c09253"><g transform="translate(-40 -31) scale(.59)">'+leaf+'</g><g transform="translate(9 -11) rotate(33) scale(.42)">'+leaf+'</g></g>'
 ];
 const lines=['M178 108H248','M395 108H468','M291 263H370'];
 return svg(`<defs><marker id="fa-food-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 1L10 5 0 9Z" fill="#377b62"/></marker></defs>
 <rect width="640" height="330" fill="#e6efdf"/><path d="M0 202Q156 170 327 203T640 199" fill="none" stroke="#bccfb2" stroke-width="2"/>
 ${centers.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><rect x="-68" y="-58" width="136" height="111" rx="15" fill="${i===from&&edges.length<3?'#d2e7c7':'#f9f8e9'}" stroke="${i===from&&edges.length<3?'#397551':'#9eb593'}" stroke-width="${i===from&&edges.length<3?3:1.75}"/><g transform="translate(0 -10)">${glyphs[i]}</g><text y="38" text-anchor="middle" fill="#2c5146" font-size="17" font-weight="730">${names[i]}</text></g>`).join('')}
 <g fill="none" stroke="#377b62" stroke-width="3.5" stroke-linecap="round" marker-end="url(#fa-food-arrow)">${[1,7,23].flatMap((edge,i)=>edges.includes(edge)?[`<path d="${lines[i]}" opacity="${edges.length!==3|| (i===2?mode:!mode)?1:.25}"/>`]:[]).join('')}${edges.length===3&&mode?'<path d="M434 203Q411 171 376 186Q269 226 161 164" stroke-dasharray="7 7"/>':''}</g>
 ${edges.length===3?`<text x="320" y="185" text-anchor="middle" fill="#365b4b" font-size="16" font-weight="730">${mode?'Вещества возвращаются в среду':'Энергия передаётся по пищевой цепи'}</text>`:''}`);
}
function terrain(index,series,wet){
 const kind=series===0?['edge','forest','slope','shore'][index]:series===2?['forest','meadow','bog','shore'][index]:['meadow','edge','forest'][index];
 const sunny=kind==='slope'||kind==='meadow';
 const canopy=kind==='forest'||kind==='shore'||kind==='bog';
 const tree=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 97Q11 57 4 19H17Q21 60 17 99Z" fill="#7c6a48"/><path d="M7 79 11 31" fill="none" stroke="#c3a872" stroke-width="2"/><path d="M-28 48q-25-14-2-31-9-24 35-27 22-20 43 7 31 5 25 27 15 12-18 25-24 9-45-3-15 16-38 2Z" fill="url(#fa-canopy)" stroke="#668a59" stroke-width="2"/></g>`;
 const trees=(kind==='bog'?[[510,125,.52],[594,118,.56]]:kind==='shore'?[[104,72,1.35],[492,40,1.8],[588,27,1.6]]:kind==='forest'?[[21,36,2.1],[206,60,1.5],[401,40,2],[562,35,1.9]]:kind==='edge'?[[430,88,1.1],[486,67,1.65],[563,85,1.2]]:kind==='meadow'?[[520,128,.72],[563,134,.61]]:[[591,147,.45]]).map(v=>tree(...v)).join('');
 return svg(`<defs><linearGradient id="fa-canopy"><stop stop-color="#b5bf67"/><stop offset="1" stop-color="#52805f"/></linearGradient><linearGradient id="fa-field" x2="0" y2="1"><stop stop-color="${sunny?'#f1e8b3':'#d7e9c7'}"/><stop offset="1" stop-color="${kind==='slope'?'#ac995d':'#80a56a'}"/></linearGradient><linearGradient id="fa-creek"><stop stop-color="#c1dfd0"/><stop offset="1" stop-color="#60a2a3"/></linearGradient></defs>
 <rect width="640" height="330" fill="${wet?'#c6d6d3':'#e0efe0'}"/><circle cx="${canopy?471:119}" cy="48" r="${sunny?28:21}" fill="#f2dfa0" opacity="${canopy?.37:.86}"/>
 <path d="${kind==='slope'?'M0 252Q272 224 408 113Q492 51 640 96V330H0Z':'M0 209Q204 134 365 172T640 170V330H0Z'}" fill="url(#fa-field)"/>
 ${trees}
 ${kind==='bog'?'<path d="M0 245q109-40 226-35t124 28l-23 23q-99-26-168 1t-159-12Z" fill="url(#fa-creek)" stroke="#6f9e89" stroke-width="2"/><path d="M130 238V204m0 13 13-16m24 37v-31m0 9-12-10m200 45v-35m0 12 13-14m35 37v-40m0 13-10-12" fill="none" stroke="#688955" stroke-width="3"/>':kind==='shore'?'<path d="M0 219Q192 216 320 249T640 283V330H0Z" fill="url(#fa-creek)" stroke="#719d84" stroke-width="2"/><path d="M36 259q60 0 101 9m189 7q40-4 86 13m68 12 83 11" fill="none" stroke="#d7f0e2" stroke-width="3"/>':''}
 ${grain('terr',110,[0,197,632,127],['#f5edbd','#547e58','#b8c982'])}
 ${kind==='slope'?'<path d="M25 280q108-5 180-51m15 43q118-23 193-85m-23 86q116-28 207-91" fill="none" stroke="#b48b5e" stroke-width="9" stroke-opacity=".55" stroke-linecap="round"/>':''}
 ${canopy?'<path d="M0 307q113-33 204 0m222 6q91-44 188-13" fill="none" stroke="#5d885f" stroke-width="17" stroke-opacity=".5" stroke-linecap="round"/>':''}
 ${wet?Array.from({length:28},(_,i)=>`<path d="M${(i*67)%634} ${(i*77)%314}l-9 16" stroke="#eef8ea" stroke-opacity=".54" stroke-width="1.8" stroke-linecap="round"/>`).join(''):''}
 <g transform="translate(280 227)"><ellipse cx="9" cy="68" rx="42" ry="8" fill="#496d53" opacity=".28"/><path d="M11 68V0m0 44-23 23m23-23 23 23" fill="none" stroke="#856845" stroke-width="4"/><rect x="-14" y="1" width="49" height="35" rx="5" fill="#e9dfbc" stroke="#617c6a" stroke-width="2.4"/><rect x="-6" y="9" width="33" height="17" rx="3" fill="#cee7cc" stroke="#698a73"/><path d="M-1 20l5-4 5 1 4-5 7 5" fill="none" stroke="#46795f" stroke-width="1.6"/></g>`);
}


function landscape(mode,selected,storm){
 const creek='M15 64Q130 109 197 82T362 105T500 78T634 110';
 const tracks=['M20 121Q196 116 307 135T615 120','M20 247Q207 281 368 249T615 250','M20 179Q208 58 371 150T615 185'];
 const markers=[[124,41],[406,202],[294,155],[530,245]];
 const tint=['#ffde9e','#f3e99e','#dfedb4','#d8eaf2'];
 const circles=Array.from({length:31},(_,i)=>{const x=i<17?40+(i*47)%314:394+(i*33)%192;const y=i<17?28+(i*13)%143:22+(i*9)%62;return `<g transform="translate(${x} ${y})"><ellipse cy="9" rx="14" ry="5" fill="#466f53" opacity=".22"/><circle r="${7+i%6}" fill="${i%2?'#80a56b':'#648e65'}" stroke="#537d5e" opacity=".9"/></g>`;}).join('');
 return svg(`<defs><pattern id="fa-hatch" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M2 9l2-4m6 2 1-3" stroke="#a3a879" stroke-width="1"/></pattern></defs>
 <rect width="640" height="330" fill="#dce8bd"/><rect width="640" height="330" fill="url(#fa-hatch)"/>
 <path d="M334 170q71-38 118 26t154 17v117H366Z" fill="#edddb0" opacity=".82"/>
 <path d="M15 194q78-51 176-49t130 44q-16 51-83 48t-117-13q-72 11-106-30Z" fill="#88b3a5" stroke="#6c9888" stroke-width="3"/><path d="M33 196q49-31 86-24m100 33q32 1 61-20" fill="none" stroke="#bce2cc" stroke-width="4" stroke-linecap="round"/>
 ${circles}
 <path d="${creek}" fill="none" stroke="#92b9aa" stroke-width="29" stroke-linecap="round"/><path d="${creek}" fill="none" stroke="#66a6b0" stroke-width="17" stroke-linecap="round"/><path d="${creek}" fill="none" stroke="#aed5d1" stroke-width="4" stroke-linecap="round"/>
 ${mode==='road'?`<path d="${tracks[selected]}" fill="none" stroke="#faf5df" stroke-width="14" stroke-linecap="round"/><path d="${tracks[selected]}" fill="none" stroke="#805d43" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 8"/>${storm?`<g stroke="#376c86" stroke-width="3.2" fill="none">${(selected===1?[[401,239,390,211],[481,248,467,223]]:selected===0?[[215,122,217,97],[458,132,470,107]]:[[303,129,315,168],[490,150,488,181]]).map(([x,y,a,b])=>`<path d="M${x} ${y}L${a} ${b}l-9 5m9-5 5 9"/>`).join('')}</g>`:''}`:`<path d="M124 41Q182 109 294 155T406 202" fill="none" stroke="#647b58" stroke-width="3" stroke-dasharray="7 7"/>${markers.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="24" fill="${tint[i]}" fill-opacity="${selected&(1<<i)?1:.68}" stroke="${selected&(1<<i)?'#356747':'#676c52'}" stroke-width="${selected&(1<<i)?4:2}"/><text y="7" text-anchor="middle" fill="#385548" font-size="21" font-weight="830">${i+1}</text></g>`).join('')}`}
 <path d="M518 290h81m-81-4v8m81-8v8" fill="none" stroke="#596b57" stroke-width="2"/><text x="559" y="313" text-anchor="middle" fill="#415f50" font-size="13">условная карта</text>`);
}


function phenology(records){
 const places={'22 апреля':2,'4 мая':14,'16 мая':26,'23 мая':33,'27 мая':37,'30 мая':40};
 const color=['#6c935e','#ae7286','#4c8ca0'];
 const xx=n=>111+n*11.7;
 const steps=[[0,'20 апреля'],[10,'30 апреля'],[20,'10 мая'],[30,'20 мая'],[40,'30 мая']];
 return svg(`<rect width="640" height="330" fill="#eef2df"/><path d="M92 57v207h502" fill="none" stroke="#688775" stroke-width="2"/>
 ${steps.map(([n,t])=>`<path d="M${xx(n)} 58v206" stroke="#bbcab1" stroke-dasharray="4 5"/><text x="${xx(n)}" y="289" text-anchor="middle" fill="#436150" font-size="15">${t}</text>`).join('')}
 <g font-size="16" font-weight="760" fill="#3c634f"><text x="109" y="83">Обычная весна</text><text x="109" y="186">Холодная весна</text></g>
 <path d="M104 116H592m-488 106h488" fill="none" stroke="#8ba78c" stroke-width="2"/>
 ${records.flatMap((rows,i)=>rows.map((n,j)=>`<g transform="translate(${xx(places[n])} ${i?222:116})"><circle r="13" fill="${color[j]}" stroke="#f9f8e9" stroke-width="2.5"/><text y="4.5" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${j+1}</text></g>`)).join('')}
 <text x="319" y="316" text-anchor="middle" fill="#436452" font-size="15">1 · Почки　 2 · Черёмуха　 3 · Стрижи</text>`);
}
function crop(i,active,flowers){
 const pea='<path d="M51 92q-2-29 9-83m-7 58q-20-20-27-12m28-1q11-20 27-16m-24 0q-17-12-25-10m26-1q9-9 10-18" fill="none" stroke="#477f5c" stroke-width="3"/><g fill="#83ac63"><ellipse cx="30" cy="50" rx="13" ry="7"/><ellipse cx="32" cy="30" rx="10" ry="6"/><ellipse cx="73" cy="39" rx="11" ry="6"/><ellipse cx="64" cy="20" rx="10" ry="7"/></g><path d="M54 68q-7-17-16-10-3 15 13 17Z" fill="#9ab454" stroke="#5d8852"/>';
 const cabbage='<path d="M15 74q0-26 15-30-4-21 20-23 12-10 26 6 22 1 16 21 12 7 11 22-7 26-40 27-39 3-48-23Z" fill="#9bbd77" stroke="#638c69" stroke-width="2.5"/><path d="M33 53q-6 28 20 34m-10-57q-3 23 14 49m26-41q-18 17-11 38m20-15q-6 18-21 23m-28-31q12-14 22-10 14 12 3 28" fill="none" stroke="#528464" stroke-width="2.5"/>';
 const oat='<path d="M42 96q17-65 17-84m2 84q26-49 25-74M59 34l-13-15m13 24q16-10 22-24M57 53l-18-18m47 5 13-13" fill="none" stroke="#8b8b49" stroke-width="2.4"/><g fill="#d9b866" stroke="#9e8d50" stroke-width="1.25"><ellipse cx="60" cy="13" rx="3" ry="9"/><ellipse cx="46" cy="23" rx="4" ry="7" transform="rotate(-25 46 23)"/><ellipse cx="41" cy="38" rx="4" ry="7" transform="rotate(-26 41 38)"/><ellipse cx="79" cy="25" rx="4" ry="7" transform="rotate(22 79 25)"/><ellipse cx="87" cy="23" rx="3" ry="9"/><ellipse cx="98" cy="29" rx="4" ry="7" transform="rotate(35 98 29)"/></g>';
 return `<svg class="field-crop-figure" viewBox="0 0 120 104" aria-hidden="true"><rect width="120" height="104" fill="${active?'#e1edcc':'#f3edda'}"/><path d="M0 91q55-12 120 1v12H0Z" fill="#ac9266"/>${[pea,cabbage,oat][i]}${flowers?'<path d="M104 95V71m-8 22V78" stroke="#658359" fill="none" stroke-width="2"/><circle cx="104" cy="71" r="5" fill="#c68e9e"/><circle cx="96" cy="77" r="4" fill="#f3c877"/>':''}</svg>`;
}


function relationship(type){
 const cow=type===1;
 return svg(`<defs><linearGradient id="fa-host"><stop stop-color="#f8eecc"/><stop offset="1" stop-color="#c1d9af"/></linearGradient><marker id="fa-host-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5 0 9Z" fill="#739270"/></marker></defs>
 <rect width="640" height="330" fill="url(#fa-host)"/><path d="M0 235q156-28 305 1t335-2v96H0Z" fill="#a2bc83"/><path d="M0 265q148-22 273 9t367-1v57H0Z" fill="#b9c693" opacity=".8"/>
 <g transform="translate(57 37)"><path d="M32 154q4-39 49-46 60-10 113 6l24-47 20-23q10 3 12 16l25 16q5 14-13 22h-18q-13 56-23 74l-9 68-15 1 4-68-114 6-14 56-16 1 12-73q-20-10-25-27l-18 25-7-8Z" fill="${cow?'#f2e7c7':'#bd8654'}" stroke="#755740" stroke-width="3"/><path d="M212 87q-5 41-22 57l11-29m-124 49q44 12 88 0m-87-44q8-11 24-11" fill="none" stroke="#fff3d4" opacity=".75" stroke-width="2.6"/><circle cx="251" cy="74" r="3" fill="#374c3f"/>${cow?'<path d="M47 132q17-22 36-26 13 14 15 34-13 19-28 19-14-1-23-27m65-21q17-10 61 2-1 35-20 42-19 0-34-17zm105-38q6-19 18-21 6 15 3 33l-16 11Z" fill="#58554a" opacity=".78"/><path d="M236 54q-13-11-7-24m15 27q15-9 15-24" fill="none" stroke="#8c7455" stroke-width="3"/>':'<path d="M236 52q-10-13-4-31m-2 17-11-8m10-5 0-14m16 44q13-19 11-35m-3 15 11-6m-9-5 4-11" fill="none" stroke="#725744" stroke-width="3" stroke-linecap="round"/>'}</g>
 <path d="M${cow?178:283} ${cow?178:143}Q363 121 434 121" fill="none" stroke="#f8f2cd" stroke-width="7"/><path d="M${cow?178:283} ${cow?178:143}Q363 121 434 121" fill="none" stroke="#739270" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#fa-host-arrow)"/>
 <circle cx="497" cy="125" r="76" fill="#eef1d9" stroke="#759678" stroke-width="3"/><circle cx="497" cy="125" r="66" fill="${cow?'#e7d4be':'#e9c9ae'}" stroke="#f7eee2" stroke-width="2"/>
 ${cow?'<path d="M453 117q8-41 37-31 34-12 44 14 17 10 8 24-9 28-45 38-41-10-44-45Z" fill="#d2ab81" stroke="#9e7e5d" stroke-width="2"/><path d="M473 114q18-17 37-11 26 18 2 38-19 14-30 3m-7-17q18-12 23 5" fill="none" stroke="#b48571" stroke-width="5"/>':'<path d="M447 131q38-19 102 2m-100 10q41-17 102 4" fill="none" stroke="#c2957a" stroke-width="8"/><g transform="translate(494 113)"><ellipse rx="15" ry="19" fill="#8f6650" stroke="#5b4e43" stroke-width="2"/><circle cy="-11" r="8" fill="#5b5040"/><path d="M-11-9-25-17m12 15-19-4m17 11-14 5m18 2-9 10m31-31 14-8m-12 15 19-4m-17 11 14 5m-18 2 9 10" stroke="#5b4e43" stroke-width="2" fill="none" stroke-linecap="round"/></g>'}
 <g fill="#3c634f" font-size="16" font-weight="750"><text x="169" y="302" text-anchor="middle">${cow?'Корова':'Олень'}</text><text x="497" y="222" text-anchor="middle">${cow?'Пищеварительная система':'Кожа хозяина'}</text></g>`);
}


function compareForm(kind,section){
 const cell=!kind;
 const transform=cell?'translate(320 164) rotate(-12)':'translate(320 164)';
 return svg(`<defs><radialGradient id="fa-micro-back" cx=".5" cy=".46"><stop stop-color="#f8f8e4"/><stop offset="1" stop-color="#d2e8de"/></radialGradient><radialGradient id="fa-cell-fill"><stop stop-color="#e4cedd"/><stop offset=".72" stop-color="#b99bb6"/><stop offset="1" stop-color="#8f789a"/></radialGradient><radialGradient id="fa-dot-fill"><stop stop-color="#e2ece6"/><stop offset="1" stop-color="#8fb5a7"/></radialGradient></defs>
 <rect width="640" height="330" fill="url(#fa-micro-back)"/><circle cx="320" cy="164" r="141" fill="#ecf1e0" fill-opacity=".51" stroke="#bfd3c4" stroke-width="2"/><circle cx="320" cy="164" r="127" fill="none" stroke="#a9c5b4" stroke-dasharray="3 7"/>
 <g transform="${transform}">${cell?
 `<rect x="-116" y="-55" width="232" height="110" rx="54" fill="url(#fa-cell-fill)" stroke="#766383" stroke-width="3"/><rect x="-107" y="-46" width="214" height="92" rx="46" fill="none" stroke="#f6e1ea" stroke-opacity=".71" stroke-width="3.5"/>${section?`<g>${grain('m',58,[-65,-28,128,56],['#fff2e4','#865778','#c68fa5'])}</g><path d="M-46 9q20-35 42-10t43-11m-85 29q26-30 47-5t41-9" fill="none" stroke="#845471" stroke-width="3.6" stroke-linecap="round"/>`:''}`
 :`<circle r="49" fill="url(#fa-dot-fill)" stroke="#6b9586" stroke-width="3"/><path d="M-44-13-24-36 11-43 35-26 46 4 28 34-4 44-33 28Z" fill="none" stroke="#e7f2dc" stroke-width="3"/>${section?'<path d="M-20 1q8-11 20-5t19-2m-39 16q11-10 20-2t19-2" fill="none" stroke="#5b857a" stroke-width="3.7" stroke-linecap="round"/>':''}`}</g>
 <rect x="17" y="16" width="148" height="29" rx="8" fill="#2f6255"/><text x="29" y="36" fill="#f3f5e5" font-size="16" font-weight="730">${section?'Учебный разрез':'Учебный силуэт'}</text>
 <text x="320" y="315" text-anchor="middle" fill="#3c6357" font-size="15">Условная модель · не микрофотография</text>`);
}

window.BiologyFieldAtlas={pond,light,litter,columns,strata,network,terrain,landscape,phenology,crop,relationship,compareForm};
})();

(function(G){
'use strict';
const sites={
 kuban:{name:'Кубанская низменность',coord:[39.14,45.18],days:155,water:4,irrigation:4,soil:'Ровный участок с оросительным каналом.',detail:'Самый длинный тёплый сезон в модели. Есть действующая оросительная система.'},
 voron:{name:'Центральное Черноземье',coord:[39.2,51.67],days:124,water:3,irrigation:2,soil:'Плодородная почва; есть резерв воды для полива.',detail:'Плодородная пашня и достаточно тепла для полевых культур. В сухой год нужен запас воды.'},
 volog:{name:'Вологодская область',coord:[39.9,59.22],days:100,water:5,irrigation:0,soil:'Влажный участок лесной полосы, орошения нет.',detail:'Влаги достаточно, но тёплый сезон короче. Подходит для сравнительно холодостойких культур.'}
};
const crops={
 sun:{name:'Подсолнечник',product:'Масличные семена',days:115,water:2,icon:'🌻'},
 flax:{name:'Лён-долгунец',product:'Волокно',days:85,water:3,icon:'🌿'},
 rice:{name:'Рис',product:'Рисовое зерно',days:140,water:6,icon:'🌾'}
};
const missions=[
 {id:'oil',name:'Для маслозавода',crop:'sun',budget:2,brief:'Поставь масличные семена. Найди участок с достаточно длинным тёплым сезоном и реши, нужен ли полив.'},
 {id:'fabric',name:'Для ткацкой фабрики',crop:'flax',budget:0,brief:'Выбери культуру на волокно. Бюджета на полив нет: должна хватить естественная влага.'},
 {id:'rice',name:'Для крупяного цеха',crop:'rice',budget:2,brief:'Выбери участок для риса. Здесь решают и длина тёплого сезона, и возможность обеспечить посев водой.'}
];
function evaluate({site,crop,mission,dry,watered}){
 const s=sites[site],c=crops[crop],m=missions.find(x=>x.id===mission);
 if(!s||!c||!m)return null;
 const available=s.irrigation>0,water=Math.max(0,s.water-(dry?2:0))+(watered&&available?s.irrigation:0),cost=watered?2:0;
 const ok=Object.freeze({product:crop===m.crop,heat:s.days>=c.days,water:water>=c.water,cost:cost<=m.budget,access:!watered||available});
 return {water,cost,ok,success:Object.values(ok).every(Boolean)};
}
G.geoAgroModel={sites,crops,missions,evaluate};
const el=(tag,c,t)=>{const a=document.createElement(tag);if(c)a.className=c;if(t!==undefined)a.textContent=t;return a;};
const btn=(label,c,fn)=>{const b=el('button',c,label);b.type='button';b.onclick=fn;return b;};
function fieldSVG(crop,success){
 const SVG='http://www.w3.org/2000/svg', make=(type,props)=>{const n=document.createElementNS(SVG,type);for(const [k,v] of Object.entries(props))n.setAttribute(k,v);return n;};
 const svg=make('svg',{viewBox:'0 0 280 86','aria-hidden':'true'});
 svg.append(make('rect',{width:280,height:86,rx:10,fill:success?'#e7ebd8':'#f1e7d2'}));
 svg.append(make('circle',{cx:235,cy:23,r:10,fill:'#e5b960'}));
 svg.append(make('path',{d:'M0 54Q40 35 89 51T171 47T280 52V86H0Z',fill:success?'#b8c68b':'#c0ab81'}));
 svg.append(make('path',{d:'M0 70Q80 48 170 62T280 69V86H0Z',fill:success?'#91a36b':'#b89866'}));
 for(let row=0;row<2;row++)for(let i=0;i<8;i++){
  const x=24+i*32+(row?8:0),y=72+row*8,h=success?20+(i%3)*3:6+(i%2)*2,p=success?'#4c724b':'#837956';
  svg.append(make('path',{d:`M${x} ${y}v${-h}m0 ${Math.round(h*.6)}q8 -8 12 -5q-5 5 -12 5m0 4q-9 -9 -12 -6q2 6 12 6`,stroke:p,fill:'none','stroke-width':1.7,'stroke-linecap':'round'}));
  if(success)svg.append(make('circle',{cx:x,cy:y-h,r:crop==='sun'?4:2.6,fill:crop==='flax'?'#7774a1':'#d7a747',stroke:crop==='sun'?'#95653e':'none'}));
 }
 return svg;
}
G.geoAgroPractice=function(root,lesson,{onComplete,openPrevious}={}){
 let draft={site:null,crop:null,mission:'oil',dry:false,watered:false},map;
 const shell=el('div','agro-lab'), mast=el('section','agro-mast'), left=el('div','agro-intro');
 left.append(el('div','agro-kicker','Урок 22 · Растениеводство'),el('h2','','Что вырастет на этом поле?'));
 const brief=el('p','agro-brief'), chooser=el('label','agro-choose','Заказ'), which=el('select');
 for(let s of missions){const o=el('option','',s.name);o.value=s.id;which.append(o);}
 chooser.append(which);mast.append(left,chooser,brief);
 const layout=el('div','agro-grid'), mapArea=el('section','agro-map-card'), mapHere=el('div','agro-map'), zoneBar=el('div','agro-sites');
 zoneBar.setAttribute('role','group');zoneBar.setAttribute('aria-label','Площадки');
 const props=el('div','agro-props');props.setAttribute('aria-live','polite');
 const right=el('section','agro-work'), chooseCrop=el('div','agro-crops');chooseCrop.setAttribute('role','group');chooseCrop.setAttribute('aria-label','Культура');
 const dryCheck=el('input');dryCheck.type='checkbox';
 const addWater=el('input');addWater.type='checkbox';
 const dryRow=el('label','agro-option','Засушливый сезон');dryRow.prepend(dryCheck);
 const irrigate=el('label','agro-option','Полив · 2 балла');irrigate.prepend(addWater);
 const compare=el('p','agro-needs');compare.setAttribute('aria-live','polite');
 const go=btn('Проверить урожай','agro-primary',verify), feedback=el('div','agro-result');feedback.setAttribute('role','status');feedback.hidden=true;
 const slot=el('div','agro-alternative');
 if(openPrevious)slot.append(btn('Открыть задачу о молочном хозяйстве','agro-secondary',openPrevious));
 const siteBtns=Object.entries(sites).map(([id,s])=>[id,btn(s.name,'agro-site',()=>patch({site:id,watered:false}))]);zoneBar.append(...siteBtns.map(p=>p[1]));
 const cropBtns=Object.entries(crops).map(([id,c])=>{
  const b=btn('','agro-crop',()=>patch({crop:id}));const icon=el('span','agro-crop-icon',c.icon);icon.setAttribute('aria-hidden','true');b.append(icon,el('b','',c.name));return [id,b];
 });
 chooseCrop.append(...cropBtns.map(p=>p[1]));
 mapArea.append(el('h3','','1. Найди участок'),zoneBar,mapHere,props);
 right.append(el('h3','','2. Выбери культуру'),chooseCrop,compare,el('h3','agro-adjust','3. Настрой сезон'),dryRow,irrigate,go,feedback);
 const note=el('p','agro-note','Это учебная модель. Дни тепла, запас воды и затраты заданы для сравнения решений, а не для прогноза по реальным полям.');
 layout.append(mapArea,right);shell.append(mast,layout,note,slot);root.replaceChildren(shell);
 const overlay=()=>[{title:'Учебные участки',note:'Участки условные. Метки привязаны к реальным регионам.',points:Object.entries(sites).map(([id,s])=>[s.name,...s.coord,s.detail,{id,color:draft.site===id?'#2c7a4c':'#b57443',radius:draft.site===id?10:7}])}];
 if(typeof G.geoAtlasV2==='function')map=G.geoAtlasV2(mapHere,lesson,overlay(),{compact:true,onPoint({id}){if(sites[id])patch({site:id,watered:false});}});
 else mapHere.textContent='Карта не загрузилась; выбери участок кнопкой.';
 function patch(q){draft={...draft,...q};redraw();}
 function badge(k,v){const a=el('div','agro-stat');a.append(el('span','',k),el('b','',v));return a;}
 function redraw(){
  const m=missions.find(x=>x.id===draft.mission),s=sites[draft.site],c=crops[draft.crop];
  brief.textContent=m.brief+' Бюджет: '+m.budget+' б.';
  props.replaceChildren();
  if(s)props.append(badge('Тёплый сезон',s.days+' дней'),badge('Доступная влага',Math.max(0,s.water-(draft.dry?2:0))+' б.'),badge('Полив',s.irrigation?'+'+s.irrigation+' б. влаги':'Нет'),el('p','',s.soil));
  else props.append(el('p','','Выбери метку на карте или название участка.'));
  compare.textContent=c?c.product+': от '+c.days+' тёплых дней и '+c.water+' б. влаги.':'Подсказки о тепле и влаге появятся после выбора культуры.';
  for(const [id,b] of siteBtns)b.setAttribute('aria-pressed',String(id===draft.site));
  for(const [id,b] of cropBtns)b.setAttribute('aria-pressed',String(id===draft.crop));
  addWater.disabled=!s?.irrigation;addWater.checked=draft.watered;dryCheck.checked=draft.dry;
  go.disabled=!s||!c;feedback.hidden=true;
  map?.updateLayers(overlay());
 }
 function verify(){
  const r=evaluate(draft);if(!r)return;
  const c=crops[draft.crop],s=sites[draft.site];
  feedback.classList.toggle('success',r.success);
  const x=el('ul','');
  for(const [ok,fail,pass] of [
   [r.ok.product,'Выбранная культура не даёт нужный товар.','Культура подходит под заказ.'],
   [r.ok.heat,'Тепла не хватило: '+s.days+' дней вместо '+c.days+'.','Тёплого сезона хватает.'],
   [r.ok.water,'Влаги не хватило: '+r.water+' б. из нужных '+c.water+'.','Влаги хватает: '+r.water+' б.'],
   [r.ok.cost,'Полив выходит за рамки бюджета.','Бюджет соблюдён.'],
   [r.ok.access,'На участке нет возможности поливать.','']
  ])if(!ok||pass)x.append(el('li',ok?'ok':'fail',ok?pass:fail));
  feedback.replaceChildren(fieldSVG(draft.crop,r.success),el('h3','',r.success?'Урожай подходит под заказ':'План не сработал'),x);feedback.hidden=false;
  if(r.success)onComplete?.();
 }
 which.onchange=()=>patch({mission:which.value,site:null,crop:null,dry:false,watered:false});
 dryCheck.onchange=()=>patch({dry:dryCheck.checked});addWater.onchange=()=>patch({watered:addWater.checked});
 redraw();return ()=>map?.();
};
})(globalThis);

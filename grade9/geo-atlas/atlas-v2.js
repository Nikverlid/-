/* Shared atlas canvas + accessible explorer. Supply lesson overlays in lon/lat. */
(function(){
'use strict';
const src=new URL('.',document.currentScript?.src||location.href);
const uri=f=>new URL(f,src).href;
let pending, prepared;
function getScript(f){
 return new Promise((ok,no)=>{
  const s=document.createElement('script');s.src=uri(f);
  s.onload=()=>ok();s.onerror=()=>no(Error('Не удалось загрузить данные карты'));
  document.head.append(s);
 });
}
function load(){
 if(window.geoAtlasFlatData) return Promise.resolve(window.geoAtlasFlatData);
 if(!pending) pending=(async()=>{
  if(!window.geoAtlasFlatManifest)await getScript('atlas-flat-data.js');
  const m=window.geoAtlasFlatManifest;if(!m?.chunks)throw Error('Атлас не загрузился');
  const cache=window.geoAtlasFlatChunks||(window.geoAtlasFlatChunks={});
  await Promise.all(m.chunks.map(f=>cache[f]?null:getScript(f)));
  const d={land:m.land,coast:m.coast||m.land,grid:m.grid,cities:[],regions:[],rivers:[],lakes:[]};
  for(const f of m.chunks){
   const key=f.split('-')[2];
   if(!Array.isArray(cache[f]))throw Error('Неполные данные карты');
   d[key].push(...cache[f]);delete cache[f];
  }
  window.geoAtlasFlatData=d;
  return d;
 })().catch(e=>{pending=null;throw e;});
 return pending;
}
// Greenwich-centred plate carrée. The atlas never rotates or wraps on screen.
const WORLD=[0,0,1440,720], WORLD_FRAME=[-18,-30,1458,750];
const project=(lon,lat)=>[(lon+180)*4,(90-lat)*4];
function splitLine(points){
 if(points.length<2)return [points];
 const parts=[[points[0]]];
 for(let i=1;i<points.length;i++){
  const [a,y]=points[i-1],[b,z]=points[i], d=b-a;
  if(Math.abs(d)>180){
   const edge=d>0?-180:180, wrapped=b+(d>0?-360:360);
   const v=y+(z-y)*(edge-a)/(wrapped-a||1);
   parts.at(-1).push([edge,v]);parts.push([[-edge,v],points[i]]);
  }else parts.at(-1).push(points[i]);
 }
 return parts;
}
const EL=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text)a.textContent=text;return a;};
const norm=s=>String(s||'').trim().normalize('NFKC').toLowerCase().replace(/ё/g,'е');
const ink='#29463b',paper='#f7f2db',extra=['#264f3f','#30746a','#96614b','#2d6977'];
const colors=['#dce4c5','#e7e5ca','#e5ddbd','#dbe7ca','#ece7ce','#d7e3c4'];
const elevationColors=[
 ['ниже 0','#6eb799'],['0–200','#a8cc8d'],['200–500','#d5d589'],['500–1000','#ead496'],
 ['1000–2000','#e5b480'],['2000–3000','#cb8e72'],['3000–5000','#ae6e64'],['5000+','#eadbd2']
];
const elevationBounds=WORLD;

const thematic=['#1b7a82','#b45b3a','#7453a0','#3d8061','#9d762e'];
const clip=(n,a,b)=>Math.max(a,Math.min(b,n));
let relief;
function getRelief(onload){
 if(!relief){relief=new Image();relief.src=uri('hypsometric-flat.webp');}
 if(!relief.complete)relief.addEventListener('load',onload,{once:true});
 return relief;
}
window.geoAtlasV2=function(root,lesson,layers,opts={}){
 if(!root)throw TypeError('Atlas root is required');
 if(root._atlasV2)root._atlasV2();
 layers=Array.isArray(layers)?layers.filter(l=>l&&l.title):[];
 function normalizeLayers(list){
  const pair=p=>Array.isArray(p)&&Number.isFinite(Number(p[0]))&&Number.isFinite(Number(p[1]));
  return list.map(l=>({...l,
   points:(l.points||[]).filter(p=>Array.isArray(p)&&pair(p.slice(1,3))).map(p=>[p[0],...project(Number(p[1]),Number(p[2])),p[3]||'',p[4]||null]),
   lines:(l.lines||[]).filter(a=>Array.isArray(a.points)).flatMap(a=>{
    const pieces=splitLine(a.points.filter(pair).map(p=>p.slice(0,2).map(Number)));
    return pieces.map(x=>({...a,closed:a.closed&&pieces.length===1,points:x.map(p=>project(...p))}));
   })
  }));
 }
 let overlays=normalizeLayers(layers);
 const quiz=typeof opts.onMapPick==='function';
 let quizFrame=opts.quizFrame, framing=opts.worldAtStart?'world':'theme';
 const controller=new AbortController(), {signal}=controller;
 const on=(e,k,f,c)=>e.addEventListener(k,f,{...c,signal});
 const host=EL('section',opts.compact?'av2 av2-compact':opts.editorial?'av2 av2-editorial':'av2'), header=EL('div','av2-head'), titleBlock=EL('div');
 const kicker=EL('div','av2-kicker','ШКОЛЬНЫЙ АТЛАС / ГЕОГРАФИЯ');
 titleBlock.append(kicker,EL('h2','',letterTitle(lesson)));header.append(titleBlock);
 const pair=EL('div','av2-pair'), view=EL('div','av2-map'), canvas=EL('canvas','av2-canvas'), zoomBox=EL('div','av2-zoom');
 canvas.tabIndex=0;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',quiz?'Карта без подписей. Стрелки двигают карту, Enter ставит метку по центру.':'Плоская карта мира, север сверху. Стрелки перемещают карту, плюс и минус меняют масштаб. Города можно найти через поиск.');
 view.append(canvas);
 if(quiz){host.classList.add('av2-quiz');const reticle=EL('span','av2-reticle','+');reticle.setAttribute('aria-hidden','true');view.append(reticle);}

 const helper=EL('div','av2-compass','С ▲');helper.setAttribute('aria-hidden','true');view.append(helper);
 const search=EL('div','av2-search'), wrap=EL('div','av2-field'), input=EL('input');
 input.type='search';input.placeholder='Найти город или посёлок';input.autocomplete='off';input.setAttribute('aria-label','Найти город или посёлок');
 const kbd=EL('kbd','','Ctrl K'), results=EL('div','av2-results');results.hidden=true;results.setAttribute('role','listbox'); input.setAttribute('autocomplete','off');
 wrap.append(EL('span','av2-magnify','⌕'),input,kbd);search.append(wrap,results);view.append(search);
 const info=EL('div','av2-selection');info.hidden=true;info.setAttribute('aria-live','polite');view.append(info);
 const leg=EL('div','av2-legend'), meter=EL('span','av2-scale'), legendaNote=EL('span','av2-lnote');
 leg.append(meter,legendaNote);view.append(leg);
 const mini=EL('canvas','av2-mini');mini.width=300;mini.height=150;mini.setAttribute('aria-label','Обзор мира');
 mini.tabIndex=0;view.append(mini);
 const status=EL('div','av2-status','Загрузка картографической основы…');status.setAttribute('role','status');view.append(status);
 const aside=EL('details','av2-aside');aside.open=true;aside.append(EL('summary','',opts.editorial?'Настройки карты':'Слои атласа'));
 const side=EL('div','av2-side');side.append(EL('p','av2-desc','Основа сохраняется при переключении темы. Увеличь карту, чтобы увидеть больше населённых пунктов.'));
 const heightScale=EL('div','av2-heights');heightScale.setAttribute('role','group');heightScale.setAttribute('aria-label','Высоты суши, м');
 heightScale.append(EL('b','','Высоты суши, м'));
 const heightBands=EL('div','av2-height-bands');
 for(const [text,color] of elevationColors){const band=EL('span','');const sw=EL('i','');sw.style.background=color;sw.setAttribute('aria-hidden','true');band.append(sw,EL('span','',text));heightBands.append(band);}
 heightScale.append(heightBands);
 const flagDefs=[['regions','Субъекты и названия'],['cities','Города и посёлки'],['water','Реки, озёра и водохранилища'],['relief','Цвет высот и рельеф']];
 const flags={regions:true,cities:!quiz&&!opts.guided,water:true,relief:true};
 for(const [k,t] of flagDefs){
  const row=EL('label','av2-row'), cb=EL('input');cb.type='checkbox';cb.checked=flags[k];cb.setAttribute('role','switch');
  row.append(EL('span','',t),cb);side.append(row);on(cb,'change',()=>{flags[k]=cb.checked;if(k==='relief')heightScale.hidden=!flags.relief;request();});
 }
 if(!opts.editorial)side.append(EL('div','av2-theme','ТЕМАТИЧЕСКИЙ СЛОЙ'));
 const bar=EL('div','av2-layer-bar'), badge=EL('div','av2-layer-label','Тематический слой');
 const controls=[], radioID='geoatlas'+Math.random().toString(36).slice(2);
 let active=opts.initialLayer===null||opts.initialLayer===-1?-1:clip(opts.initialLayer??0,-1,overlays.length-1);
 let selected=null,data=null,geometry=null,projection=null,w=1,h=1,current=null,raf=0,dead=false,firstResize=true,markerScreen=[],hits=[],resultList=[],resultIndex=0;
 function choose(i){active=i;if(selected?.type==='lesson')select(null);if(opts.fitActive&&framing==='theme')current=initial();setNote();request();opts.onOverlayIndexChange?.(i);}
 const themes=EL('div','av2-themes');themes.setAttribute('role','radiogroup');themes.setAttribute('aria-label','Тематический слой');
 const framingButtons=EL('div','av2-framing');
 const worldButton=makeButton('Весь мир','',()=>frame('world'));
 const themeButton=makeButton('К теме','',()=>frame('theme'),'К теме: приблизить объекты слоя');
 framingButtons.setAttribute('role','group');framingButtons.setAttribute('aria-label','Вид карты');
 framingButtons.append(worldButton,themeButton);
 if(opts.editorial){const top=EL('div','av2-layer-top');top.append(badge);if(!quiz)top.append(framingButtons);bar.append(top,themes);}
 else{side.append(themes);if(!quiz&&!opts.guided)side.append(framingButtons);}
 function frame(mode){
  framing=mode;current=initial();select(null);request();
 }
 function drawFraming(){
  host.classList.toggle('av2-flat-world',framing==='world'&&!quiz);
  worldButton.setAttribute('aria-pressed',String(framing==='world'));themeButton.setAttribute('aria-pressed',String(framing==='theme'));
 }
 function renderThemes(){
  controls.length=0;themes.replaceChildren();
  ['Только основа',...overlays.map(l=>l.title)].forEach((t,index)=>{
   const row=EL('label','av2-option');const radio=EL('input');radio.type='radio';radio.name=radioID;radio.checked=index-1===active;controls.push(radio);
   row.append(radio,EL('span','',t));themes.append(row);on(radio,'change',()=>{if(radio.checked)choose(index-1);});
  });
 }
 renderThemes();
 const layerNote=EL('p','av2-layernote');side.append(layerNote);aside.append(side);
 if(opts.onClose){const x=makeButton('Закрыть карту','av2-close',opts.onClose);header.append(x);}
 const footer=EL('div','av2-footer');footer.append(document.createTextNode('Картографическая основа: '));
 for(const [label,url] of [['Natural Earth','https://www.naturalearthdata.com/'],['Высоты: GEBCO 2025','https://doi.org/10.5285/37c52e96-24ea-67ce-e063-7086abc05f29'], ...(opts.geonames===false?[]:[['GeoNames','https://www.geonames.org/']])]){
  if(footer.childElementCount)footer.append(document.createTextNode(' · '));
  const a=EL('a','',label);a.href=url;a.target='_blank';a.rel='noopener';footer.append(a);
 }
 footer.append(document.createTextNode(' · Учебная карта, не для навигации.'));
 if(opts.editorial){aside.open=matchMedia('(min-width: 1000px)').matches;bar.append(layerNote);pair.append(view,aside);host.append(bar,pair,heightScale,footer);}else{pair.append(view,aside);host.append(header,pair,heightScale,footer);}root.replaceChildren(host);
 function letterTitle(l){return l?.title||'Карта мира';}
 function makeButton(text,cls,fn,label){const b=EL('button',cls,text);b.type='button';if(label)b.setAttribute('aria-label',label);on(b,'click',fn);return b;}
 function setNote(){
  const l=overlays[active];layerNote.textContent=l?.note||(l?.lines.length?'Связи показаны схематично. Они не обозначают точные трассы.':l?'Нажми на метку, чтобы прочитать описание.':'Тематические объекты скрыты.');
  legendaNote.textContent=l?'● '+l.title:'Картографическая основа';
  legendaNote.style.color=l?thematic[active%thematic.length]:'';if(opts.editorial)badge.textContent='Тематический слой';
 }
 setNote();
 zoomBox.append(makeButton('+','',()=>zoom(1.35),'Приблизить'),makeButton('−','',()=>zoom(1/1.35),'Отдалить'),makeButton('↶','',()=>frame(opts.worldAtStart?'world':'theme'),'Сбросить вид'));view.append(zoomBox);
 const ctx=canvas.getContext('2d',{alpha:false}),mc=mini.getContext('2d');
 function searchDraw(){
  const q=norm(input.value), existing=data?.cities||[];
  resultList=q?[...existing.filter(c=>norm(c[0]).startsWith(q)||norm(c[1]).startsWith(q)).slice(0,8),...existing.filter(c=>!norm(c[0]).startsWith(q)&&!norm(c[1]).startsWith(q)&&(norm(c[0]).includes(q)||norm(c[1]).includes(q))).slice(0,3)].slice(0,8):[];
  resultIndex=0;results.replaceChildren();results.hidden=!q;
  if(!q)return;
  if(!resultList.length){results.append(EL('div','av2-empty','Ничего не найдено'));return;}
  resultList.forEach((c,i)=>{
    const b=makeButton(c[0],'av2-result',()=>chooseCity(c));b.setAttribute('role','option');b.setAttribute('aria-selected',String(i===0));on(b,'pointerdown',e=>e.preventDefault());results.append(b);
  });
 }
 function chooseCity(c){
  input.value=c[0];results.hidden=true;current={x:c[2],y:c[3],s:Math.max(current?.s||1,Math.min(w,h)/49)};
  select({name:c[0],x:c[2],y:c[3],type:'city'});request();
 }
 function select(v){
  selected=v;info.hidden=!v;info.replaceChildren();
  if(v){const line=EL('div','av2-selection-head');line.append(EL('strong','',v.name),makeButton('×','av2-dismiss',()=>{select(null);request()},'Скрыть объект'));info.append(line);if(v.detail)info.append(EL('p','',v.detail));}
 }
 on(input,'input',searchDraw);on(input,'focus',()=>{if(input.value)searchDraw()});
 on(input,'blur',()=>setTimeout(()=>{if(!dead&&!search.contains(document.activeElement))results.hidden=true;},130));
 on(input,'keydown',e=>{
  if(e.key==='Escape'){if(!results.hidden){e.stopPropagation();results.hidden=true;}return;}
  if(!resultList.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();resultIndex=(resultIndex+(e.key==='ArrowDown'?1:-1)+resultList.length)%resultList.length;
    Array.from(results.children).forEach((b,i)=>b.setAttribute('aria-selected',String(i===resultIndex)));
  }
  if(e.key==='Enter'){e.preventDefault();chooseCity(resultList[resultIndex]);}
 });
 on(host,'keydown',e=>{if(!quiz&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();input.focus();}else if(e.key==='Escape'&&selected){select(null);request();}});
 function allPoints(){return (opts.fitActive&&overlays[active]?[overlays[active]]:overlays).flatMap(l=>l.points.map(p=>[p[1],p[2]]).concat(l.lines.flatMap(a=>a.points)));}
 function fit(a){
  const [x0,y0,x1,y1]=a;
  return {x:(x0+x1)/2,y:(y0+y1)/2,s:Math.min(32,Math.min(w/(x1-x0),h/(y1-y0)))};
 }
 function initial(){
  if(framing==='world'&&!quiz)return fit(WORLD_FRAME);
  if(quiz&&Array.isArray(quizFrame)&&quizFrame.length===4){
    const [west,south,east,north]=quizFrame;
    const projected=[[west,south],[west,north],[east,south],[east,north],[(west+east)/2,south],[(west+east)/2,north]].map(a=>project(...a));
    const xs=projected.map(a=>a[0]),ys=projected.map(a=>a[1]);
    return fit([Math.min(...xs)-12,Math.min(...ys)-12,Math.max(...xs)+12,Math.max(...ys)+12]);
  }
  const allpoints=allPoints();
  if(opts.center&&Number.isFinite(opts.center[0])&&Number.isFinite(opts.center[1])){const [x,y]=project(...opts.center);return{x,y,s:opts.zoom||2.4};}
  if(opts.fit!==false&&allpoints.length){
    const xs=allpoints.map(p=>p[0]),ys=allpoints.map(p=>p[1]);
    const spanX=Math.max(...xs)-Math.min(...xs),spanY=Math.max(...ys)-Math.min(...ys);
    const xp=clip(spanX*.19,opts.fitActive?9:13,52),yp=clip(spanY*.23,opts.fitActive?9:14,39);
    return fit([Math.min(...xs)-xp,Math.min(...ys)-yp,Math.max(...xs)+xp,Math.max(...ys)+yp]);
  }
  return fit([772,15,1455,225]);
 }
 function resize(){
  const rc=view.getBoundingClientRect();const nw=rc.width,nh=rc.height;if(nw<5||nh<5)return;
  w=nw;h=nh;
  const px=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(w*px);canvas.height=Math.round(h*px);
  if(firstResize||(!quiz&&framing!=='custom')){current=initial();firstResize=false;}request();
 }
 function request(){if(!dead&&!raf)raf=requestAnimationFrame(draw);}
 function sproject(x,y){return[(x-current.x)*current.s+w/2,(y-current.y)*current.s+h/2];}
 function inverse(x,y){return[(x-w/2)/current.s+current.x,(y-h/2)/current.s+current.y];}
 function quizPick(x,y){
  if(!current||!geometry)return;
  const [a,b]=inverse(x,y),lon=a/4-180,lat=90-b/4;
  if(a>=0&&a<=WORLD[2]&&b>=0&&b<=WORLD[3])opts.onMapPick([lon,lat]);
 }
 function zoom(f,x=w/2,y=h/2){
  if(!current)return;const [px,py]=inverse(x,y),min=fit(WORLD_FRAME).s;
  const ns=clip(current.s*f,min,32);
  if(ns<=min&&!quiz){frame('world');return;}
  if(!quiz)framing='custom';current.x=px-(x-w/2)/ns;current.y=py-(y-h/2)/ns;current.s=ns;limit();request();
 }
 function limit(){
  const x=w/(2*current.s),y=h/(2*current.s), X=WORLD[2],Y=WORLD[3];
  current.x=x*2>=X?X/2:clip(current.x,x,X-x);
  current.y=y*2>=Y?Y/2:clip(current.y,y,Y-y);
 }
 const xy=e=>{const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 on(canvas,'wheel',e=>{e.preventDefault();zoom(Math.exp(clip(-e.deltaY,-150,150)*.0023),...xy(e));},{passive:false});
 on(canvas,'dblclick',e=>zoom(1.4,...xy(e)));
 const tracks=new Map();let moved=0;
 on(canvas,'pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;const a=xy(e);if(!tracks.size)moved=0;tracks.set(e.pointerId,a);canvas.setPointerCapture(e.pointerId);});
 on(canvas,'pointermove',e=>{
  if(!tracks.has(e.pointerId)||!current)return;const prev=tracks.get(e.pointerId),pos=xy(e);tracks.set(e.pointerId,pos);
  moved+=Math.hypot(pos[0]-prev[0],pos[1]-prev[1]);if(tracks.size>=2){const q=Array.from(tracks.entries()).find(([i])=>i!==e.pointerId)[1],d0=Math.hypot(q[0]-prev[0],q[1]-prev[1]),d1=Math.hypot(q[0]-pos[0],q[1]-pos[1]);if(d0>2&&d1>2)zoom(d1/d0,(q[0]+pos[0])/2,(q[1]+pos[1])/2);}
  else{if(!quiz&&framing!=='world')framing='custom';current.x-=(pos[0]-prev[0])/current.s;current.y-=(pos[1]-prev[1])/current.s;limit();request();}
 });
 on(canvas,'pointercancel',e=>tracks.delete(e.pointerId));
 on(canvas,'pointerup',e=>{
  if(!tracks.has(e.pointerId))return;tracks.delete(e.pointerId);
  if(moved>7||tracks.size)return;
  if(quiz){quizPick(...xy(e));return;}
  const [x,y]=xy(e), pool=markerScreen.concat(hits);
  const a=pool.map(p=>[p,Math.hypot(x-p.sx,y-p.sy)]).filter(r=>r[1]<r[0].r).sort((a,b)=>a[1]-b[1])[0];
  if(a){if(a[0].type==='lesson'&&opts.onPoint){opts.onPoint({id:a[0].meta?.id??a[0].name,name:a[0].name,detail:a[0].detail});if(opts.showPointInfo===true)select(a[0]);}else select(a[0]);}else select(null);request();
 });
 on(canvas,'keydown',e=>{
   if(!current)return;
   if(quiz&&(e.key==='Enter'||e.key===' ')){e.preventDefault();quizPick(w/2,h/2);return;}
   const move=(e.shiftKey?14:45)/current.s;
   if(e.key==='+'||e.key==='=')zoom(1.2);else if(e.key==='-')zoom(1/1.2);
   else if(e.key==='ArrowUp')current.y-=move;
   else if(e.key==='ArrowDown')current.y+=move;
   else if(e.key==='ArrowLeft')current.x-=move;
   else if(e.key==='ArrowRight')current.x+=move;
   else return;
   e.preventDefault();if(!quiz&&framing!=='world')framing='custom';limit();request();
 });
 on(mini,'click',e=>{if(!current)return;const b=mini.getBoundingClientRect();
  if(framing==='world'){current.s=Math.min(32,fit(WORLD_FRAME).s*3);framing='custom';}
  current.x=(e.clientX-b.left)/b.width*WORLD[2];current.y=(e.clientY-b.top)/b.height*WORLD[3];
  limit();request();
 });
 on(mini,'keydown',e=>{if((e.key==='Enter'||e.key===' ')&&current){e.preventDefault();frame('world');}});
 const ro=new ResizeObserver(resize);ro.observe(view);resize();
 load().then(d=>{
  if(dead)return;data=d;
  if(!prepared){
    const paths=a=>a.map((v,i)=>[...v.slice(0,-1),new Path2D(v.at(-1)),i]);
    prepared={land:new Path2D(d.land),coast:new Path2D(d.coast),grid:new Path2D(d.grid),regions:paths(d.regions),rivers:paths(d.rivers),lakes:paths(d.lakes)};
  }
  geometry=prepared;status.hidden=true;getRelief(request);if(input.value)searchDraw();request();
 }).catch(e=>{if(!dead)status.textContent=e.message;});
 function draw(){
  raf=0;if(!ctx||!current||!geometry||!data||dead)return;
  const dpr=canvas.width/w, scale=current.s, margin=18/scale;
  const [left,top]=inverse(0,0),[right,bottom]=inverse(w,h);
  const vis=a=>a[6]>left-margin&&a[4]<right+margin&&a[7]>top-margin&&a[5]<bottom+margin;
  const sxy=(x,y)=>[(x-left)*scale,(y-top)*scale];
  const onscreen=(x,y,pad=0)=>x>=pad&&y>=pad&&x<=w-pad&&y<=h-pad;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const sea=ctx.createLinearGradient(0,0,w,h);sea.addColorStop(0,'#b1d4e4');sea.addColorStop(1,'#d3eaf0');
  drawFraming();ctx.fillStyle='#e7eee6';ctx.fillRect(0,0,w,h);
  const [lft,tp]=sxy(0,0);ctx.fillStyle=sea;ctx.fillRect(lft,tp,WORLD[2]*scale,WORLD[3]*scale);
  ctx.strokeStyle='#7fa0a8';ctx.lineWidth=1;ctx.strokeRect(lft,tp,WORLD[2]*scale,WORLD[3]*scale);
  ctx.save();ctx.translate(-left*scale,-top*scale);ctx.scale(scale,scale);
  const useHeight=flags.relief&&relief?.complete&&relief.naturalWidth;
  ctx.fillStyle=flags.relief?'#b8ce91':'#e2e4c9';ctx.fill(geometry.land,'evenodd');
  if(useHeight){
    ctx.save();ctx.clip(geometry.land,'evenodd');ctx.drawImage(relief,...elevationBounds);ctx.restore();
  }else if(!flags.relief){
    for(const a of geometry.regions)if(vis(a)){
      ctx.fillStyle=a[1]==='RUS'?(flags.regions?colors[a[9]%colors.length]:'#e3e5c7'):'#ece8d1';ctx.fill(a[8],'evenodd');
    }
  }
  ctx.strokeStyle='#638d865e';ctx.lineWidth=.68/scale;ctx.stroke(geometry.coast);
  if(flags.regions){
    ctx.strokeStyle=useHeight?'#547565a1':'#7e9b86';ctx.lineWidth=(scale>3?.85:.58)/scale;
    for(const a of geometry.regions)if(vis(a)&&a[1]==='RUS')ctx.stroke(a[8]);
  }
  ctx.strokeStyle='#67857032';ctx.lineWidth=.55/scale;ctx.setLineDash([2.5/scale,4/scale]);ctx.stroke(geometry.grid);ctx.setLineDash([]);
  if(flags.water){
    for(const a of geometry.rivers)if(vis(a)&&(scale>2||a[1]<4)){
      ctx.strokeStyle=a[1]<3?'#5498ad':'#86b4bd';ctx.lineWidth=(a[1]<3?1.25:.72)/scale;ctx.stroke(a[8]);
    }
    ctx.fillStyle='#91bbc8';ctx.strokeStyle='#78aab1';ctx.lineWidth=.65/scale;
    for(const a of geometry.lakes)if(vis(a)&&(scale>2.8||a[1]<=4)){ctx.fill(a[8],'evenodd');ctx.stroke(a[8]);}
  }
  ctx.restore();
  const theme=overlays[active], accent=thematic[active%thematic.length]||'#2e6756';markerScreen=[];hits=[];
  if(theme)for(const l of theme.lines){
    if(l.points.length<2)continue;
    ctx.beginPath();l.points.forEach((p,i)=>{const [x,y]=sxy(...p);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);});
    if(l.closed){ctx.closePath();if(l.fill){ctx.fillStyle=l.fill;ctx.fill();}}
    ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=(l.width||3.1)+3.9;ctx.strokeStyle=paper;ctx.globalAlpha=l.opacity??1;ctx.stroke();
    ctx.strokeStyle=l.color||accent;ctx.lineWidth=l.width||3.1;ctx.setLineDash(Array.isArray(l.dash)?l.dash:[7,5]);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
  }
  const occupied=[];
  function label(name,x,y,type,align='start'){
    if(!name||(quiz&&type!=='marker'))return false;
    const fonts={major:'700 13px Inter,system-ui,sans-serif',city:'11px Inter,system-ui,sans-serif',region:'700 11px Inter,system-ui,sans-serif',river:'italic 10px Inter,system-ui,sans-serif',marker:'700 13px Inter,system-ui,sans-serif'};
    ctx.font=fonts[type];const ww=ctx.measureText(name).width,xx=align==='center'?x-ww/2:x, yy=y-11;
    if(!onscreen(xx,yy,5)||!onscreen(xx+ww,y,5)||occupied.some(([a,b,c,d])=>xx<c+3&&xx+ww>a-3&&yy<d+2&&y>b-2))return false;
    if((!opts.guided&&((yy<60&&xx<Math.min(350,w*.75))||(y>h-115&&xx+ww>w-150)))||(xx>w-56&&yy<220))return false;
    occupied.push([xx,yy,xx+ww,y]);ctx.lineWidth=3;ctx.strokeStyle=paper;ctx.textAlign=align;ctx.lineJoin='round';ctx.strokeText(name,x,y);
    ctx.fillStyle=type==='marker'?accent:type==='river'?'#3e7180':type==='region'?'#476452':ink;
    ctx.fillText(name,x,y);return true;
  }
  if(theme)for(const p of theme.points){
    const [x,y]=sxy(p[1],p[2]);if(!onscreen(x,y))continue;
    markerScreen.push({name:p[0],x:p[1],y:p[2],sx:x,sy:y,r:19,type:'lesson',detail:p[3],meta:p[4]});
    ctx.beginPath();ctx.arc(x,y,p[4]?.radius||6,0,7);ctx.lineWidth=2;ctx.strokeStyle=paper;ctx.fillStyle=p[4]?.color||accent;ctx.fill();ctx.stroke();
    if(framing!=='world')label(p[0],x+9,y-7,'marker')||label(p[0],x+9,y+16,'marker');
  }
  if(!quiz&&framing==='world'){
    const compact=w<650;
    const geoNames=[
      ['Северная Америка','Сев. Америка',-108,41],['Южная Америка','Юж. Америка',-59,-20],
      ['Евразия','Евразия',78,37],['Африка','Африка',18,13],['Австралия','Австралия',134,compact?-34:-22],
      ['Антарктида','Антарктида',17,-78],['Гренландия','',-42,75]
    ];
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font=compact?'700 9px Inter,sans-serif':'750 13px Inter,sans-serif';
    for(const [name,short,lon,lat] of geoNames){
      const t=compact?short:name;if(!t)continue;
      const [x,y]=sxy(...project(lon,lat));ctx.strokeStyle='#f6f0da';ctx.lineWidth=3;ctx.strokeText(t,x,y);ctx.fillStyle='#234537';ctx.fillText(t,x,y);
    }
    ctx.font=compact?'700 9px Inter,sans-serif':'750 11px Inter,sans-serif';
    for(const [t,lat,dy] of [['Северный полюс',90,compact?12:-12],['Южный полюс',-90,12]]){
      const [x,y]=sxy(...project(0,lat));ctx.strokeStyle='#e7f2ef';ctx.lineWidth=3;ctx.strokeText(t,x,y+dy);ctx.fillStyle='#26546a';ctx.fillText(t,x,y+dy);
    }
    ctx.textBaseline='alphabetic';
  }
  let labels=0;
  if(flags.cities&&framing!=='world'){
    const marked=new Set((theme?.points||[]).map(p=>norm(p[0])));
    for(const c of data.cities){
      if(marked.has(norm(c[0])))continue;
      const large=c[4]>250000, show=scale>6||scale>3&&c[4]>=25000||scale>1.3&&c[4]>=125000||c[4]>=450000;
      if(!show)continue;
      const [x,y]=sxy(c[2],c[3]);if(!onscreen(x,y,3))continue;
      ctx.beginPath();ctx.arc(x,y,large?2.8:1.55,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill();
      hits.push({name:c[0],x:c[2],y:c[3],sx:x,sy:y,r:8,type:'city'});
      if((large||c[4]>12000||scale>8)&&labels<170){
        if(label(c[0],x+5,y-4,large?'major':'city')||label(c[0],x+5,y+13,large?'major':'city'))labels++;
      }
    }
  }
  if(flags.regions&&framing!=='world'&&scale>1)for(const a of geometry.regions)if(a[1]==='RUS'&&vis(a)){
    const [x,y]=sxy(a[2],a[3]);let name=a[0].replace(/^Республика /,'').replace(/ автономный округ$/,' АО').replace(' область',' обл.');
    label(name.toUpperCase(),x,y,'region','center')||label(name.toUpperCase(),x,y+13,'region','center');
  }
  if(flags.water&&framing!=='world'&&scale>2.6){
    for(const a of geometry.rivers.concat(geometry.lakes))if(a[1]<4&&vis(a)){
      const [x,y]=sxy(a[2],a[3]); label(a[0],x,y-4,'river','center');
    }
  }
  if(selected){
    const [x,y]=sxy(selected.x,selected.y);
    ctx.beginPath();ctx.arc(x,y,11,0,7);ctx.lineWidth=2.2;ctx.strokeStyle='#ae5b37';ctx.stroke();
    label(selected.name,x+13,y+15,'marker');
  }
  if(mc){
    const fitScale=mini.width/WORLD[2];mc.setTransform(fitScale,0,0,fitScale,0,0);
    mc.fillStyle='#c9e0df';mc.fillRect(0,0,WORLD[2],WORLD[3]);
    mc.fillStyle='#a7c3a9';mc.fill(geometry.land,'evenodd');
    if(useHeight){mc.save();mc.clip(geometry.land,'evenodd');mc.drawImage(relief,...elevationBounds);mc.restore();}
    mc.strokeStyle='#a95736';mc.fillStyle='#e4a46248';mc.lineWidth=6;
    if(framing!=='world'){mc.fillRect(left,top,w/scale,h/scale);mc.strokeRect(left,top,w/scale,h/scale);}
  }
  meter.textContent=framing==='world'?'Весь мир':scale>9?'Местный вид':scale>2.5?'Региональный вид':'Обзор территории';
 }
 function dispose(){if(dead)return;dead=true;controller.abort();ro.disconnect();if(raf)cancelAnimationFrame(raf);host.remove();if(root._atlasV2===dispose)delete root._atlasV2;}
 dispose.updateLayers=function(next, options={}){
  if(dead)return;const previous=overlays.map(l=>l.title).join('|');overlays=normalizeLayers(Array.isArray(next)?next.filter(l=>l?.title):[]);
  const i=options.initialLayer===undefined?active:options.initialLayer;
  active=clip(i??-1,-1,overlays.length-1);
  if(previous!==overlays.map(l=>l.title).join('|'))renderThemes();else controls.forEach((c,j)=>c.checked=(j-1===active));
  if(options.refit)current=initial();
  setNote();request();
 };
 if(quiz)dispose.setQuizFrame=function(box){quizFrame=box;if(current&&w>2){current=initial();request();}};
 root._atlasV2=dispose;
 return dispose;
};
})();

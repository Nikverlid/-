(function(G){
'use strict';
const M=G.geoBlindModel;
if(!M)return;
let session=null;
const el=(tag,c,t)=>{const a=document.createElement(tag);if(c)a.className=c;if(t!==undefined)a.textContent=t;return a;};
const btn=(text,css,fn,id)=>{const n=el('button',css,text);n.type='button';n.onclick=fn;if(id)n.dataset.blind=id;return n;};
const lesson=t=>t==='steel'?12:26;
const feature=(name,pos,color,radius)=>[name,...pos,'',{color,radius}];
const markLayer=(t,guess,revealed)=>{
 const points=guess?[feature('',guess,'#b86a42',8)]:[];
 const lines=[];
 if(revealed){
  if(t.area)lines.push({points:t.area,closed:true,fill:'#397c5e38',color:'#2d6d50',width:2.4,dash:[5,4]});
  else{
   lines.push({points:M.circle(t.center,t.radius),closed:true,fill:'#397c5e30',color:'#2d6d50',width:2.0,dash:[4,3]});
   points.push(feature(t.name,t.center,'#266845',7));
  }
  if(!t.area&&guess)lines.unshift({points:[guess,t.center],color:'#a86d42',width:1.55,dash:[3,4]});
 }
 return [{title:'Тренировка',note:'',points,lines}];
};
G.geoBlindMount=function(root,lessonProvider,{onClose,initialTheme='mixed',reviewItems=null,onReview=null}={}){
 if(!Object.hasOwn(M.themes,initialTheme))initialTheme='mixed';
 const reviewing=Array.isArray(reviewItems)&&reviewItems.length>0;
 let s=reviewing?{mode:'mixed',items:reviewItems,i:0,log:[],guess:null,verdict:null,done:false,retry:true}:session??{mode:initialTheme,items:M.round(initialTheme),i:0,log:[],guess:null,verdict:null,done:false,retry:false};
 let map=null,lastTheme=null,frameKey=null,confirm=null;
 const shell=el('div','gbl-shell'), top=el('div','gbl-top'), brand=el('div','gbl-brand');
 brand.append(el('span','gbl-compass','✥'),el('span','','География / Тренажёр'));
 const close=btn('Выйти','gbl-close',()=>onClose?.(),'close');top.append(brand,close);
 const body=el('div','gbl-body'), hero=el('section','gbl-hero'), title=el('h2','', 'Карта вслепую');title.id='geoBlindTitle';
 if(reviewing)title.textContent='Работа над ошибками: карта';
 hero.append(el('p','gbl-kicker','УЧЕБНЫЙ АТЛАС'),title,el('p','','Ставь метку по форме границ, рек и берегов. Проверим, насколько точно ты сориентировался.'));
 const bar=el('div','gbl-dock'), tabs=el('div','gbl-tabs'), count=el('span','gbl-count');
 tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Набор заданий');
 bar.append(tabs,count);
 const grid=el('div','gbl-grid'), mapArea=el('section','gbl-map-card'), mapHead=el('div','gbl-map-head'), region=el('span',''), mapMount=el('div','gbl-map');
 mapHead.append(el('b','','Контурная карта'),region);mapArea.append(mapHead,mapMount);
 const aside=el('section','gbl-aside'), num=el('p','gbl-kicker'), ask=el('h3','gbl-target'), help=el('p','gbl-help'), note=el('div','gbl-note'), feedback=el('div','gbl-feedback');
 ask.tabIndex=-1;note.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
 const legend=el('div','gbl-legend');legend.append(el('span','guess','Твоя метка'),el('span','target','Правильная зона'));
 const result=el('section','gbl-result');
 aside.append(num,ask,help,note,feedback,legend);grid.append(aside,mapArea);
 const actions=el('div','gbl-actions'), actionStatus=el('p','gbl-position');actionStatus.setAttribute('role','status');
 const check=btn('Проверить метку','gbl-primary',()=>{
  if(!s.guess||s.verdict||s.done)return;
  s.verdict=M.judge(s.items[s.i],s.guess);
  if(reviewing)onReview?.(s.items[s.i],s.verdict.ok);
  else if(!s.verdict.ok)G.geoReview?.map(s.items[s.i]);
  s.log.push({t:s.items[s.i],v:s.verdict});persist();draw();advance.focus({preventScroll:true});
 },'check');
 const clear=btn('Снять метку','gbl-secondary',()=>{s.guess=null;persist();draw();check.focus({preventScroll:true});},'clear');
 const advance=btn('Дальше','gbl-primary',()=>{
  if(!s.verdict||s.done)return;
  if(s.i===s.items.length-1){s.done=true;persist();draw();result.querySelector('h3')?.focus();return;}
  s.i++;s.guess=null;s.verdict=null;persist();draw();ask.focus({preventScroll:true});body.scrollTop=0;
 },'next');
 const center=btn('Метка в центре','gbl-secondary',()=>{
  mapMount.querySelector('canvas.av2-canvas')?.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
 },'center');
 actions.append(actionStatus,clear,center,check,advance);
 const footer=el('p','gbl-foot','Границы зон ответа учебные. Карта справочная, не для навигации.');
 body.append(hero,bar,grid,actions,result,footer);shell.append(top,body);root.replaceChildren(shell);
 function persist(){if(!reviewing)session=s;}
 function fresh(mode,items=null){
  s={mode,items:items||M.round(mode),i:0,log:[],guess:null,verdict:null,done:false,retry:!!items};
  confirm=null;persist();draw();body.scrollTop=0;ask.focus({preventScroll:true});
 }
 function pick(pos){
  if(s.done||s.verdict)return;
  s.guess=pos;persist();draw();
 }
 function draw(){
  const t=s.items[s.i], correct=s.log.filter(q=>q.v.ok).length;
  tabs.replaceChildren(...Object.entries(M.themes).map(([id,th])=>{
   const n=btn(th.title,'gbl-tab',()=>{
    if(id===s.mode&&confirm!==id)return;
    if((s.guess||s.log.length)&&!s.done&&confirm!==id){confirm=id;draw();tabs.querySelector('[data-blind="'+id+'"]')?.focus();return;}
    fresh(id);
   },id);n.setAttribute('aria-pressed',String(id===s.mode));return n;
  }));
  if(reviewing)tabs.hidden=true;
  if(confirm){
   const label=M.themes[confirm].title;
   tabs.append(el('span','gbl-confirm-msg','Начать новый набор «'+label+'»?'),
    btn('Начать','gbl-secondary',()=>fresh(confirm),'confirm'),
    btn('Отмена','gbl-secondary',()=>{confirm=null;draw();},'cancel'));
  }
  count.textContent='Верно: '+correct+' / '+s.items.length;
  grid.hidden=s.done;actions.hidden=s.done;result.hidden=!s.done;
  if(s.done){
   const h=el('h3','','Раунд закончен');h.tabIndex=-1;
   result.replaceChildren(el('p','gbl-kicker',s.retry?'ПОВТОРЕНИЕ':'ИТОГ'),h,el('p','gbl-score',correct+' из '+s.items.length+' объектов найдены'));
   const list=el('ul','gbl-results');
   for(const {t,v} of s.log){
    const row=el('li',v.ok?'ok':'wrong');row.append(el('b','',t.name),el('span','',v.ok?'Найдено':'Повторить'));
    list.append(row);
   }
   const next=el('div','gbl-result-actions'), missed=s.log.filter(x=>!x.v.ok).map(x=>x.t);
   if(!reviewing&&missed.length)next.append(btn('Повторить ошибки','gbl-primary',()=>fresh(s.mode,missed),'retry'));
   next.append(reviewing?btn('К работе над ошибками','gbl-primary',()=>onClose?.(),'return'):btn('Новый раунд','gbl-secondary',()=>fresh(s.mode),'again'));
   for(const subject of new Set(s.log.map(x=>x.t.theme))){const a=el('a','gbl-lesson','К уроку '+lesson(subject));a.href='#urok-'+lesson(subject);next.append(a);}
   result.append(list,next);return;
  }
  num.textContent=(s.retry?'ПОВТОР ':'ЗАДАНИЕ ')+(s.i+1)+' / '+s.items.length+' · '+(t.area?'РАЙОН':'ГОРОД');
  region.textContent=M.themes[t.theme].region;ask.textContent=t.name;
  help.textContent=t.area?'Поставь метку внутри района, не ищи одну точку.':'Отметь город приблизительно. Точность до пикселя не нужна.';
  note.textContent=s.guess?'':'Коснись карты или наведи перекрестие и нажми Enter.';
  feedback.hidden=!s.verdict;legend.hidden=!s.verdict;
  check.hidden=!!s.verdict;check.disabled=!s.guess;
  center.hidden=!!s.verdict;clear.hidden=!s.guess||!!s.verdict;
  advance.hidden=!s.verdict;advance.textContent=s.i===s.items.length-1?'К итогам':'Следующее задание';
  actionStatus.textContent=s.verdict?(s.verdict.ok?'Засчитано':'Сверься с картой'):s.guess?'Метка поставлена':'Метки пока нет';
  if(s.verdict){
   feedback.className='gbl-feedback '+(s.verdict.ok?'ok':'wrong');
   const {ok,km}=s.verdict, result=t.area?(ok?'В пределах учебного контура':'Метка вне учебного контура'):(ok?'Город найден':'Метка не попала в зону');
   feedback.replaceChildren(el('b','',result),el('p','',t.detail));
   if(km!=null)feedback.append(el('small','','От метки до центра ≈ '+Math.round(km)+' км. Допуск в этой задаче: '+t.radius+' км.'));
  }
  const overlays=markLayer(t,s.guess,!!s.verdict);
  const boundary=t.area||M.circle(t.center,t.radius);
  const pts=s.verdict?[...boundary,s.guess]:[];
  const resultBox=pts.length?[Math.min(...pts.map(p=>p[0]))-.45,Math.min(...pts.map(p=>p[1]))-.38,Math.max(...pts.map(p=>p[0]))+.45,Math.max(...pts.map(p=>p[1]))+.38]:null;
  const frame=resultBox||M.themes[t.theme].box;
  const signature=t.id+String(!!s.verdict);

  if(map){
   if(lastTheme!==t.theme||frameKey!==signature){lastTheme=t.theme;frameKey=signature;map.setQuizFrame(frame);}
   map.updateLayers(overlays,{initialLayer:0});
  }else if(typeof G.geoAtlasV2==='function'){
   lastTheme=t.theme;frameKey=signature;
   map=G.geoAtlasV2(mapMount,lessonProvider(lesson(t.theme)),overlays,{compact:true,quizFrame:frame,initialLayer:0,onMapPick:pick});
  }else mapMount.textContent='Не удалось открыть карту. Обнови страницу.';
 }
 persist();draw();
 return ()=>{map?.();root.replaceChildren();};
};
})(globalThis);

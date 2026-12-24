(function(G){
'use strict';
const M=G.geoSteel;
if(!M)return;
const el=(tag,c,t)=>{const a=document.createElement(tag);if(c)a.className=c;if(t!==undefined)a.textContent=t;return a;};
const button=(text,cl,fn)=>{const b=el('button',cl,text);b.type='button';b.onclick=fn;return b;};
const shapes=[
 '<path fill="#d2c49f" d="M1 43 24 11l19 24L56 17l19 26v12H1z"/><path fill="#a96c49" d="m5 49 14-17 8-2 8 10 6 3H15z"/><path fill="#6d7360" d="m44 44 12-27 19 26v6l-12-5-8 4z"/><path fill="#b48456" d="m21 18 3-7 11 15-8-4-7 3z"/><path fill="#665b52" d="M12 43l9-8 8 4 2 6-12 5zM30 46l7-6 10 3 2 5-11 5zM53 49l5-6 9 2 3 5-9 4z"/><path stroke="#e1ba91" d="m14 43 8-5 5 2m4 7 7-5 7 2m11 5 4-4 5 1"/>',
 '<path fill="#a67957" d="M11 45h56v7H11z"/><path fill="#566963" d="M21 45V29l10-13V6h14v10l10 13v16z"/><path fill="#829489" d="M31 7h14v10H31zm-3 15h20l5 8H23z"/><path fill="#544941" d="M31 31h15v14H31z"/><path fill="#e69f49" d="M33 44c-3-7 4-8 4-12 1 4 7 7 7 12z"/><path fill="none" stroke="#996343" d="M16 45V25h13m24-1h10v21M38 5V2m1 18 6 0"/>',
 '<path fill="#bd8961" d="M10 48h60v5H10z"/><path fill="#526961" d="M17 20h42l-6 23H23z"/><path fill="#768a7d" d="m17 20 8-5h30l4 5v6H17z"/><path fill="#e79d52" d="M20 24h36l-2 4H21zm34 8 10 3 5 10 4 4h-7l-4-9-9-4z"/><path fill="none" stroke="#a56c48" d="m12 18 5 6m43 2 6-7m-24-8 3-8M29 12l-4-6m25 7 4-6"/><path fill="#ab784f" d="M31 30h2v10h-2zm7 0h2v10h-2zm7 0h2v10h-2z"/>',
 '<path fill="#a67957" d="M6 48h65v6H6z"/><path fill="#9ea99b" d="m8 39 15-9h45l-14 9z"/><path fill="#526960" d="m8 39 46 0v5H8zM54 39l14-9v5l-14 9z"/><path fill="#738780" d="M19 10h10v22H19zm26 0h10v22H45z"/><path fill="#44665b" d="M15 22h42v6H15zM17 13h42v5H17z"/><path fill="#a5b3a5" d="M14 13h5v5h-5zm-2 9h6v6h-6zM31 34h17v2H31z"/><path fill="none" stroke="#d1aa79" d="M10 45h44l14-8"/>'
];
function icon(n){
 const span=el('span','steel-icon');span.innerHTML='<svg viewBox="0 0 76 56" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+shapes[n]+'</svg>';return span;
}
function strip(labels){
 const box=el('div','steel-strip');labels.forEach(([title,desc],i)=>{
  const card=el('div','steel-tile');card.append(icon(i),el('b','',title),el('span','steel-tile-caption',desc));box.append(card);
 });return box;
}
G.geoSteelLesson=function(p,sections,renderDetails,onOpen,onAtlas){
 const card=el('section','steel-intro'), kicker=el('p','steel-kicker','Урок 12 · Чёрная металлургия');
 card.append(kicker,el('h2','','Почему комбинат строят именно здесь?'),el('p','steel-intro-copy','У комбината нет идеальной площадки: где-то ближе руда, где-то уголь, а где-то решает железная дорога.'));
 card.append(strip([['Руда','Сырьё'],['Чугун','Доменная печь'],['Сталь','Сталеплавильный цех'],['Прокат','Листы, балки, рельсы']]));
 const actions=el('div','steel-actions');actions.append(button('Начать практикум','steel-primary',onOpen),button('Посмотреть слои атласа','steel-secondary',onAtlas));card.append(actions);
 const full=el('section','steel-lessons');
 const label=el('div','steel-lesson-label');label.append(el('h2','','Материалы урока'),el('span','','5 разделов'));full.append(label);
 const summaries=['Добыча и запасы — разные показатели.','Сталь и прокат нельзя просто складывать.','Железная руда, кокс, флюсы и металлолом.','Доменный цикл, прямое восстановление и переплавка.','Урал, Центр, Северо-Запад и Сибирь.'];
 sections.forEach((s,i)=>{
  const d=el('details','steel-reading'), sm=el('summary','steel-reading-head'), txt=el('span','steel-reading-label');
  const name=el('strong','',s.title);txt.append(name,el('span','',summaries[i]));
  sm.append(el('span','steel-n',String(i+1).padStart(2,'0')),txt,el('span','steel-plus','+'));
  const detail=el('div','steel-reading-content');detail.innerHTML=renderDetails(s);d.append(sm,detail);full.append(d);
 });
 p.replaceChildren(card,full);
};
G.geoSteelPractice=function(root,lesson,{onComplete}={}){
 let mine=M.missions[0],site=null,clue=null,step=0,phase='map',layer=0,map;
 const shell=el('div','steel-lab'), mast=el('section','steel-mast'), left=el('div','steel-mast-title');
 left.append(el('div','steel-kicker','Лаборатория размещения'),el('h2','','От руды до проката'));
 const brief=el('p','steel-brief'), chooser=el('label','steel-scenario','Сценарий'), select=el('select');
 for(let s of M.missions){const o=el('option','',s.title);o.value=s.id;select.append(o);}
 chooser.append(select);mast.append(left,chooser,brief);
 const nav=el('ol','steel-progress');nav.setAttribute('aria-label','Этапы практикума');
 const mapPage=el('div','steel-grid'), mapArea=el('section','steel-map-card'), mapWrap=el('div','steel-map');
 const mapBar=el('div','steel-layer-tabs');mapBar.setAttribute('role','group');mapBar.setAttribute('aria-label','Тематический слой');
 const mapNote=el('p','steel-mapnote');mapNote.setAttribute('role','status');
 const card=el('aside','steel-work-card'), siteList=el('div','steel-sites'), facts=el('p','steel-facts'), mapFeedback=el('p','steel-feedback');
 mapFeedback.setAttribute('role','status');facts.setAttribute('aria-live','polite');facts.tabIndex=-1;
 const pick=button('Проверить площадку','steel-primary',check), stagesPage=el('section','steel-stage-page'), stageLabel=el('p','steel-kicker'), stageTitle=el('h3','','Собери технологическую цепочку'), timeline=el('ol','steel-timeline');
 timeline.setAttribute('aria-label','Технологическая цепочка');
 const choices=el('div','steel-stage-choices'), stageFeedback=el('p','steel-feedback');stageFeedback.setAttribute('role','status');
 const returnMap=button('← К выбору площадки','steel-secondary',()=>{reset('map',true);tabs[0].focus();});
 const endPage=el('section','steel-end'), endTitle=el('h3','','Партия проката готова'), endCopy=el('p',''), endDiagram=el('div','steel-output'), next=button('Следующий сценарий','steel-primary',()=>{const ix=M.missions.indexOf(mine);select.value=M.missions[(ix+1)%M.missions.length].id;switchMission();select.focus();}),
 retry=button('Пройти ещё раз','steel-secondary',()=>{reset('map');tabs[0].focus();});
 endTitle.tabIndex=-1;stageTitle.tabIndex=-1;
 const actions=el('div','steel-actions');actions.append(next,retry);
 endPage.append(el('div','steel-kicker','Практикум пройден'),endTitle,endCopy,endDiagram,actions);
 stagesPage.append(stageLabel,stageTitle,timeline,choices,stageFeedback,returnMap);
 const tabs=M.layers.map((x,i)=>button(x.title,'steel-layer-button',()=>setLayer(i)));
 mapBar.append(...tabs);
 mapArea.append(mapBar,mapWrap,mapNote);
 const siteButtons=Object.entries(M.sites).map(([id,s])=>{
  const b=button('','steel-site',()=>spot(id));b.append(el('strong','',s.name),el('span','',s.area));return [id,b];
 });
 siteList.append(...siteButtons.map(([,b])=>b));
 card.append(el('div','steel-kicker','Шаг 1'),el('h3','','Выбери площадку'),el('p','steel-instructions','Сравни сырьё и перевозки. Площадку можно выбрать на карте или в списке.'),siteList,facts,pick,mapFeedback);
 mapPage.append(mapArea,card);
 shell.append(mast,nav,mapPage,stagesPage,endPage);root.replaceChildren(shell);
 select.onchange=switchMission;
 const briefNote=()=>{brief.textContent=mine.brief;};
 function switchMission(){mine=M.missions.find(x=>x.id===select.value)||M.missions[0];reset('map');}
 function setPhase(name){
  phase=name;mapPage.hidden=phase!=='map';stagesPage.hidden=phase!=='factory';endPage.hidden=phase!=='done';
  const labels=['Площадка','Технология','Прокат'];const i=['map','factory','done'].indexOf(phase);
  nav.replaceChildren(...labels.map((t,j)=>{const li=el('li',j<i?'passed':j===i?'current':'');li.append(el('b','',j<i?'✓':String(j+1)),el('span','',t));if(j===i)li.setAttribute('aria-current','step');return li;}));
 }
 function reset(p,keep=false){
  if(!keep)site=null;step=0;clue=null;mapFeedback.textContent='';stageFeedback.textContent='';briefNote();setPhase(p);setLayer(0);
 }
 function setLayer(i){
  layer=i;clue=null;
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  redrawEvidence();
 }
 function spot(id){
  if(M.sites[id]){site=id;clue=null;mapFeedback.textContent='';redrawEvidence();}
 }
 function redrawEvidence(){
  map?.updateLayers(M.atlas(site,true),{initialLayer:layer});
  for(const [id,b] of siteButtons)b.setAttribute('aria-pressed',String(id===site));
  facts.textContent=site?M.sites[site][M.layers[layer].id]:'Выбери город, чтобы прочитать, что показывает этот слой.';
  mapNote.textContent=clue||M.layers[layer].note;pick.disabled=!site;
 }
 function check(){
  if(!site||phase!=='map')return;
  if(!M.chooseSite(mine,site)){
   mapFeedback.textContent=site=== 'central'&&mine.id==='fuel'?'Руда здесь рядом, но задача требует местный коксующийся уголь. Открой слой угля.':mine.id==='ore'?'Сравни местоположение города с КМА. Для этого заказа нужен вариант рядом с рудной базой.':mine.id==='junction'?'Проверь, где можно свести северо-западную руду и уголь Печорского бассейна.':'Здесь уголь подвозят издалека. Найди площадку рядом с Кузбассом.';
   return;
  }
  setPhase('factory');renderStages();stageTitle.focus();
 }
 function renderStages(){
  const required=mine.chain[step];
  stageLabel.textContent=M.sites[site].name+' · '+mine.product+' · '+(step+1)+'/'+mine.chain.length;
  timeline.replaceChildren(...mine.chain.map((k,i)=>{
   const li=el('li',i<step?'passed':i===step?'current':'');li.append(el('b','',i<step?'✓':String(i+1)),el('span','',i<step?M.stages[k][0]:i===step?'Выбери операцию':'Ещё не выполнено'));return li;
  }));
  choices.replaceChildren(...M.optionSets[required].map(k=>button(M.stages[k][0],'steel-operation',()=>pickStage(k))));
 }
 function pickStage(k){
  if(phase!=='factory')return;
  if(!M.checkStage(mine,step,k)){
   stageFeedback.textContent='Пока рано: '+(k==='roll'?'прокатные валки работают с готовой стальной заготовкой.':k==='shape'?'сначала нужна жидкая сталь.':k==='blast'&&mine.id==='ore'?'по условию доменной печи быть не должно.':k==='reduce'&&mine.id!=='ore'?'в этой задаче нужен доменный полный цикл.':'этой операции нужно другое сырьё или другой этап цепочки.');
   return;
  }
  step++;
  if(step===mine.chain.length){
   setPhase('done');endCopy.textContent=mine.why;
   endDiagram.replaceChildren(strip([['Сырьё','Подготовленная руда'],mine.id==='ore'?['Восстановление','Бездоменный путь']:['Чугун','Доменная печь'],['Сталь',mine.id==='ore'?'Электроплавка':'Сталь из чугуна'],[mine.product,'Готовый прокат']]));
   onComplete?.();endTitle.focus();return;
  }
  renderStages();stageFeedback.textContent=M.stages[k][1];choices.querySelector('button').focus({preventScroll:true});
 }
 briefNote();setPhase('map');
 if(typeof G.geoAtlasV2==='function')map=G.geoAtlasV2(mapWrap,lesson,M.atlas(null,true),{compact:true,geonames:true,onOverlayIndexChange:i=>{if(i>=0&&i!==layer)setLayer(i);else if(i<0){tabs.forEach(b=>b.setAttribute('aria-pressed','false'));mapNote.textContent='Показана только картографическая основа.';}},onPoint({id,detail}){if(M.sites[id])spot(id);else{clue=detail;mapNote.textContent=clue;}}});
 else mapWrap.append(el('p','steel-mapnote','Карта не загрузилась; площадку можно выбрать из списка.'));
 setLayer(0);
 return ()=>{map?.();};
};
})(globalThis);

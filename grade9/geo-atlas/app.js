'use strict';
const paths={
 map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',book:'<path d="M3 4h6a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H3zM21 4h-6a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h6z"/>',
 arrow:'<path d="M4 12h15m-5-5 5 5-5 5"/>',back:'<path d="M20 12H5m5-5-5 5 5 5"/>',loc:'<path d="M12 22s7-6.5 7-13A7 7 0 1 0 5 9c0 6 7 13 7 13z"/><circle cx="12" cy="9" r="2"/>',
 layer:'<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',check:'<path d="m5 12 4 4 10-10"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
 mount:'<path d="m2 20 7-14 3 5 2-3 8 12zM7 10l2 2 2-2"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 plant:'<path d="M3 21V10l7 4v-4l7 4V3h4v18zM7 18h1m4 0h1"/>',train:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 10h16M8 18l-3 4m11-4 3 4M8 14h1m6 0h1"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',reset:'<path d="M3 12a9 9 0 1 1 2.5 6.3M3 4v8h8"/>'
};
const I=(k)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[k]+'</svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const btn=(label,icon='',cls='',attrs='')=>'<button type="button" class="'+cls+'" '+attrs+'>'+(icon?I(icon):'')+esc(label)+'</button>';
const link=(label,href,icon='',cls='')=>'<a class="ui-button '+cls+'" href="'+href+'">'+(icon?I(icon):'')+esc(label)+'</a>';
const chip=(label,cls='')=>'<span class="chip '+cls+'">'+esc(label)+'</span>';
const N=n=>String(n).padStart(2,'0');
const main=$('#main'), dlg=$('#practice'), pd=$('#progressDialog'), gameDlg=$('#geoGameDialog'), atlasDialog=$('#courseAtlasDialog');
let gameOpener=null;
function briefStart(dialog,data,title,art,start,onExit=()=>dialog.close()){
 if(typeof globalThis.geoBriefShow==='function'&&data)globalThis.geoBriefShow(dialog,data,{title,art,onStart:start,onExit});else start();
}
function briefHelp(dialog,header,data,title,art,anchor=null){
 if(!header||!data||typeof globalThis.geoBriefShow!=='function')return ()=>{};
 const button=document.createElement('button');
 button.type='button';button.className='gf-help';button.textContent='Инструкция';header.insertBefore(button,anchor);
 const open=(manual=data,name=title)=>{button.onclick=()=>globalThis.geoBriefShow(dialog,manual,{title:name,art,backTo:button});};
 open();return open;
}
gameDlg.addEventListener('close',()=>{if(gameOpener?.isConnected)gameOpener.focus();gameOpener=null});
gameDlg.addEventListener('geo-review-topic',e=>{
 const {lesson:id,index}=e.detail??{};
 if(current?.n!==id||!Number.isInteger(index))return;
 gameDlg.close();
 showPanel(current,'theory');
 const d=$$('.steel-reading,.geo-read-part',main)[index];
 if(d){d.open=true;requestAnimationFrame(()=>{$('summary',d).focus({preventScroll:true});d.scrollIntoView({block:'start'});});}
});

let releaseSlides=()=>{};
let current=null, group=0, search='', tab='theory', opener=null, cleanupMap=()=>{};
const key='school.geo9.atlas.lessons.1';
let progress={last:0,labs:{},checks:{},boards:{}};
try{const p=JSON.parse(localStorage.getItem(key));if(p&&typeof p==='object'){progress={last:Number.isInteger(p.last)&&lessons[p.last-1]?p.last:0,labs:p.labs||{},checks:p.checks||{},boards:p.boards||{}}}}catch{}
// The previous activity allowed a result without map work. Preserve every other grade and lesson.
if(progress.labs[28]&&progress.labs[28]!=='golden-ring-v1')delete progress.labs[28];
const done=n=>Boolean(progress.labs[n]&&progress.checks[n]?.length===lessons[n-1].quiz.length);
const total=()=>lessons.filter(l=>done(l.n)).length;
function save(){
 try{localStorage.setItem(key,JSON.stringify(progress))}catch{}
 $('#showProgress').innerHTML=I('check')+'<span>Мой прогресс</span>'+(total()?'<b class="progressCount">'+total()+'/'+lessons.length+'</b>':'');
}
$('#subjectToggle').innerHTML=I('map');
$('#allSubjects').insertAdjacentHTML('afterbegin',I('grid'));
$('#contentsLink').insertAdjacentHTML('afterbegin',I('book'));
save();
const artStem=n=>'/art/thumb-'+N(n)+'.webp';
const expanded=n=>typeof geoExpanded!=='undefined'?geoExpanded.find(item=>item.n===n):null;
function hero(title,sub,label,button='',l=null){
 const selectedArt=l?'url(./art/'+N(l.n)+'.webp)':'url(./ural.webp)';
 return '<section class="hero" style="--hero:'+selectedArt+'"><div class="heroinner"><div class="eyebrow">'+I('loc')+esc(label)+'</div><h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p>'+button+'</div></section>';
}
const norm=s=>String(s??'').toLocaleLowerCase('ru').replaceAll('ё','е').trim();
let statusFilter='all';
const states={all:'Все',todo:'Ещё не пройдены',done:'Пройдены'};
const openedSections=new Map();
const plural=(n,forms)=>forms[n%100>10&&n%100<20?2:n%10===1?0:n%10>=2&&n%10<=4?1:2];
const countLessons=n=>n+' '+plural(n,['урок','урока','уроков']);
const crossIndex=new Map(lessons.map(l=>[l.n,norm([l.title,l.lead,l.body,l.materialNo,...l.notes.flat(),...(expanded(l.n)?.sections||[]).flatMap(x=>[x.title,...(x.paragraphs||[]),...(x.bullets||[]),...(x.table?.rows||[]).flat()]),...(globalThis.geoAtlasLayers?.[l.n]||[]).flatMap(x=>[x.title,...(x.points||[]).map(p=>p[0])])].filter(Boolean).join(' '))]));
const candidate=(l,q)=>{
 const exact=q.match(/^(?:№\s*|урок\s*)?(\d{1,2})$/);
 if(exact)return l.n===+exact[1];
 return q.split(/\s+/).every(t=>crossIndex.get(l.n).includes(t));
};
function rows(){
 const g=chapters[group], query=norm(search);
 const ranked=l=>norm(l.title).startsWith(query)?0:norm(l.title).includes(query)?1:norm(l.lead).includes(query)?2:3;
 const pool=query?lessons.filter(l=>candidate(l,query)).sort((a,b)=>ranked(a)-ranked(b)||a.n-b.n):g?lessons.filter(l=>l.group===group):lessons;
 const list=pool.filter(l=>statusFilter==='all'||(statusFilter==='done')===done(l.n));
 $('#lessonListTitle').textContent=query?'Результаты поиска':g?g[0]:'Все уроки';
 $('#lessonListCount').textContent=query?'Найдено: '+list.length:countLessons(list.length);
 $('#clearLessonSearch').hidden=!search;
 $('#chapterPicker').value=query?'':String(group);
 $$('.chapter').forEach(x=>{const selected=!query&&Number(x.dataset.group)===group;x.classList.toggle('selected',selected);x.setAttribute('aria-pressed',String(selected));});
 $$('[data-status]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.status===statusFilter)));
 $('#lessonCards').innerHTML=list.length?list.map(l=>{
  const completed=done(l.n),active=l.n===progress.last&&!completed;
  return '<a href="#urok-'+l.n+'" class="row lesson-card chapter-tone-'+l.group+'"><div class="lesson-card-art"><img alt="" src="./geo-atlas'+artStem(l.n)+'" loading="lazy" decoding="async" width="420" height="217"><span class="geo-card-no">'+N(l.n)+'</span>'+(completed?'<span class="geo-card-state">'+I('check')+'Пройден</span>':active?'<span class="geo-card-state editing">Продолжить</span>':'')+'</div><span class="lesson-card-copy"><b>'+esc(l.title)+'</b><small>'+esc(l.lead)+'</small></span><span class="card-next">'+I('arrow')+'</span></a>';
 }).join(''):'<p class="empty">'+(query?'Ничего не нашлось. Попробуй номер урока или «Кузбасс».':statusFilter==='done'?'Здесь появятся пройденные уроки.':'В этой главе не осталось непройденных уроков.')+'</p>';
}
function catalog(){
 releaseSlides();releaseSlides=()=>{};
 current=null;document.body.className='catalog geo-editorial';document.title='География · Школьный портал';
 const last=lessons[progress.last-1], target=last&&done(last.n)?lessons.slice(last.n).find(l=>!done(l.n))||last:last||lessons[0];
 const progressCount=total();
 const subtitle='Хозяйство, регионы и транспорт России.';
 main.innerHTML=hero('География России',subtitle,'ШКОЛЬНЫЙ АТЛАС · '+lessons.length+' УРОКОВ',
 '<div class="geo-hero-actions">'+link(last?(target===last?'Продолжить урок':'Следующий урок'):'Начать курс','#urok-'+target.n,'arrow','solid light')+ '</div>',null)+
 '<div class="geo-route-card geo-course-status"><div class="geo-intent">'+I('book')+'<div><span>'+(last?(target===last?'ПОСЛЕДНИЙ ОТКРЫТЫЙ УРОК':'ДАЛЬШЕ ПО КУРСУ'):'ПЕРВЫЙ УРОК')+'</span><b>'+N(target.n)+' · '+esc(target.title)+'</b></div></div>'+
 '<div class="geo-catalog-progress"><span><strong>'+progressCount+' из '+lessons.length+'</strong> пройдено</span><progress value="'+progressCount+'" max="'+lessons.length+'" aria-label="Пройдено уроков"></progress></div></div>'+
 toolsShelf()+'<div class="geo-catalog-shell"><label class="geo-mobile-chapters"><span>Глава</span><select id="chapterPicker"><option value="" disabled>Поиск по всем главам</option><option value="-1">Все уроки</option>'+chapters.map((c,i)=>'<option value="'+i+'">'+esc(c[0])+'</option>').join('')+'</select></label><nav class="geo-chapters" aria-label="Главы курса"><h2>Главы</h2>'+
 '<button type="button" class="chapter geo-all-chapters" data-group="-1" aria-pressed="false"><span class="chaptericon">'+I('grid')+'</span><b>Все уроки</b><small>'+lessons.length+'</small></button>'+
 chapters.map((c,i)=>{const count=lessons.filter(l=>l.group===i).length,n=lessons.filter(l=>l.group===i&&done(l.n)).length;return '<button type="button" class="chapter chapter-tone-'+i+'" data-group="'+i+'" aria-pressed="false"><span class="chaptericon">'+I(c[1])+'</span><b>'+esc(c[0])+'</b><small aria-label="'+n+' из '+count+' пройдено">'+n+'/'+count+'</small></button>'}).join('')+'</nav>'+
 '<section id="lessonList" class="sectioncard"><div class="geo-list-tools"><label class="search geo-search">'+I('search')+'<input id="findLesson" type="search" autocomplete="off" placeholder="Название, регион или № урока" aria-label="Найти урок"></label>'+btn('Очистить','close','geo-clear','id="clearLessonSearch" hidden aria-label="Очистить поиск"')+'</div>'+
 '<div class="geo-filters" aria-label="Статус урока">'+Object.entries(states).map(([id,t])=>btn(t,'','geo-filter','data-status="'+id+'" aria-pressed="false"')).join('')+'</div>'+
 '<div class="sectionhead"><h2 id="lessonListTitle"></h2><span class="geo-count" id="lessonListCount" aria-live="polite"></span></div><div class="rowgrid lesson-cards" id="lessonCards"></div></section></div>';
 $('#browseAtlas').onclick=e=>openCourseAtlas(last||lessons[0],e.currentTarget);
 const input=$('#findLesson');input.value=search;input.oninput=()=>{search=input.value;rows()};
 $('#clearLessonSearch').onclick=()=>{search=input.value='';rows();input.focus()};
 const pickGroup=i=>{group=i;search=input.value='';statusFilter='all';rows();};
 $$('.chapter').forEach(b=>b.onclick=()=>pickGroup(+b.dataset.group));
 $('#chapterPicker').onchange=e=>pickGroup(Number(e.target.value));
 $$('[data-status]').forEach(b=>b.onclick=()=>{statusFilter=b.dataset.status;rows()});
 rows();
}
function reviewBadge(n=0){
 const count=globalThis.geoReview?.items().filter(a=>!n||a.lesson===n).length||0;
 return '<span class="geo-review-count" data-review-count="'+n+'" '+(count?'':'hidden')+'>'+count+'</span>';
}
function toolsShelf(){
 const exp=globalThis.geoExpeditionRead?.();
 const expText=exp?.step===3?'Посмотреть итог':exp?.supplier||exp?.step>0?'Продолжить маршрут':'Рельсы для нового участка';
 const tile=(id,title,sub,icon,href,extra='')=>{
  const tag=href?'a':'button';return '<'+tag+' class="geo-tool" id="'+id+'" '+(href?'href="'+href+'"':'type="button"')+'><i>'+I(icon)+'</i><span><b>'+title+'</b><small>'+sub+'</small></span>'+extra+I('arrow')+'</'+tag+'>';
 };
 return '<section class="geo-tools" aria-labelledby="geoToolsTitle"><h2 id="geoToolsTitle">Атлас и тренировка</h2><div class="geo-tools-grid">'+
 tile('browseAtlas','Атлас','Города и тематические слои','map')+tile('courseBlind','Карта вслепую','Найди объект без подписей','loc','#karta-vslepuyu')+
 tile('courseExpedition','Экспедиция',expText,'train','#ekspediciya')+tile('courseReview','Работа над ошибками','Только то, что не получилось','reset','#povtorit',reviewBadge())+'</div></section>';
}
addEventListener('geo-review-change',()=>{for(const node of $$('[data-review-count]')){const n=Number(node.dataset.reviewCount), count=globalThis.geoReview.items().filter(a=>!n||a.lesson===n).length;node.textContent=count;node.hidden=!count;}});
function lesson(l){
 current=l;group=l.group;search='';progress.last=l.n;save();
 document.body.className='lesson geo-editorial'+(l.n===12&&globalThis.geoSteelLesson?' steel-lesson-page':'');document.title=l.title+' · География';
 main.innerHTML='<div class="lessonbar">'+link('К оглавлению','#course','back','back')+chip('Глава '+N(l.group+1)+' · '+chapters[l.group][0])+'</div>'+
 hero(l.title,l.lead,'УРОК '+N(l.n)+' / '+lessons.length,'',l)+([12,26,30].includes(l.n)?'<div class="geo-extras lesson-extras">'+expeditionCard(l.n)+([12,26].includes(l.n)?blindCard(l.n):'')+'</div>':'')+
 '<div class="geo-lesson-tools"><a class="geo-lesson-review" href="#povtorit" id="lessonReview">'+I('reset')+'<span>Работа над ошибками</span>'+reviewBadge(l.n)+'</a></div>'+
 '<div class="tabs" aria-label="Режим урока">'+btn('Теория','book','active','id="theoryTab" aria-pressed="true"')+btn('Практикум','layer','','id="practiceTab"')+btn('Атлас','map','','id="atlasTab"')+btn('Проверка','check','','id="checkTab" aria-pressed="false"')+btn('Игры','grid','','id="gamesTab" aria-pressed="false"')+'</div><div class="lessonbody"><div id="readingPane"></div><div class="lessonrail">'+
 (l.n===12&&globalThis.geoSteelLesson?'':'<aside class="practi"><div class="eyebrow">'+I('layer')+' '+(l.n===26?'ТРАНСПОРТНАЯ ЛАБОРАТОРИЯ':atlases[l.type]?'ИНТЕРАКТИВНЫЙ АТЛАС':'ИНТЕРАКТИВНЫЙ ПРАКТИКУМ')+'</div><h3>'+esc(l.n===26?'Грузовой диспетчер':l.practice[0])+'</h3><p>'+esc(l.n===26?'Собери маршрут на карте Поволжья и проверь сезон, вместимость, срок и бюджет.':l.n===22?'Выбери поле, культуру и полив. Проверь, переживёт ли посев засуху.':l.practice[1])+'</p>'+
 btn('Открыть практикум','map','solid light','id="openLab"')+ '<small class="labdone" id="labDone" '+(progress.labs[l.n]?'':'hidden')+'>✓ Практикум выполнен</small></aside>'+
 '<aside class="geo-lesson-progress" id="lessonCompletion"></aside>')+'</div></div>'+
 '<nav class="lessonfoot" aria-label="Соседние уроки">'+[[-1,'Предыдущий урок','back'],[1,'Следующий урок','arrow']].map(([d,title,ic])=>{
   const neighbor=lessons[l.n-1+d];
   return '<a class="geo-neighbor" href="'+(neighbor?'#urok-'+neighbor.n:'#course')+'">'+I(ic)+'<span><small>'+title+'</small><b>'+esc(neighbor?.title||'К оглавлению')+'</b></span></a>';
 }).join('')+'</nav>';
 $('#practiceTab').onclick=e=>openLab(l,e.currentTarget);if($('#openLab'))$('#openLab').onclick=$('#practiceTab').onclick;
 $('#atlasTab').onclick=e=>openCourseAtlas(l,e.currentTarget);
 $('#theoryTab').onclick=()=>showPanel(l,'theory');
 $('#checkTab').onclick=()=>showPanel(l,'check');
 $('#gamesTab').onclick=()=>{showPanel(l,'games');$('#gamesTab').scrollIntoView({block:'nearest'});};
 showCompletion(l);
 showPanel(l,tab);
}
function showCompletion(l){
 const card=$('#lessonCompletion');if(!card)return;
 const q=progress.checks[l.n]?.length||0, lab=!!progress.labs[l.n];
 card.innerHTML='<h3>Прогресс урока</h3><div class="geo-step '+(lab?'done':'')+'"><i>'+I(lab?'check':'layer')+'</i><span>Практикум</span><b>'+(lab?'Готово':'Не пройден')+'</b></div><div class="geo-step '+(q===l.quiz.length?'done':'')+'"><i>'+I('check')+'</i><span>Проверка</span><b>'+q+' / '+l.quiz.length+'</b></div>';
}
function renderTheoryDetails(s){return (s.paragraphs||[]).map(t=>'<p>'+esc(t)+'</p>').join('')+(s.bullets?.length?'<ul>'+s.bullets.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'')+
   (s.table?.head?.length?'<div class="table-wrap" role="region" aria-label="'+esc(s.title+': таблица')+'" tabindex="0"><table><thead><tr>'+s.table.head.map(t=>'<th scope="col">'+esc(t)+'</th>').join('')+'</tr></thead><tbody>'+s.table.rows.map(row=>'<tr>'+row.map(t=>'<td>'+esc(t)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'');}
function showPanel(l,which){
 releaseSlides();releaseSlides=()=>{};
 tab=which;
 for(const t of ['theory','check','games']){const b=$('#'+t+'Tab');b.classList.toggle('active',t===which);b.setAttribute('aria-pressed',String(t===which))}
 const p=$('#readingPane');
 if(which==='theory'){
  const chapter=expanded(l.n);
  const sections=chapter?.sections||l.notes.map(([title,text])=>({title,paragraphs:[text]}));
  if(l.n===12&&globalThis.geoSteelLesson){geoSteelLesson(p,sections,renderTheoryDetails,e=>openLab(l,e.currentTarget),e=>openCourseAtlas(l,e.currentTarget));releaseSlides=globalThis.geoSlideDeck?.(p,l)||(()=>{});return;}
  const open=openedSections.get(l.n)||new Set();openedSections.set(l.n,open);
  const fragments=l.body.split(/(?<=[.!?])\s+(?=[А-ЯЁ])/u);
  const short=fragments.length>2&&l.body.length>305?fragments.slice(0,2).join(' '):l.body;
  const more=short===l.body?'':'<details class="geo-overview-more"><summary>Подробнее</summary><p>'+esc(l.body.slice(short.length).trim())+'</p></details>';
  p.innerHTML='<section class="reading theory-lead geo-overview"><div class="eyebrow greenink">КЛЮЧЕВАЯ ИДЕЯ</div><h2>'+esc(l.h)+'</h2><p>'+esc(short)+'</p>'+more+'<div class="geo-flow">'+l.flow.map(([k,d],i)=>'<div><span class="geo-flow-num">'+N(i+1)+'</span><b>'+esc(k)+'</b><small>'+esc(d)+'</small></div>').join('')+'</div></section>'+
  '<section class="geo-read-group"><div class="geo-read-head"><h2>Материалы урока</h2>'+btn('Раскрыть всё','plus','geo-open-all','id="toggleTheory" aria-pressed="false"')+'</div><div class="geo-reading-grid">'+sections.map((s,i)=>'<details class="geo-read-part" id="part-'+i+'" '+(open.has(i)?'open':'')+'><summary><span class="geo-part-num">'+N(i+1)+'</span><span class="geo-part-title">'+esc(s.title)+'</span><span class="geo-part-arrow" aria-hidden="true">+</span></summary><div class="geo-part-copy">'+renderTheoryDetails(s)+'</div></details>').join('')+'</div></section>';
  const all=$$('.geo-read-part',p), toggle=$('#toggleTheory',p);
  const name=()=>{const every=all.every(x=>x.open);toggle.innerHTML=I(every?'minus':'plus')+(every?'Свернуть всё':'Раскрыть всё');toggle.setAttribute('aria-pressed',String(every));};
  name();all.forEach((detail,i)=>detail.ontoggle=()=>{if(detail.open)open.add(i);else open.delete(i);name();});
  toggle.onclick=()=>{const next=!all.every(x=>x.open);all.forEach(x=>x.open=next);name();};
  releaseSlides=globalThis.geoSlideDeck?.(p,l)||(()=>{});
 }else if(which==='games'){
  const d=expanded(l.n);
  const meta=[
   ['truth','ПРАВДА ИЛИ ЛОЖЬ','Проверь, где факт, а где ошибка.',(d?.tf?.length||10)+' утверждений','check','01'],
   ['jeopardy','СВОЯ ИГРА','Выбирай тему и стоимость вопроса.',(d?.jeopardy?.reduce((a,c)=>a+c.questions.length,0)||12)+' вопросов','grid','02'],
   ['trail',l.n===12?'ОТ РУДЫ ДО РЕЛЬСА':'ТЕМАТИЧЕСКАЯ БРОДИЛКА',l.n===12?'Бродилка через карьер, домну, сталеплавильный и прокатный цехи.':'Бросай кубик и отвечай на каждой клетке, куда попадает фишка.','36 клеток · от 20 вопросов','train','03']
  ];
  p.innerHTML='<section class="reading games-cover"><div class="eyebrow greenink">ИГРЫ ПО УРОКУ '+N(l.n)+'</div><h2>Игры по теме</h2><div class="games-shelf">'+meta.map(([mode,title,desc,count,icon,n])=>'<button type="button" class="game-entry game-'+mode+'" data-game="'+mode+'"><span class="game-icon">'+I(icon)+'</span><span class="game-entry-copy"><small>РЕЖИМ '+n+'</small><b>'+esc(title)+'</b><span>'+esc(desc)+'</span><small>'+esc(count)+'</small></span>'+I('arrow')+'</button>').join('')+'</div></section>';
  $$('[data-game]',p).forEach(b=>b.onclick=()=>{
   gameOpener=b;
   const mode=b.dataset.game, title=b.querySelector('b').textContent;
   const key=mode==='trail'?(l.n===26?'railTrail':l.n===12?'steelTrail':'trail'):mode;
   const manual=globalThis.geoBriefs?.extras[key];
   gameDlg.geogameDispose?.();gameDlg.replaceChildren();gameDlg.showModal();
   briefStart(gameDlg,manual,title,l.n,()=>{
    geoGame(l,mode,gameDlg);
    briefHelp(gameDlg,$('.gg-head',gameDlg),manual,title,l.n,$('.gg-exit',gameDlg));
    $('.gg-work',gameDlg)?.focus({preventScroll:true});
   });
  });
 }else{
  p.innerHTML='<section class="reading"><div class="eyebrow greenink">ПРОВЕРКА УРОКА</div><h2>Проверь себя</h2><p>В каждом вопросе выбери вариант и нажми «Проверить ответ». Если ошибся, попробуй ещё раз. Проверка засчитывается, когда все ответы верны.</p><div id="quickQuestions"></div><small id="checkDone" class="labdone" '+(progress.checks[l.n]?.length===l.quiz.length?'':'hidden')+'>✓ Проверка пройдена</small></section>';
  l.quiz.forEach((question,i)=>{
   const box=document.createElement('div');box.className='quick-q';$('#quickQuestions').append(box);
   questionUI(box,question,l.n+i,{review:{lesson:l.n,source:'check'},solved:progress.checks[l.n]?.includes(i),onRight:()=>{
    const set=new Set(progress.checks[l.n]||[]);set.add(i);progress.checks[l.n]=[...set];save();showCompletion(l);
    if(set.size===l.quiz.length)$('#checkDone').hidden=false;
   }});
  });
 }
}
const expeditionDialog=$('#geoExpedition');
let expeditionDispose=()=>{}, expeditionReturn='#course', expeditionOpener=null;
function expeditionCard(chapter=null){
 if(typeof globalThis.geoExpeditionMount!=='function')return '';
 const st=globalThis.geoExpeditionRead(), active=!!st.supplier||st.step>0;
 return '<a class="geox-entry'+(chapter?' lesson-context':'')+'" id="'+(chapter?'lessonExpedition':'courseExpedition')+'" href="#ekspediciya">'+
 '<span class="geox-entry-icon">'+I('train')+'</span><span class="geox-entry-copy"><small>ЭКСПЕДИЦИЯ · УРОКИ 12, 26, 30</small><b>Рельсы для нового участка</b>'+
 (chapter?'':'<span>Один заказ: производство, перевозка и экология.</span>')+'</span><span class="geox-entry-action">'+(st.step===3?'Посмотреть итог':active?'Продолжить':'Открыть')+I('arrow')+'</span></a>';
}
function closeExpedition(){
 if(location.hash!=='#ekspediciya')return;
 history.replaceState(null,'',expeditionReturn);
 route(false);
 requestAnimationFrame(()=>{
  const replacement=expeditionOpener&&$('#'+expeditionOpener);
  if(replacement)replacement.focus({preventScroll:true});else main.focus({preventScroll:true});
 });
}
if(expeditionDialog)expeditionDialog.addEventListener('cancel',e=>{e.preventDefault();closeExpedition();});
const blindDialog=$('#geoBlind');
let blindDispose=()=>{},blindReturn='#course',blindOpener=null;
function blindCard(chapter=null){
 if(typeof globalThis.geoBlindMount!=='function')return '';
 return '<a class="geox-entry gbl-entry'+(chapter?' lesson-context':'')+'" id="'+(chapter?'lessonBlind':'courseBlind')+'" href="#karta-vslepuyu">'+
 '<span class="geox-entry-icon">'+I('loc')+'</span><span class="geox-entry-copy"><small>КАРТОГРАФИЧЕСКАЯ ТРЕНИРОВКА</small><b>Карта вслепую</b>'+
 (chapter?'':'<span>Найди объект на карте без подписей.</span>')+'</span><span class="geox-entry-action">Открыть'+I('arrow')+'</span></a>';
}
function closeBlind(){
 if(location.hash!=='#karta-vslepuyu')return;
 history.replaceState(null,'',blindReturn);route(false);
 requestAnimationFrame(()=>(blindOpener&&$('#'+blindOpener)||main)?.focus({preventScroll:true}));
}
if(blindDialog)blindDialog.addEventListener('cancel',e=>{e.preventDefault();closeBlind();});
const reviewDialog=$('#geoReview');
let reviewDispose=()=>{},reviewMapDispose=()=>{},reviewReturn='#course',reviewOpener=null,reviewTab='theory',reviewTheory=null,reviewLesson=0,inReviewMap=false;
function closeReview(to=null){
 if(location.hash!=='#povtorit')return;
 history.replaceState(null,'',to||reviewReturn);route(false);
 if(to)return;
 if(current&&reviewTab!=='theory')showPanel(current,reviewTab);
 requestAnimationFrame(()=>(reviewOpener&&$('#'+reviewOpener)||main)?.focus({preventScroll:true}));
}
function mountReview(){
 reviewDispose=globalThis.geoReviewMount(reviewDialog,{
  onClose:()=>closeReview(),titleOf:n=>lessons[n-1]?.title||'',initialLesson:reviewLesson,
  onTools:()=>closeReview('#course'),
  onTheory:item=>{reviewTheory=item;reviewReturn='#urok-'+item.lesson;closeReview(reviewReturn);},
  onMap:items=>{
   const targets=items.map(a=>globalThis.geoBlindModel.tasks.find(t=>t.id===a.target)).filter(Boolean);
   if(!targets.length)return;
   reviewDispose();inReviewMap=true;
   reviewDialog.setAttribute('aria-labelledby','geoBlindTitle');
   reviewMapDispose=globalThis.geoBlindMount(reviewDialog,n=>lessons[n-1],{
    reviewItems:targets,onClose:()=>{
     reviewMapDispose();inReviewMap=false;reviewDialog.setAttribute('aria-labelledby','geoReviewTitle');mountReview();
    },
    onReview:(target,ok)=>{const a=items.find(a=>a.target===target.id);if(ok&&a)globalThis.geoReview.resolve(a);}
   })||(()=>{});
   reviewDialog.querySelector('[data-blind="close"]')?.focus({preventScroll:true});
  }
 });
 requestAnimationFrame(()=>reviewDialog.querySelector('h2')?.focus({preventScroll:true}));
}
reviewDialog?.addEventListener('cancel',e=>{
 e.preventDefault();
 if(inReviewMap)reviewDialog.querySelector('[data-blind="close"]')?.click();else closeReview();
});
const legacy={1:2,2:1,4:2,5:5,6:11,7:14};
function route(focus){
 if(dlg.open)dlg.close();
 if(pd.open)pd.close();
 if(gameDlg.open)gameDlg.close();
 if(atlasDialog.open)atlasDialog.close();
 const hash=location.hash;
 if(hash!=='#povtorit'&&reviewDialog?.open){
  reviewDialog.close();reviewDispose();reviewMapDispose();inReviewMap=false;
  reviewDialog.setAttribute('aria-labelledby','geoReviewTitle');
  reviewDispose=reviewMapDispose=()=>{};
 }
 if(hash==='#povtorit'&&reviewDialog&&globalThis.geoReviewMount){
  if(reviewDialog.open)return;
  if(blindDialog?.open){blindDialog.close();blindDispose();blindDispose=()=>{};}
  if(expeditionDialog?.open){expeditionDialog.close();expeditionDispose();expeditionDispose=()=>{};}
  reviewReturn=current?'#urok-'+current.n:'#course';reviewLesson=current?.n||0;reviewTab=tab;
  reviewOpener=document.activeElement?.id||null;
  if(!main.querySelector('.hero'))catalog();
  mountReview();reviewDialog.showModal();return;
 }
 if(hash!=='#karta-vslepuyu'&&blindDialog?.open){blindDialog.close();blindDispose();blindDispose=()=>{};}
 if(hash==='#karta-vslepuyu'&&blindDialog&&globalThis.geoBlindMount){
  if(blindDialog.open)return;
  if(expeditionDialog?.open){expeditionDialog.close();expeditionDispose();expeditionDispose=()=>{};}
  blindReturn=current?'#urok-'+current.n:'#course';
  blindOpener=document.activeElement?.id||null;
  const initialTheme=current?.n===12?'steel':current?.n===26?'transport':'mixed';
  if(!main.querySelector('.hero'))catalog();
  blindDialog.replaceChildren();blindDialog.setAttribute('aria-labelledby','geoBlindTitle');blindDialog.showModal();
  const manual=globalThis.geoBriefs?.extras.blind;
  briefStart(blindDialog,manual,'Карта вслепую',null,()=>{
   blindDispose=globalThis.geoBlindMount(blindDialog,n=>lessons[n-1],{onClose:closeBlind,initialTheme})||(()=>{});
   briefHelp(blindDialog,$('.gbl-top',blindDialog),manual,'Карта вслепую',null,$('.gbl-close',blindDialog));
   $('.gbl-close',blindDialog)?.focus({preventScroll:true});
  },closeBlind);return;
 }
 if(hash==='#ekspediciya'&&expeditionDialog&&globalThis.geoExpeditionMount){
  if(expeditionDialog.open)return;
  expeditionReturn=current?'#urok-'+current.n:'#course';
  expeditionOpener=document.activeElement?.id||null;
  if(!main.querySelector('.hero'))catalog();
  expeditionDialog.replaceChildren();expeditionDialog.setAttribute('aria-labelledby','geoExpeditionTitle');expeditionDialog.showModal();
  const manual=globalThis.geoBriefs?.extras.expedition;
  briefStart(expeditionDialog,manual,'Рельсы для нового участка',null,()=>{
   expeditionDispose=globalThis.geoExpeditionMount(expeditionDialog,n=>lessons[n-1],{onClose:closeExpedition})||(()=>{});
   briefHelp(expeditionDialog,$('.geox-top',expeditionDialog),manual,'Рельсы для нового участка',null,$('.geox-close',expeditionDialog));
   $('.geox-close',expeditionDialog)?.focus({preventScroll:true});
  },closeExpedition);return;
 }
 if(expeditionDialog?.open){expeditionDialog.close();expeditionDispose();expeditionDispose=()=>{};}
 let m=hash.match(/^#urok-(\d+)$/);
 if(!m){
  const old=hash.match(/^#lesson-(\d+)$/);
  const target=old?legacy[old[1]]:null;
  if(target){history.replaceState(null,'','#urok-'+target);m=['',String(target)];}
 }
 const n=m?Number(m[1]):0;tab='theory';
 if(lessons[n-1])lesson(lessons[n-1]);else catalog();
 if(reviewTheory&&reviewTheory.lesson===n){
  const item=reviewTheory;reviewTheory=null;
  const detail=Number.isInteger(item.section)?$$('.steel-reading,.geo-read-part',main)[item.section]:null;
  if(detail){detail.open=true;requestAnimationFrame(()=>{$('summary',detail)?.focus({preventScroll:true});detail.scrollIntoView({block:'start'});});return;}
 }
 window.scrollTo(0,0);if(focus)main.focus({preventScroll:true});
}
addEventListener('hashchange',()=>route(true));
$('#contentsLink').addEventListener('click',()=>{if(location.hash==='#course')window.scrollTo(0,0)});
$('#showProgress').onclick=()=>{
 pd.innerHTML='<div class="progress-head"><div class="eyebrow greenink">ТВОЙ МАРШРУТ</div><h2 id="progressTitle">Мой прогресс</h2>'+
 btn('Закрыть','close','exitlab','id="closeProgress"')+'</div><p><strong>'+total()+' из '+lessons.length+'</strong> уроков пройдено. Урок засчитывается после практикума и проверки.</p><progress value="'+total()+'" max="'+lessons.length+'" aria-label="Уроков пройдено"></progress>'+
 '<ul>'+lessons.map(l=>'<li><a href="#urok-'+l.n+'"><span>'+N(l.n)+' · '+esc(l.title)+'</span><span>'+ (done(l.n)?'✓':progress.labs[l.n]||progress.checks[l.n]?.length?'В работе':'Открыть')+'</span></a></li>').join('')+'</ul><small>Прогресс сохраняется в этом браузере.</small>';
 $('#closeProgress').onclick=()=>pd.close();$$('li a',pd).forEach(a=>a.onclick=()=>pd.close());pd.showModal();
};
function questionUI(box,q,seed,{solved=false,onRight=()=>{},review=null}={}){
 const rotated=q.options.slice(seed%q.options.length).concat(q.options.slice(0,seed%q.options.length));
 const label='q-'+String(questionUI.count=(questionUI.count||0)+1);
 box.innerHTML='<form class="question"><fieldset><legend>'+esc(q.ask)+'</legend><div class="options">'+rotated.map((a,i)=>'<label><input type="radio" name="'+label+'" value="'+i+'"><span>'+esc(a)+'</span></label>').join('')+'</div></fieldset><div class="qaction"><button class="solid" type="submit">'+I('check')+'Проверить ответ</button><p class="feedback" aria-live="polite">'+(solved?'✓ Уже решено. Можно повторить.':'')+'</p></div></form>';
 const form=$('form',box), feed=$('.feedback',box);
 form.onsubmit=e=>{
  e.preventDefault();const choice=$('input:checked',form);
  if(!choice){feed.textContent='Сначала выбери вариант.';return;}
  if(rotated[+choice.value]!==q.good){if(review)globalThis.geoReview?.question(review.lesson,review.source,q.ask,q.options,q.good,q.why);feed.className='feedback wrong';feed.textContent='Пока нет. Посмотри условие и попробуй ещё раз.';return;}
  feed.className='feedback good';feed.textContent='✓ '+q.why;onRight();
 };
}
function complete(l){progress.labs[l.n]=l.n===28?'golden-ring-v1':true;save();if(current?.n===l.n){showCompletion(l);const n=$('#labDone');if(n)n.hidden=false}}
function openLab(l,from){
 opener=from;
 const ring=l.n===28&&typeof globalThis.geoRingPractice==='function';
 const atlas=atlases[l.type], board=boards[l.type], agro=l.n===22&&typeof globalThis.geoAgroPractice==='function', steel=l.n===12&&typeof globalThis.geoSteelPractice==='function', transport=l.n===26&&typeof globalThis.geoTransportPractice==='function';
 const title=steel?'Комбинат на карте':agro?'Агроклиматическая экспедиция':transport?'Грузовой диспетчер':l.practice[0];
 const manual=globalThis.geoBriefs?.lessons[l.n];
 dlg.innerHTML='<div class="studio"><div class="studiohead"><div class="brand"><span class="logo">'+I(atlas?'map':board?'grid':'layer')+'</span><span id="practiceTitle">'+esc(title)+'<small>ПОЛНОЭКРАННЫЙ ПРАКТИКУМ · УРОК '+N(l.n)+'</small></span></div>'+btn('К уроку','close','exitlab','id="exitLab"')+'</div><div id="work"></div></div>';
 $('#exitLab').onclick=()=>dlg.close();
 dlg.setAttribute('aria-labelledby','practiceTitle');dlg.showModal();
 const updateHelp=briefHelp(dlg,$('.studiohead',dlg),manual,title,l.n,$('#exitLab'));
 function workFocus(){
  const target=$('#work h2,#work h3,#work');
  target.tabIndex=-1;target.focus({preventScroll:true});
 }
 function start(){
  if(ring)cleanupMap=globalThis.geoRingPractice($('#work'),l,{onComplete:()=>complete(l)})||(()=>{});
  else if(l.n===28)$('#work').textContent='Не удалось загрузить практикум. Обнови страницу.';
  else if(agro)cleanupMap=globalThis.geoAgroPractice($('#work'),l,{onComplete:()=>complete(l),openPrevious:()=>{
    cleanupMap();cleanupMap=()=>{};
    $('#practiceTitle').firstChild.textContent='Молочное хозяйство';
    const milk=globalThis.geoBriefs?.extras.milk;
    updateHelp(milk,'Молочное хозяйство');
    briefStart(dlg,milk,'Молочное хозяйство',l.n,()=>{caseLab(l,atlas);$('#work').scrollTop=0;workFocus();});
   }})||(()=>{});
  else if(steel)cleanupMap=globalThis.geoSteelPractice($('#work'),l,{onComplete:()=>complete(l)})||(()=>{});
  else if(transport)cleanupMap=globalThis.geoTransportPractice($('#work'),l,{onComplete:()=>complete(l)})||(()=>{});
  else if(l.dossier)caseLab(l,atlas);
  else if(atlas)mapLab(l,atlas);
  else if(board)boardLab(l,board);
  else if(l.type==='cost')costLab(l);
  else stepLab(l);
  workFocus();
 }
 briefStart(dlg,manual,title,l.n,start);
}
dlg.addEventListener('close',()=>{cleanupMap();cleanupMap=()=>{};if(opener?.isConnected)opener.focus();opener=null;});
const mapAttempts=new Map(),caseAttempts=new Map();
function taskSteps(l,container,{noIntro=false,inAtlas=false,state={i:0}}={}){
 let i=state.i;
 function show(){
  if(i>=l.steps.length){
   complete(l);
   container.innerHTML='<div class="result"><div class="eyebrow greenink">'+I('check')+' ПРАКТИКУМ ВЫПОЛНЕН</div><h2>Вывод сделан</h2><p>Результат сохранён. Можно повторить задания или перейти к проверке урока.</p>'+btn('К проверке урока','arrow','solid','id="finishLab"')+btn('Пройти ещё раз','reset','back','id="retryLab"')+'</div>';
   if(inAtlas){$('#finishLab',container).remove();}
   else $('#finishLab',container).onclick=()=>{dlg.close();showPanel(l,'check');$('#checkTab').focus()};
   $('#retryLab',container).onclick=()=>{i=state.i=0;show()};return;
  }
  container.innerHTML='<div class="eyebrow greenink">ШАГ '+(i+1)+' ИЗ '+l.steps.length+'</div>'+
   (noIntro?'':'<h2>'+esc(l.practice[0])+'</h2><p>'+esc(l.practice[1])+'</p>')+
   '<div class="step-question"></div><div class="next-step"></div>';
  questionUI($('.step-question',container),l.steps[i],l.n+i,{review:{lesson:l.n,source:'lab'},onRight:()=>{
   const next=$('.next-step',container);
   if($('button',next))return;
   next.innerHTML=btn(i+1===l.steps.length?'Завершить практикум':'Следующий шаг','arrow','solid');
   $('button',next).onclick=()=>{i++;state.i=i;show();container.tabIndex=-1;container.focus({preventScroll:true})};
  }});
 }
 show();
}
function caseLab(l,atlas){
 cleanupMap();cleanupMap=()=>{};
 renderCase(l,$('#work'),false);
}
function renderCase(l,w,inAtlas){
 const d=l.dossier,order=[0,1,2].map((_,i)=>(i+l.n)%3);
 const state=caseAttempts.get(l.n)||{selected:-1,checked:-1};
 caseAttempts.set(l.n,state);
 const art='./geo-atlas/art/'+N(l.n)+'.webp';
 const banner=inAtlas?'<p class="gmt-case-brief">'+esc(d.brief)+'</p>':
  '<section class="case-banner" style="--case-art:url('+art+')"><span>ПРАКТИКУМ · УЧЕБНАЯ СИТУАЦИЯ</span><h2>'+esc(l.practice[0])+'</h2><p>'+esc(d.brief)+'</p></section>';
 w.innerHTML=(inAtlas?'':'<div class="case-shell">')+banner+
 '<div class="case-layout"><section class="reading case-plans">'+(inAtlas?'':'<div class="eyebrow greenink">СРАВНИ РЕШЕНИЯ</div>')+'<h3>Какой вариант подходит?</h3><div data-case-plans '+(inAtlas?'':'id="casePlans"')+' role="group" aria-label="Варианты решения"></div></section>'+
 '<aside class="reading case-criteria">'+(inAtlas?'':'<div class="eyebrow greenink">УСЛОВИЯ ЗАДАЧИ</div>')+'<h3>Проверь три условия</h3><ol data-case-checks '+(inAtlas?'':'id="caseChecks"')+'></ol><div class="case-buttons">'+btn('Зафиксировать вывод','check','solid','data-case-check '+(inAtlas?'':'id="caseCheck"'))+(inAtlas?'':btn('Открыть атлас','map','back','id="caseMap"'))+'</div><p data-case-feedback '+(inAtlas?'':'id="caseFeedback"')+' class="feedback" aria-live="polite"></p></aside></div>'+(inAtlas?'':'</div>');
 const message=$('[data-case-feedback]',w), submit=$('[data-case-check]',w);
 function draw(){
  const {selected,checked}=state;
  $('[data-case-plans]',w).innerHTML=order.map((idx,i)=>{const a=d.plans[idx];return '<button type="button" class="case-option'+(selected===idx?' selected':'')+'" data-case="'+idx+'" aria-pressed="'+(selected===idx)+'"><span class="case-letter">'+['А','Б','В'][i]+'</span><span><b>'+esc(a[0])+'</b><small>'+esc(a[1])+'</small></span></button>';}).join('');
  $$('[data-case]',w).forEach(b=>b.onclick=()=>{state.selected=Number(b.dataset.case);state.checked=-1;draw();$('[data-case="'+state.selected+'"]',w)?.focus({preventScroll:true});});
  $('[data-case-checks]',w).innerHTML=d.criteria.map((x,i)=>'<li><span class="criterion-dot'+(checked<0?'':d.plans[checked][2][i]==='1'?' met':' unmet')+'">'+(checked<0?N(i+1):d.plans[checked][2][i]==='1'?'✓':'×')+'</span><span>'+esc(x)+(checked<0?'':'<small>'+(d.plans[checked][2][i]==='1'?'Выполнено':'Не выполнено')+'</small>')+'</span></li>').join('');
  submit.disabled=selected<0;
  const ok=checked>=0&&d.plans[checked][2]==='111';
  message.className='feedback '+(checked<0?'':ok?'good':'wrong');
  message.textContent=checked<0?'':ok?'Все условия выполнены. Практикум сохранён.':'Не все условия выполнены. Сверь отмеченные пункты и подбери другой вариант.';
 }
 submit.onclick=()=>{
  if(state.selected<0)return;state.checked=state.selected;draw();
  if(d.plans[state.selected][2]==='111')complete(l);
 };
 const openMap=$('#caseMap',w);
 if(openMap)openMap.onclick=()=>openCourseAtlas(l,openMap,draw);
 draw();
}
function stepLab(l){
 $('#work').innerHTML='<div class="practiceCanvas"><div class="activity-card-model">'+l.flow.map(([name,detail],i)=>'<div><span class="model-badge">'+I(['mount','train','plant'][i])+'</span><div class="eyebrow greenink">ЭТАП '+N(i+1)+'</div><h3>'+esc(name)+'</h3><p>'+esc(detail)+'</p></div>').join('')+'</div><section class="reading solo" id="taskSteps"></section></div>';
 taskSteps(l,$('#taskSteps'));
}
function costLab(l){
 $('#work').innerHTML='<div class="practiceCanvas costCanvas"><section class="reading"><div class="eyebrow greenink">УЧЕБНАЯ МОДЕЛЬ · 100 ИЗДЕЛИЙ</div><h2>Экономика мастерской</h2><p>Добейся рентабельности от 20 % при цене не выше 300 ₽. Постоянные затраты — 12 000 ₽ за партию. Остальное можно менять.</p><div class="sliders">'+
 '<label for="supplies">Сырьё на изделие <output id="out-supplies"></output></label><input id="supplies" type="range" min="60" max="170" value="135" step="5">'+
 '<label for="price">Цена изделия <output id="out-price"></output></label><input id="price" type="range" min="180" max="350" value="260" step="5"></div>'+
 btn('Зафиксировать результат','check','solid','id="commitCost"')+'<p class="feedback" id="costNote" aria-live="polite"></p></section>'+
 '<section class="reading cost-chart"><div class="eyebrow greenink">ЖИВОЙ РАСЧЁТ</div><h2>Деньги партии</h2><div id="metrics"></div><small>Рентабельность = (выручка − затраты) ÷ затраты × 100 %</small></section></div>';
 const r=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
 const supply=$('#supplies'), price=$('#price');
 function update(){const c=12000+100*Number(supply.value), income=100*Number(price.value), p=(income-c)/c*100;
  $('#out-supplies').value=r(supply.value);$('#out-price').value=r(price.value);
  const max=Math.max(c,income);$('#metrics').innerHTML=[['Себестоимость единицы',r(c/100),null],['Затраты',r(c),c/max],['Выручка',r(income),income/max],['Рентабельность',p.toFixed(1).replace('.',',')+' %',null]].map(([h,v,b])=>'<div class="metric"><span>'+h+'</span><b>'+v+'</b>'+(b==null?'':'<i style="--share:'+b*100+'%"></i>')+'</div>').join('');
  return p>=20-1e-8&&Number(price.value)<=300;
 }
 supply.oninput=price.oninput=()=>{update();$('#costNote').textContent=''};update();
 $('#commitCost').onclick=()=>{const ok=update(), note=$('#costNote');note.className='feedback '+(ok?'good':'wrong');note.textContent=ok?'✓ Цель выполнена. Результат сохранён.':'Пока не выполнено одно из условий. Проверь цену и рентабельность.';if(ok)complete(l)};
}
function boardLab(l,board){
 const raw=progress.boards[l.n];
 let solved=new Set(Array.isArray(raw)?raw:[]), selected=null;
 $('#work').innerHTML='<div class="practiceCanvas boardCanvas"><section class="reading"><div class="eyebrow greenink">ОБОБЩАЮЩЕЕ ПОВТОРЕНИЕ</div><h2>'+esc(l.practice[0])+'</h2><p>'+esc(l.practice[1])+'</p><div id="boardGrid"></div><p class="boardtotal" aria-live="polite" id="boardTotal"></p></section><section class="reading solo" id="boardPanel" aria-label="Вопрос игры"></section></div>';
 function draw(){
  $('#boardGrid').innerHTML=board.map(([name,qs],r)=>'<div class="boardrow"><b>'+esc(name)+'</b>'+qs.map((_,c)=>btn(solved.has(r+':'+c)?'✓ '+[100,300,500][c]:String([100,300,500][c]),'','boardtile '+(solved.has(r+':'+c)?'solved':''),'data-tile="'+r+':'+c+'" aria-label="'+esc(name+', '+[100,300,500][c]+' очков'+(solved.has(r+':'+c)?', решено':''))+'" aria-pressed="'+(selected===r+':'+c)+'"')).join('')+'</div>').join('');
  const ok=board.every((_,r)=>[...solved].filter(s=>s.startsWith(r+':')).length>=2);
  const pts=[...solved].reduce((a,s)=>a+([100,300,500][+s.split(':')[1]]||0),0);
  $('#boardTotal').textContent=pts+' очков · '+solved.size+'/12 клеток'+(ok?' · ✓ Практикум выполнен':'');
  if(ok)complete(l);
  $$('.boardtile').forEach(b=>b.onclick=()=>{selected=b.dataset.tile;$$('.boardtile').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));ask();const panel=$('#boardPanel');if(matchMedia('(max-width:760px)').matches)panel.scrollIntoView({block:'nearest'});panel.tabIndex=-1;panel.focus({preventScroll:true});});
 }
 function ask(){
  const p=$('#boardPanel');
  if(!selected){p.innerHTML='<div class="eyebrow greenink">'+I('grid')+' ИГРОВОЕ ПОЛЕ</div><h2>Выбери клетку</h2><p>За правильный ответ начисляются очки один раз. К пройденной клетке можно вернуться.</p>';return;}
  const [r,c]=selected.split(':').map(Number), id=selected;
  p.innerHTML='<div class="eyebrow greenink">'+esc(board[r][0])+' · '+[100,300,500][c]+' ОЧКОВ</div><div class="board-question"></div>';
  questionUI($('.board-question',p),board[r][1][c],r+c,{solved:solved.has(id),onRight:()=>{solved.add(id);progress.boards[l.n]=[...solved];save();draw();}});
 }
 draw();ask();
}
function mapLayers(l){return globalThis.geoAtlasLayers?.[l.n]||[];}
function mountCourseMap(host,l,options={}){
 if(typeof globalThis.geoAtlasV2!=='function'){
  host.innerHTML='<p class="atlas-retry">Не удалось загрузить атлас. Обнови страницу и попробуй снова.</p>';
  return ()=>{};
 }
 return globalThis.geoAtlasV2(host,l,mapLayers(l),{...((l.n>=31&&l.n<=36)?{fitActive:true}:{}),...options});
}
const dedicatedMapLabs={12:'Комбинат на карте',22:'Агроклиматическая экспедиция',26:'Грузовой диспетчер',28:'Туристический маршрут'};
function atlasTaskTray(l,{expanded=false,forceCase=false,onPractice}={}){
 const label=forceCase&&l.n===22?'Молочное хозяйство':dedicatedMapLabs[l.n]||l.practice[0];
 const e=document.createElement('details');e.className='geo-map-tray';
 e.open=expanded;
 e.innerHTML='<summary><span class="gmt-icon">'+I('book')+'</span><span class="gmt-summary"><span>Задания практикума</span><b>'+esc(label)+'</b></span><span class="gmt-action"><span class="gmt-expand">Развернуть ▾</span><span class="gmt-collapse">Свернуть ▴</span></span></summary><div class="gmt-body"></div>';
 const body=$('.gmt-body',e);
 if(forceCase||(!dedicatedMapLabs[l.n]&&l.dossier)){renderCase(l,body,true);}
 else if(!dedicatedMapLabs[l.n]&&atlases[l.type]&&l.steps.length){
  const state=mapAttempts.get(l.n)||{i:0};mapAttempts.set(l.n,state);
  taskSteps(l,body,{inAtlas:true,noIntro:true,state});
 }else{
  const manual=globalThis.geoBriefs?.lessons[l.n], combined=Boolean(dedicatedMapLabs[l.n]);
  body.innerHTML='<div class="gmt-mission"><p>'+esc(manual?.goal||l.practice[1])+'</p><p class="gmt-conclusion">'+(combined?'В практикуме есть своя рабочая карта и управление заданием.':'Практикум выполняется на отдельном рабочем экране.')+'</p>'+
   btn(combined?'Открыть практикум с картой':'Открыть практикум','arrow','solid','data-map-open-practice')+'</div>';
  $('[data-map-open-practice]',body).onclick=()=>onPractice?.();
 }
 return e;
}
function mapLab(l){
 cleanupMap();cleanupMap=()=>{};
 $('#work').innerHTML='<div class="gmt-practice-shell"><div class="gmt-map-scroll"><div class="geo-atlas-in-practice" id="practiceAtlasMount"></div></div></div>';
 const shell=$('.gmt-practice-shell');
 shell.prepend(atlasTaskTray(l,{expanded:true}));
 cleanupMap=mountCourseMap($('#practiceAtlasMount'),l,{editorial:true})||(()=>{});
}
let atlasDisposer=()=>{},atlasOpener=null,atlasAfter=null,atlasNext=null;
function openCourseAtlas(l,from,onReturn=null){
 atlasOpener=from;atlasAfter=onReturn;atlasNext=null;
 atlasDialog.innerHTML='<div class="course-atlas-shell"><div class="course-atlas-bar"><div class="course-atlas-caption">'+I('map')+'<div><h2 id="courseAtlasTitle">Единый атлас</h2></div></div>'+
  '<label class="course-atlas-menu"><span>Урок</span><select id="atlasLessonSelect">'+lessons.map(x=>'<option value="'+x.n+'" '+(x.n===l.n?'selected':'')+'>'+N(x.n)+' · '+esc(x.title)+'</option>').join('')+'</select></label>'+
  btn('Закрыть','close','exitlab','id="atlasClose"')+'</div><div id="atlasPracticeSlot"></div><details class="gf-atlas"><summary>Как пользоваться атласом</summary><p>Весь мир открывается целиком: север сверху, юг снизу. Выбери урок и тематический слой, затем нажми «К теме», чтобы приблизить его объекты. Нажми метку, чтобы прочитать описание, а для деталей приблизь карту. В «Настройках карты» можно включать и выключать рельеф, города и водоёмы независимо от темы. Линии со словом «схема» показывают связи, не точную трассу.</p></details><div class="course-atlas-body" id="courseAtlasMount"></div></div>';
 const select=$('#atlasLessonSelect'),host=$('#courseAtlasMount'),slot=$('#atlasPracticeSlot');
 select.disabled=Boolean(onReturn);
 const show=(a)=>{
  const keep=slot.firstElementChild?.open;
  atlasDisposer();host.replaceChildren();
  slot.replaceChildren(atlasTaskTray(a,{expanded:keep??Boolean(onReturn||(!dedicatedMapLabs[a.n]&&atlases[a.type]&&!a.dossier)),forceCase:Boolean(onReturn&&a.n===l.n),onPractice:()=>{
   atlasNext=a;atlasDialog.close();
  }}));
  atlasDisposer=mountCourseMap(host,a,{editorial:true,worldAtStart:!onReturn,fitActive:true})||(()=>{});
 };
 select.onchange=()=>{const a=lessons[Number(select.value)-1];if(a)show(a);};
 $('#atlasClose').onclick=()=>atlasDialog.close();
 atlasDialog.showModal();show(l);
}
atlasDialog.addEventListener('close',()=>{
 if(atlasDialog.open)return;atlasDisposer();atlasDisposer=()=>{};
 const next=atlasNext,from=atlasOpener,after=atlasAfter;
 atlasNext=atlasOpener=atlasAfter=null;
 if(next){
  if(current?.n!==next.n){history.pushState(null,'','#urok-'+next.n);route(false);openLab(next,$('#atlasTab'));}
  else openLab(next,from);
  return;
 }
 after?.();if(from?.isConnected)from.focus();
});
route(false);

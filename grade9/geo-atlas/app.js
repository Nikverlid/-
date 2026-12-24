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
gameDlg.addEventListener('close',()=>{if(gameOpener?.isConnected)gameOpener.focus();gameOpener=null});
let current=null, group=0, search='', tab='theory', opener=null, cleanupMap=()=>{};
const key='school.geo9.atlas.lessons.1';
let progress={last:0,labs:{},checks:{},boards:{}};
try{const p=JSON.parse(localStorage.getItem(key));if(p&&typeof p==='object'){progress={last:Number.isInteger(p.last)&&lessons[p.last-1]?p.last:0,labs:p.labs||{},checks:p.checks||{},boards:p.boards||{}}}}catch{}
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
const norm=s=>s.toLocaleLowerCase('ru').replaceAll('ё','е').trim();
function rows(){
 const g=chapters[group];
 const query=norm(search);
 const list=query?lessons.filter(l=>norm(l.title+' '+l.lead+' '+l.body+' '+l.notes.flat().join(' ')+' '+(expanded(l.n)?.sections.map(x=>[x.title,...(x.paragraphs||[]),...(x.bullets||[])].join(' ')).join(' ')||'')+' '+(atlases[l.type]?.points.map(p=>p[0]).join(' ')||'')).includes(query)):lessons.filter(l=>l.group===group);
 $('#lessonList').innerHTML='<div class="sectionhead"><div><div class="eyebrow greenink">'+(query?'ПОИСК':'ГЛАВА '+N(group+1))+'</div><h3>'+esc(query?'Результаты поиска':g[0])+'</h3></div>'+chip(query?'Найдено: '+list.length:'Уроки '+N(g[2])+'–'+N(g[3]))+'</div>'+
 (list.length?'<div class="rowgrid lesson-cards">'+list.map(l=>'<a href="#urok-'+l.n+'" class="row lesson-card chapter-tone-'+l.group+'"><div class="lesson-card-art"><img alt="" src="./geo-atlas'+artStem(l.n)+'" loading="lazy" decoding="async" width="420" height="217"></div><span class="lesson-card-copy"><span class="num">УРОК '+N(l.n)+(done(l.n)?' · ПРОЙДЕН':'')+(l.materialNo?' · МАТЕРИАЛ № '+esc(l.materialNo):'')+'</span><b>'+esc(l.title)+'</b><small>'+esc(l.lead)+'</small></span><span class="card-next">'+I('arrow')+'</span></a>').join('')+'</div>':'<p class="empty">Ничего не нашлось. Попробуй «нефть», «сталь» или «газ».</p>');
}
function catalog(){
 current=null;document.body.className='catalog';document.title='География · Школьный портал';
 const last=lessons[progress.last-1];
 main.innerHTML=hero('География России','Смотри на карту, сравнивай регионы и разбирайся, почему города и заводы растут именно здесь.','ГЕОГРАФИЯ · ОГЛАВЛЕНИЕ',link(last?'Продолжить'+': урок '+N(last.n):'Начать первый урок','#urok-'+(last?.n||1),'arrow','solid light')+btn('Единый атлас','map','ui-button atlas-launch','id="browseAtlas"'))+
 '<div class="catalogtools"><div><div class="eyebrow greenink">ТВОЙ МАРШРУТ ПО КУРСУ</div><h2>Главы и уроки</h2></div><label class="search">'+I('search')+'<input id="findLesson" type="search" autocomplete="off" placeholder="Найти урок или регион" aria-label="Найти урок или регион"></label></div>'+
 '<div class="chaptergrid" aria-label="Главы курса">'+chapters.map((c,i)=>'<button type="button" class="chapter '+(i===group?'selected':'')+'" data-group="'+i+'" aria-pressed="'+(i===group)+'"><span class="chaptericon">'+I(c[1])+'</span><span class="index">'+N(i+1)+'</span><b>'+esc(c[0])+'</b><small>'+(c[3]-c[2]+1)+' '+(c[3]-c[2]===1||c[3]-c[2]===2||c[3]-c[2]===3?'урока':'уроков')+'</small></button>').join('')+'</div><section id="lessonList" class="sectioncard" aria-live="polite"></section>';
 $('#browseAtlas').onclick=e=>openCourseAtlas(last||lessons[0],e.currentTarget);
 const input=$('#findLesson');input.value=search;input.oninput=()=>{search=input.value;rows()};
 $$('.chapter').forEach(b=>b.onclick=()=>{group=+b.dataset.group;search='';input.value='';$$('.chapter').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b));});rows()});
 rows();
}
function lesson(l){
 current=l;group=l.group;search='';progress.last=l.n;save();
 document.body.className=l.n===12&&globalThis.geoSteelLesson?'lesson steel-lesson-page':'lesson';document.title=l.title+' · География';
 main.innerHTML='<div class="lessonbar">'+link('К оглавлению','#course','back','back')+chip('Глава '+N(l.group+1)+' · '+chapters[l.group][0])+'</div>'+
 hero(l.title,l.lead,'УРОК '+N(l.n)+(l.materialNo?' · МАТЕРИАЛ № '+l.materialNo:' · ГЛАВА '+N(l.group+1)),'',l)+
 '<div class="tabs" aria-label="Режим урока">'+btn('Теория','book','active','id="theoryTab" aria-pressed="true"')+btn('Практикум','layer','','id="practiceTab"')+btn('Атлас','map','','id="atlasTab"')+btn('Проверка','check','','id="checkTab" aria-pressed="false"')+btn('Игры','grid','','id="gamesTab" aria-pressed="false"')+'</div><div class="lessonbody"><div id="readingPane"></div><div class="lessonrail">'+
 (l.n===12&&globalThis.geoSteelLesson?'':'<aside class="practi"><div class="eyebrow">'+I('layer')+' '+(l.n===26?'ТРАНСПОРТНАЯ ЛАБОРАТОРИЯ':atlases[l.type]?'ИНТЕРАКТИВНЫЙ АТЛАС':'ИНТЕРАКТИВНЫЙ ПРАКТИКУМ')+'</div><h3>'+esc(l.n===26?'Грузовой диспетчер':l.practice[0])+'</h3><p>'+esc(l.n===26?'Собери маршрут на карте Поволжья и проверь сезон, вместимость, срок и бюджет.':l.practice[1])+'</p>'+
 btn('Открыть практикум','map','solid light','id="openLab"')+'<small class="labdone" id="labDone" '+(progress.labs[l.n]?'':'hidden')+'>✓ Практикум выполнен</small></aside><aside class="gameAccess"><div class="eyebrow greenink">'+I('grid')+' ЗАКРЕПЛЕНИЕ</div><h3>Три игры по уроку</h3><p>Быстрый раунд, очки за сложность и маршрут из 36 клеток.</p>'+btn('Выбрать игру','grid','gameSideButton','id="gameShortcut"')+'</aside>')+'</div></div>'+
 '<nav class="lessonfoot" aria-label="Соседние уроки">'+link(l.n>1?'Урок '+N(l.n-1)+' · Назад':'Оглавление',l.n>1?'#urok-'+(l.n-1):'#course','back','back')+
 link(l.n<lessons.length?'Урок '+N(l.n+1)+' · Дальше':'К оглавлению',l.n<lessons.length?'#urok-'+(l.n+1):'#course','arrow','back')+'</nav>';
 $('#practiceTab').onclick=e=>openLab(l,e.currentTarget);if($('#openLab'))$('#openLab').onclick=$('#practiceTab').onclick;
 $('#atlasTab').onclick=e=>openCourseAtlas(l,e.currentTarget);
 $('#theoryTab').onclick=()=>showPanel(l,'theory');
 $('#checkTab').onclick=()=>showPanel(l,'check');
 $('#gamesTab').onclick=()=>{showPanel(l,'games');$('#gamesTab').scrollIntoView({block:'nearest'});};if($('#gameShortcut'))$('#gameShortcut').onclick=$('#gamesTab').onclick;
 showPanel(l,tab);
}
function renderTheoryDetails(s){return (s.paragraphs||[]).map(t=>'<p>'+esc(t)+'</p>').join('')+(s.bullets?.length?'<ul>'+s.bullets.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'')+
   (s.table?.head?.length?'<div class="table-wrap" role="region" aria-label="'+esc(s.title+': таблица')+'" tabindex="0"><table><thead><tr>'+s.table.head.map(t=>'<th scope="col">'+esc(t)+'</th>').join('')+'</tr></thead><tbody>'+s.table.rows.map(row=>'<tr>'+row.map(t=>'<td>'+esc(t)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'');}
function showPanel(l,which){
 tab=which;
 for(const t of ['theory','check','games']){const b=$('#'+t+'Tab');b.classList.toggle('active',t===which);b.setAttribute('aria-pressed',String(t===which))}
 const p=$('#readingPane');
 if(which==='theory'){
  const chapter=expanded(l.n);
  const sections=chapter?.sections||l.notes.map(([title,text])=>({title,paragraphs:[text]}));
  if(l.n===12&&globalThis.geoSteelLesson){geoSteelLesson(p,sections,renderTheoryDetails,e=>openLab(l,e.currentTarget),e=>openCourseAtlas(l,e.currentTarget));return;}
  p.innerHTML='<section class="reading theory-lead"><div class="eyebrow greenink">САМОЕ ВАЖНОЕ</div><h2>'+esc(l.h)+'</h2><p>'+esc(l.body)+'</p><div class="flow">'+l.flow.map(([k,d],i)=>(i?I('arrow'):'')+'<div>'+I(['mount','train','plant'][i])+'<b>'+esc(k)+'</b><small>'+esc(d)+'</small></div>').join('')+'</div></section>'+
  '<nav class="lesson-index" aria-label="Содержание урока"><div class="eyebrow greenink">'+I('book')+' СОДЕРЖАНИЕ УРОКА</div><div class="lesson-index-links">'+sections.map((s,i)=>btn(s.title,'','index-link','data-part="'+i+'"')).join('')+'</div></nav>'+
  '<div class="full-theory chapter-tone-'+l.group+'">'+sections.map((s,i)=>'<section class="reading theory-section" id="part-'+i+'"><div class="section-marker" aria-hidden="true">'+N(i+1)+'</div><div class="section-copy"><h2 tabindex="-1">'+esc(s.title)+'</h2>'+
   renderTheoryDetails(s)+
   '</div></section>').join('')+'</div>';
  $$('.index-link',p).forEach(b=>b.onclick=()=>{const section=$('#part-'+b.dataset.part);section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});$('h2',section).focus({preventScroll:true});});
 }else if(which==='games'){
  const d=expanded(l.n);
  const meta=[
   ['truth','ПРАВДА ИЛИ ЛОЖЬ','Проверь, где факт, а где ошибка.',(d?.tf?.length||10)+' утверждений','check','01'],
   ['jeopardy','СВОЯ ИГРА','Выбирай тему и стоимость вопроса.',(d?.jeopardy?.reduce((a,c)=>a+c.questions.length,0)||12)+' вопросов','grid','02'],
   ['trail','ТЕМАТИЧЕСКАЯ БРОДИЛКА','Бросай кубик и отвечай на каждой клетке, куда попадает фишка.','36 клеток · от 20 вопросов','train','03']
  ];
  p.innerHTML='<section class="reading games-cover"><div class="eyebrow greenink">ИГРЫ ПО УРОКУ '+N(l.n)+'</div><h2>Закрепи тему в игре</h2><p>Три разных режима. Практикум остаётся отдельной частью урока.</p><div class="games-shelf">'+meta.map(([mode,title,desc,count,icon,n])=>'<button type="button" class="game-entry game-'+mode+'" data-game="'+mode+'"><span class="game-icon">'+I(icon)+'</span><span class="game-entry-copy"><small>РЕЖИМ '+n+'</small><b>'+esc(title)+'</b><span>'+esc(desc)+'</span><small>'+esc(count)+'</small></span>'+I('arrow')+'</button>').join('')+'</div></section>';
  $$('[data-game]',p).forEach(b=>b.onclick=()=>{gameOpener=b;geoGame(l,b.dataset.game,gameDlg);gameDlg.showModal();gameDlg.querySelector('.gg-work')?.focus({preventScroll:true});});
 }else{
  p.innerHTML='<section class="reading"><div class="eyebrow greenink">ПРОВЕРКА УРОКА</div><h2>Проверь себя</h2><p>Короткие вопросы с объяснениями после ответа.</p><div id="quickQuestions"></div><small id="checkDone" class="labdone" '+(progress.checks[l.n]?.length===l.quiz.length?'':'hidden')+'>✓ Проверка пройдена</small></section>';
  l.quiz.forEach((question,i)=>{
   const box=document.createElement('div');box.className='quick-q';$('#quickQuestions').append(box);
   questionUI(box,question,l.n+i,{solved:progress.checks[l.n]?.includes(i),onRight:()=>{
    const set=new Set(progress.checks[l.n]||[]);set.add(i);progress.checks[l.n]=[...set];save();
    if(set.size===l.quiz.length)$('#checkDone').hidden=false;
   }});
  });
 }
}
const legacy={1:2,2:1,4:2,5:5,6:11,7:14};
function route(focus){
 if(dlg.open)dlg.close();
 if(gameDlg.open)gameDlg.close();
 if(atlasDialog.open)atlasDialog.close();
 const hash=location.hash;
 let m=hash.match(/^#urok-(\d+)$/);
 if(!m){
  const old=hash.match(/^#lesson-(\d+)$/);
  const target=old?legacy[old[1]]:null;
  if(target){history.replaceState(null,'','#urok-'+target);m=['',String(target)];}
 }
 const n=m?Number(m[1]):0;tab='theory';
 if(lessons[n-1])lesson(lessons[n-1]);else catalog();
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
function questionUI(box,q,seed,{solved=false,onRight=()=>{}}={}){
 const rotated=q.options.slice(seed%q.options.length).concat(q.options.slice(0,seed%q.options.length));
 const label='q-'+String(questionUI.count=(questionUI.count||0)+1);
 box.innerHTML='<form class="question"><fieldset><legend>'+esc(q.ask)+'</legend><div class="options">'+rotated.map((a,i)=>'<label><input type="radio" name="'+label+'" value="'+i+'"><span>'+esc(a)+'</span></label>').join('')+'</div></fieldset><div class="qaction"><button class="solid" type="submit">'+I('check')+'Проверить ответ</button><p class="feedback" aria-live="polite">'+(solved?'✓ Уже решено. Можно повторить.':'')+'</p></div></form>';
 const form=$('form',box), feed=$('.feedback',box);
 form.onsubmit=e=>{
  e.preventDefault();const choice=$('input:checked',form);
  if(!choice){feed.textContent='Сначала выбери вариант.';return;}
  if(rotated[+choice.value]!==q.good){feed.className='feedback wrong';feed.textContent='Пока нет. Посмотри условие и попробуй ещё раз.';return;}
  feed.className='feedback good';feed.textContent='✓ '+q.why;onRight();
 };
}
function complete(l){progress.labs[l.n]=true;save();const n=$('#labDone');if(n)n.hidden=false}
function openLab(l,from){
 opener=from;
 const atlas=atlases[l.type], board=boards[l.type], steel=l.n===12&&typeof globalThis.geoSteelPractice==='function', transport=l.n===26&&typeof globalThis.geoTransportPractice==='function';
 dlg.innerHTML='<div class="studio"><div class="studiohead"><div class="brand"><span class="logo">'+I(atlas?'map':board?'grid':'layer')+'</span><span id="practiceTitle">'+esc(steel?'Комбинат на карте':transport?'Грузовой диспетчер':l.practice[0])+'<small>ПОЛНОЭКРАННЫЙ ПРАКТИКУМ · УРОК '+N(l.n)+'</small></span></div>'+btn('К уроку','close','exitlab','id="exitLab"')+'</div><div id="work"></div></div>';
 $('#exitLab').onclick=()=>dlg.close();
 dlg.showModal();
 if(steel)cleanupMap=globalThis.geoSteelPractice($('#work'),l,{onComplete:()=>complete(l)})||(()=>{});else if(transport)cleanupMap=globalThis.geoTransportPractice($('#work'),l,{onComplete:()=>complete(l)})||(()=>{});else if(l.dossier)caseLab(l,atlas);else if(atlas)mapLab(l,atlas);else if(board)boardLab(l,board);else if(l.type==='cost')costLab(l);else stepLab(l);
}
dlg.addEventListener('close',()=>{cleanupMap();cleanupMap=()=>{};if(opener?.isConnected)opener.focus();opener=null;});
function taskSteps(l,container,{noIntro=false}={}){
 let i=0;
 function show(){
  if(i>=l.steps.length){
   complete(l);
   container.innerHTML='<div class="result"><div class="eyebrow greenink">'+I('check')+' ПРАКТИКУМ ВЫПОЛНЕН</div><h2>Вывод сделан</h2><p>Результат сохранён. Можно повторить задания или перейти к проверке урока.</p>'+btn('К проверке урока','arrow','solid','id="finishLab"')+btn('Пройти ещё раз','reset','back','id="retryLab"')+'</div>';
   $('#finishLab').onclick=()=>{dlg.close();showPanel(l,'check');$('#checkTab').focus()};
   $('#retryLab').onclick=()=>{i=0;show()};return;
  }
  container.innerHTML='<div class="eyebrow greenink">ШАГ '+(i+1)+' ИЗ '+l.steps.length+'</div>'+
   (noIntro?'':'<h2>'+esc(l.practice[0])+'</h2><p>'+esc(l.practice[1])+'</p>')+
   '<div class="step-question"></div><div class="next-step"></div>';
  questionUI($('.step-question',container),l.steps[i],l.n+i,{onRight:()=>{
   const next=$('.next-step',container);
   if($('button',next))return;
   next.innerHTML=btn(i+1===l.steps.length?'Завершить практикум':'Следующий шаг','arrow','solid');
   $('button',next).onclick=()=>{i++;show();container.tabIndex=-1;container.focus({preventScroll:true})};
  }});
 }
 show();
}
function caseLab(l,atlas){
 cleanupMap();cleanupMap=()=>{};
 const d=l.dossier,w=$('#work'), order=[0,1,2].map((_,i)=>(i+l.n)%3);
 let selected=-1,checked=-1;
 const art='./geo-atlas/art/'+N(l.n)+'.webp';
 w.innerHTML='<div class="case-shell"><section class="case-banner" style="--case-art:url('+art+')"><span>ПРАКТИКУМ · УЧЕБНАЯ СИТУАЦИЯ</span><h2>'+esc(l.practice[0])+'</h2><p>'+esc(d.brief)+'</p></section>'+
 '<div class="case-layout"><section class="reading case-plans"><div class="eyebrow greenink">СРАВНИ РЕШЕНИЯ</div><h3>Какой вариант подходит?</h3><div id="casePlans" role="group" aria-label="Варианты решения"></div></section>'+
 '<aside class="reading case-criteria"><div class="eyebrow greenink">УСЛОВИЯ ЗАДАЧИ</div><h3>Проверь три условия</h3><ol id="caseChecks"></ol><div class="case-buttons">'+btn('Зафиксировать вывод','check','solid','id="caseCheck" disabled')+btn('Открыть атлас','map','back','id="caseMap"')+'</div><p id="caseFeedback" class="feedback" aria-live="polite"></p></aside></div></div>';
 const message=$('#caseFeedback'), submit=$('#caseCheck');
 function draw(){
  $('#casePlans').innerHTML=order.map((idx,i)=>{const a=d.plans[idx];return '<button type="button" class="case-option'+(selected===idx?' selected':'')+'" data-case="'+idx+'" aria-pressed="'+(selected===idx)+'"><span class="case-letter">'+['А','Б','В'][i]+'</span><span><b>'+esc(a[0])+'</b><small>'+esc(a[1])+'</small></span></button>';}).join('');
  $$('[data-case]',w).forEach(b=>b.onclick=()=>{selected=Number(b.dataset.case);checked=-1;submit.disabled=false;message.textContent='';draw();$('[data-case="'+selected+'"]',w)?.focus({preventScroll:true});});
  $('#caseChecks').innerHTML=d.criteria.map((x,i)=>'<li><span class="criterion-dot'+(checked<0?'':d.plans[checked][2][i]==='1'?' met':' unmet')+'">'+(checked<0?N(i+1):d.plans[checked][2][i]==='1'?'✓':'×')+'</span><span>'+esc(x)+(checked<0?'':'<small>'+(d.plans[checked][2][i]==='1'?'Выполнено':'Не выполнено')+'</small>')+'</span></li>').join('');
 }
 submit.onclick=()=>{
  if(selected<0)return;checked=selected;draw();
  const ok=d.plans[selected][2]==='111';
  message.className='feedback '+(ok?'good':'wrong');
  message.textContent=ok?'Все условия выполнены. Практикум сохранён.':'Не все условия выполнены. Сверь отмеченные пункты и подбери другой вариант.';
  if(ok)complete(l);
 };
 const openMap=$('#caseMap');
 if(openMap)openMap.onclick=()=>{mapLab(l,atlas);const b=document.createElement('button');b.type='button';b.className='case-return';b.textContent='К разбору решений';b.onclick=()=>caseLab(l,atlas);$('.studiohead',dlg).insertBefore(b,$('#exitLab'));b.focus();};
 $('.case-return',dlg)?.remove();draw();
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
function mountCourseMap(host,l){
 if(typeof globalThis.geoAtlasV2!=='function'){
  host.innerHTML='<p class="atlas-retry">Не удалось загрузить атлас. Обнови страницу и попробуй снова.</p>';
  return ()=>{};
 }
 return globalThis.geoAtlasV2(host,l,mapLayers(l),{});
}
function mapLab(l){
 cleanupMap();cleanupMap=()=>{};
 $('#work').innerHTML='<div class="geo-atlas-in-practice" id="practiceAtlasMount"></div><details class="atlas-practice-task" id="atlasPracticeTask"><summary>Задания к карте · '+esc(l.practice[0])+'</summary><section class="reading solo" id="mapTask"></section></details>';
 cleanupMap=mountCourseMap($('#practiceAtlasMount'),l)||(()=>{});
 taskSteps(l,$('#mapTask'),{noIntro:true});
 const group=$('#atlasPracticeTask');
 group.addEventListener('toggle',()=>{if(group.open)group.scrollIntoView({block:'start'});});
}
let atlasDisposer=()=>{},atlasOpener=null;
function openCourseAtlas(l,from){
 atlasOpener=from;
 atlasDialog.innerHTML='<div class="course-atlas-shell"><div class="course-atlas-bar"><div class="course-atlas-caption">'+I('map')+'<div><h2 id="courseAtlasTitle">Единый школьный атлас</h2><p>Карта России · слои уроков</p></div></div>'+
  '<label class="course-atlas-menu"><span>Урок</span><select id="atlasLessonSelect">'+lessons.map(x=>'<option value="'+x.n+'" '+(x.n===l.n?'selected':'')+'>'+N(x.n)+' · '+esc(x.title)+'</option>').join('')+'</select></label>'+
  btn('Закрыть','close','exitlab','id="atlasClose"')+'</div><div class="course-atlas-body" id="courseAtlasMount"></div></div>';
 const select=$('#atlasLessonSelect'),host=$('#courseAtlasMount');
 const show=(a)=>{atlasDisposer();host.replaceChildren();atlasDisposer=mountCourseMap(host,a)||(()=>{});};
 select.onchange=()=>{const a=lessons[Number(select.value)-1];if(a)show(a);};
 $('#atlasClose').onclick=()=>atlasDialog.close();
 atlasDialog.showModal();show(l);
}
atlasDialog.addEventListener('close',()=>{if(atlasDialog.open)return;atlasDisposer();atlasDisposer=()=>{};if(atlasOpener?.isConnected)atlasOpener.focus();atlasOpener=null;});
route(false);

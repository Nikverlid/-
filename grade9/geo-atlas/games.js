/* Geography game studio. Intentionally isolated from practice and lesson state. */
function geoGame(l,mode,dlg){
 'use strict';
 const content=geoExpanded.find(item=>item.n===l.n);
 if(!content) throw new Error('No game data for lesson '+l.n);
 const titles={truth:'Правда или ложь',jeopardy:'Своя игра',trail:'Тематическая бродилка'};
 if(!(mode in titles)) throw new Error('Unknown geography game mode');
 if(dlg.geogameDispose)dlg.geogameDispose();
 const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const q=(sel,r=dlg)=>r.querySelector(sel);
 const qa=(sel,r=dlg)=>[...r.querySelectorAll(sel)];
 const digits=n=>String(n).padStart(2,'0');
 const shuffled=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const icon=(name,size=22)=>{
  const shapes={
   close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="M20 12H5m5-5-5 5 5 5"/>',check:'<path d="m5 12 4 4 10-10"/>',arrow:'<path d="M4 12h15m-5-5 5 5-5 5"/>',restart:'<path d="M3 11a9 9 0 1 1 3 8M3 5v6h6"/>',
   grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
   map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',path:'<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M6 7v5h12v5"/>',
   star:'<path d="m12 2 3.1 6.3 7 1-5.1 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-4.9 7-1z"/>',
   flag:'<path d="M5 22V4m0 1c5-5 9 5 15 0v11c-6 5-10-5-15 0"/>',loc:'<path d="M12 22s7-6.5 7-13A7 7 0 1 0 5 9c0 6 7 13 7 13z"/><circle cx="12" cy="9" r="2"/>'
  };
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+shapes[name]+'</svg>';
 };
 const themeList=[
  ['Колос','Экспедиция зерна','crop','#e2c36d',['Поле и сырьё','Переработка','Рынок и услуги']],
  ['Роза ветров','Решающий маршрут','sea','#7de5d8',['Внутренний узел','Транспортный коридор','Морские ворота']],
  ['Мастерская','Запуск производства','cargo','#e9b97d',['Станки и помещение','Материалы и выпуск','Расчёт результата']],
  ['Штаб','Хозяйственная экспедиция','survey','#aadaad',['Структура и факторы','Связи на карте','Капитал и издержки']],
  ['Кузбасс','Из пласта на комбинат','coal','#dfb683',['Угольный бассейн','Разрез и шахта','Кокс и потребитель']],
  ['Нефть','Путь барреля','oil','#eab582',['Месторождение','Транспортировка','Переработка']],
  ['Газ','Газовый маршрут','gas','#7edee4',['Газоносный пласт','Подготовка газа','Магистраль и потребители']],
  ['Ток','Включи энергосистему','grid','#b3dcf4',['Источники энергии','Электростанции','Электросеть']],
  ['Ветер','Энергия без топлива','wind','#ade6d2',['Карта ресурсов','Подходящие площадки','Бережная генерация']],
  ['Энергия','Диспетчер ТЭК','energy','#f0c67e',['Разведка ресурсов','Производство и передача','Контроль сети']],
  ['Комбинат','Металлургический узел','ores','#efb784',['Рудная база','Промышленный центр','Грузовые связи']],
  ['Сталь','Из руды в сталь','steel','#ffac76',['Выплавка','Перевозка заготовки','Прокат']],
  ['Алюминий','Маршрут цветного металла','alum','#aec9fa',['Руда','Обогащение','Электролиз и металл']],
  ['Кооперация','Собери завод','factory','#c9dda1',['Специализация','Поставщики','Сборка машины']],
  ['Магистраль','Машиностроение на рельсах','rail','#f4be71',['Западные узлы','Поволжье и Юг','Уральский центр']]
 ];
 const theme=l.geoTheme||themeList[l.n-1],isTrail=mode==='trail',steel=isTrail&&l.n===12&&globalThis.geoSteelBoard;
 const artUrl=new URL('./geo-atlas/art/'+digits(l.n)+'.webp',document.baseURI).href;
 const figure=(k,stage=0)=>{
  const shell=(body)=>'<svg viewBox="0 0 96 64" aria-hidden="true">'+body+'</svg>';
  const wheel='fill="#122b2b" stroke="#f4dbae" stroke-width="2.4"';
  const base='<ellipse cx="46" cy="56" rx="38" ry="5" fill="#061c17" opacity=".37"/>';
  const light='#fff1bd',white='#eaf6eb',navy='#273c3b';
  if(k==='rail'||k==='transport')return shell(base+'<path d="M8 47V33h21l5-12h25l7 8h14l10 15v7H8z" fill="#d08a50" stroke="'+light+'" stroke-width="2.4"/><path d="M37 24h18v13H33z" fill="#284947"/><path d="M59 37h15m-48 4H11m74 1h-9" stroke="'+light+'" stroke-width="2"/><path d="M13 30h9m-4-3v5" stroke="#d7a268" stroke-width="3"/><circle cx="28" cy="50" r="7" '+wheel+'/><circle cx="64" cy="50" r="7" '+wheel+'/>');
  if(k==='sea'||k==='north')return shell(base+'<path d="M6 39h83L76 54H25z" fill="#358b85" stroke="'+light+'" stroke-width="2.4"/><path d="M24 39V28h19v11m6 0V22h15v17m5 0V28h10v11" fill="#ecd49a" stroke="#396968" stroke-width="1.5"/><path d="M47 22V10m-3 4h13" stroke="'+white+'" stroke-width="2.2"/><path d="M11 56q8-5 16 0t16 0 16 0 16 0 12 0" fill="none" stroke="#7ee0d2" stroke-width="2.8"/>');
  if(k==='steel'){
   const loads=[
    '<path d="m13 34 10-10 8 3 8-11 13 7 9-5 12 16z" fill="#9d6d54" stroke="#eac794" stroke-width="2"/><path d="m28 30 10-6 7 4m9-4 9 2" fill="none" stroke="#ffd798" stroke-width="2"/>',
    '<path d="M17 33q-7-8 1-13t19 0h24q9 0 9 13z" fill="#d5603f" stroke="#ffd195" stroke-width="2"/><path d="M22 24h41m-41 4h41" stroke="#ffae6c" stroke-width="2" stroke-linecap="round"/>',
    '<path d="m15 33 11-13h26l7 6 9-6h10l4 4-10 9z" fill="#98b9aa" stroke="#f4efce" stroke-width="2"/><path d="m29 23-7 10m21-10-7 10m17-10-7 10m29-10-8 10" stroke="#536f6d" stroke-width="2"/>'
   ];
   return shell(base+loads[stage]+'<path d="M9 34h74l-9 13H18z" fill="#4a6961" stroke="#f4dbae" stroke-width="2"/><path d="M21 39h49M12 47h72l6-3" stroke="#91b3a5" stroke-width="2" stroke-linecap="round"/><circle cx="27" cy="51" r="6" '+wheel+'/><circle cx="63" cy="51" r="6" '+wheel+'/><circle cx="27" cy="51" r="2" fill="#dcb677"/><circle cx="63" cy="51" r="2" fill="#dcb677"/>');
  }
  if(['oil','gas'].includes(k))return shell(base+'<path d="M9 37h52l7-9h12l9 12v11H9z" fill="'+(k==='oil'?'#a56f48':'#36777b')+'" stroke="'+light+'" stroke-width="2.4"/><rect x="10" y="21" width="55" height="21" rx="10" fill="'+(k==='oil'?'#df9f55':'#8fc6bd')+'" stroke="'+light+'" stroke-width="2"/><path d="M26 23v17m25-17v17" stroke="'+navy+'" stroke-width="2"/><circle cx="24" cy="51" r="7" '+wheel+'/><circle cx="72" cy="51" r="7" '+wheel+'/>');
  if(k==='wind')return shell(base+'<path d="m46 24-4 29h10l-4-29m-2-2-23 8-10-2 28-10m4 0L42 1l4 4 5 14m-1 0 22 17-11-3-13-9" fill="#cce4cb" stroke="'+white+'" stroke-width="1.8"/><circle cx="46" cy="21" r="4" fill="#e2bd73"/><path d="M25 54h45" stroke="#b3d691" stroke-width="2"/>');
  if(['grid','energy'].includes(k))return shell(base+'<path d="M26 54V31l9-10h27l12 10v23z" fill="#527b75" stroke="'+light+'" stroke-width="2.4"/><path d="M53 22 35 41h13l-4 13 20-20H51z" fill="#ffdf73"/><path d="M12 52h12m55 0h9M39 21V12h19v9" stroke="'+white+'" stroke-width="2.4"/>');
  if(['survey','forest','population','policy','ecology','comms'].includes(k))return shell(base+'<path d="M13 25 36 14l22 10 24-9v36l-24 8-22-10-23 8z" fill="#e2cf8a" stroke="'+white+'" stroke-width="2.1"/><path d="M36 15v34m22-24v34" stroke="#61836c" stroke-width="2"/><path d="M20 40c14-21 28 12 50-8" fill="none" stroke="#256959" stroke-width="3" stroke-dasharray="4 4"/><circle cx="71" cy="30" r="5" fill="#d07648"/>');
  if(k==='crop'||k==='food')return shell(base+'<path d="M10 37h57l4-15h12l7 16v13H10z" fill="#a89443" stroke="'+light+'" stroke-width="2.4"/><path d="M13 35q5-18 25-18t25 18z" fill="#efcb75" stroke="'+light+'" stroke-width="2"/><path d="M29 28q4-6 8-5m6 6q3-5 7-4m-29 5 2-4" stroke="#957032" stroke-width="1.5"/><circle cx="28" cy="52" r="7" '+wheel+'/><circle cx="71" cy="52" r="7" '+wheel+'/>');
  if(k==='alum')return shell(base+'<path d="m9 42 17-16h57l-14 16zm0 0v11h60l14-13V26m-14 16v11" fill="'+['#87929d','#9e9fa8','#b9cecc'][stage]+'" stroke="'+white+'" stroke-width="2.2"/><path d="M27 27v-8l15-9h38l-12 9H27zm41-8v8m12-17v11l-12 6" fill="#bedbd3" stroke="'+white+'" stroke-width="2"/>');
  if(k==='factory')return shell(base+'<path d="M17 53V33l19-9v9l18-9v9l14-8V11h10v42z" fill="#699581" stroke="'+white+'" stroke-width="2.2"/><path d="M26 42h7m8 0h8m7 0h7" stroke="'+light+'" stroke-width="3"/><path d="M68 20h10" stroke="'+light+'" stroke-width="2"/>');
  if(['coal','ores','steel'].includes(k)) return shell(base+'<path d="m13 34 8-13 12 5 8-12 13 9 12-4 12 16z" fill="'+(k==='coal'?'#53706b':k==='steel'?'#bc7155':'#b38761')+'" stroke="'+light+'" stroke-width="2"/><path d="M9 34h74l-10 18H20z" fill="#628b79" stroke="'+light+'" stroke-width="2.2"/><circle cx="30" cy="53" r="6" '+wheel+'/><circle cx="62" cy="53" r="6" '+wheel+'/>');
  return shell(base+'<path d="M12 26h47v25H12zm47 8h16l12 9v8H59z" fill="#b68e64" stroke="'+light+'" stroke-width="2.4"/><path d="m25 22 9-9h13l10 9M65 36h9l7 6H65z" fill="#54867c" stroke="'+white+'" stroke-width="2"/><circle cx="26" cy="52" r="7" '+wheel+'/><circle cx="72" cy="52" r="7" '+wheel+'/>');
 };
 const keyMark=isTrail?'path':mode==='truth'?'check':'grid';
 dlg.innerHTML='<div class="gg-shell" data-mode="'+mode+'" style="--gg-accent:'+theme[3]+';--gg-art:url(\''+safe(artUrl)+'\')">'+
 '<header class="gg-head"><div class="gg-identity"><span class="gg-headmark">'+icon(keyMark)+'</span><div><div class="gg-eyebrow">ИГРЫ ГЕОГРАФИИ · УРОК '+digits(l.n)+'</div><h2 id="geoGameTitle">'+safe(steel?'От руды до рельса':titles[mode])+'</h2></div></div><button type="button" class="gg-exit">'+icon('close',17)+'К уроку</button></header>'+
 '<main class="gg-work" tabindex="-1"></main></div>';
 dlg.setAttribute('aria-labelledby','geoGameTitle');
 q('.gg-exit').onclick=()=>dlg.close();
 const work=q('.gg-work');
 let disposed=false,timers=new Set();
 const wait=(fn,ms)=>{const t=setTimeout(()=>{timers.delete(t);if(!disposed)fn()},ms);timers.add(t);return t};
 const focus=sel=>wait(()=>q(sel)?.focus({preventScroll:true}),10);
 const dispose=()=>{disposed=true;timers.forEach(clearTimeout);timers.clear();dlg.removeEventListener('close',onClose)};
 const onClose=()=>{if(dlg.open)return;dispose()};
 dlg.geogameDispose=dispose;
 dlg.addEventListener('close',onClose);
 const cancelPending=()=>{timers.forEach(clearTimeout);timers.clear()};
 const shortName=safe(l.title);
 const commonHero=(label,title,desc)=>'<section class="gg-hero"><div class="gg-hero-copy"><div class="gg-eyebrow">'+label+'</div><h3>'+safe(title)+'</h3><p>'+safe(desc)+'</p></div><div class="gg-crest">'+figure(theme[2])+'</div></section>';
 const btn=(label,cls='',attrs='',glyph='')=>'<button type="button" class="gg-btn '+cls+'" '+attrs+'>'+safe(label)+(glyph?icon(glyph,17):'')+'</button>';
 const stat=(label,value,extra='')=>'<div class="gg-stat '+extra+'"><span>'+safe(label)+'</span><strong>'+safe(value)+'</strong></div>';
 const reviewButton=()=>globalThis.geoReview?.items().some(a=>a.lesson===l.n)?'<a class="gg-btn gg-secondary" href="#povtorit">Работа над ошибками</a>':'';
 const result=(title,line,letter)=>'<div class="gg-finish"><span class="gg-medal">'+icon(letter,34)+'</span><div class="gg-eyebrow">РАУНД ЗАВЕРШЁН</div><h3>'+safe(title)+'</h3><p>'+safe(line)+'</p>'+btn('Играть ещё','gg-primary','data-gg-reset','restart')+reviewButton()+'</div>';
 const choiceQuestion=(prompt,choices,correct,onAnswer,opts={})=>{
  const id='ggActiveQuestion';
  const mount=q('.gg-question');
  const answers=choices;
  mount.innerHTML='<div class="gg-eyebrow">'+safe(opts.eyebrow||'ВОПРОС')+'</div><h3 id="'+id+'" tabindex="-1">'+safe(prompt)+'</h3>'+
  '<div class="gg-choices '+(opts.boolean?'gg-two':'')+'" role="group" aria-labelledby="'+id+'">'+answers.map((answer,i)=>'<button type="button" class="gg-opt" data-gg-answer="'+i+'"><span class="gg-opt-key">'+(opts.boolean?icon(i?'close':'check',21):'АБВГ'[i])+'</span><span>'+safe(answer)+'</span></button>').join('')+'</div><div class="gg-feedback" aria-live="polite"></div><div class="gg-qactions"></div>';
  if(opts.focus!==false)focus('#'+id);
  let picked=false;
  qa('[data-gg-answer]',mount).forEach(b=>b.onclick=()=>{
   if(picked)return;picked=true;
   const val=answers[Number(b.dataset.ggAnswer)], ok=String(val)===String(correct);
   qa('[data-gg-answer]',mount).forEach((a,i)=>{a.disabled=true;if(String(answers[i])===String(correct))a.classList.add('gg-right');else if(a===b)a.classList.add('gg-wrong')});
   q('.gg-feedback',mount).innerHTML='<div class="'+(ok?'good':'wrong')+'"><strong>'+ (ok?'Верно.':'Не совсем.') +'</strong> '+safe(opts.explain||'')+'</div>';
   if(!ok)globalThis.geoReview?.question(l.n,mode,prompt,choices,correct,opts.explain,opts.section);
   onAnswer(ok,mount);
  });
 };
 const after=(mount,label,next)=>{q('.gg-qactions',mount).innerHTML=btn(label,'gg-primary','data-gg-next','arrow');q('[data-gg-next]',mount).onclick=next;focus('[data-gg-next]')};
 function showTruth(){
  const bank=shuffled(content.tf);
  let step=0,correct=0;
  work.innerHTML=commonHero('ОПРЕДЕЛИ, ГДЕ ФАКТ',l.title,'Выбери «Правда» или «Ложь» и посмотри объяснение после каждого утверждения.')+
   '<section class="gg-single"><div class="gg-topstats"></div><div class="gg-question"></div></section>';
  const draw=()=>{
   q('.gg-topstats').innerHTML=stat('Утверждение',Math.min(step+1,bank.length)+' / '+bank.length)+stat('Верных ответов',correct)+'<div class="gg-meter" style="--fill:'+step/bank.length*100+'%" aria-hidden="true"></div>';
   if(step===bank.length){
    q('.gg-question').innerHTML=result('Проверка пройдена',correct+' верных ответов из '+bank.length+'.','check');
    q('[data-gg-reset]').onclick=showTruth;focus('[data-gg-reset]');return;
   }
   const [statement,valid,explain]=bank[step];
   choiceQuestion(statement,['Правда','Ложь'],valid?'Правда':'Ложь',(ok,m)=>{
    if(ok)correct++;
    q('.gg-topstats .gg-stat:nth-child(2) strong').textContent=correct;
    after(m,step+1===bank.length?'К результату':'Следующее утверждение',()=>{step++;draw()});
   },{boolean:true,explain,eyebrow:'УТВЕРЖДЕНИЕ '+digits(step+1),focus:step>0});
  };
  draw();
 }
 function showJeopardy(){
  const categories=content.jeopardy, total=categories.reduce((count,row)=>count+row.questions.length,0);
  let points=0,active=false;
  const answered=new Map();
  work.innerHTML=commonHero('ВЫБИРАЙ ТЕМУ И ЦЕНУ',l.title,'Выбери клетку. За верный ответ получишь её стоимость; за ошибку очки не начисляются.')+
  '<div class="gg-jeoplay"><section class="gg-panel gg-board-panel"><div class="gg-topstats"></div><div class="gg-jeo-board" aria-label="Табло Своя игра"></div></section><section class="gg-question gg-panel"></section></div>';
  const tier=i=>[100,200,300,400,500][i]||((i+1)*100);
  const draw=()=>{
   q('.gg-topstats').innerHTML=stat('Очки',points)+stat('Открыто',answered.size+' / '+total);
   const maxCols=Math.max(...categories.map(c=>c.questions.length));
   q('.gg-jeo-board').style.setProperty('--gg-jeo-cols',maxCols);
   q('.gg-jeo-board').innerHTML=categories.map((c,r)=>'<div class="gg-jeo-row"><div class="gg-cat">'+safe(c.title)+'</div>'+c.questions.map((_,i)=>{
    const seq=r+':'+i,done=answered.get(seq);
    return '<button type="button" class="gg-tile '+(done===true?'won':done===false?'lost':'')+'" data-gg-tile="'+seq+'" '+(active||done!==undefined?'disabled':'')+' aria-label="'+safe(c.title+', '+tier(i)+' очков'+(done!==undefined?', сыграно':''))+'">'+(done===true?icon('check',16):done===false?icon('close',16):'')+'<span>'+tier(i)+'</span></button>';
   }).join('')+'</div>').join('');
   qa('[data-gg-tile]').forEach(tile=>tile.onclick=()=>open(tile.dataset.ggTile));
   if(answered.size===total&&!active){
    q('.gg-question').innerHTML=result('Табло закрыто','Итог: '+points+' очков. Верно решено '+[...answered.values()].filter(Boolean).length+' из '+total+'.','star');
    q('[data-gg-reset]').onclick=showJeopardy;focus('[data-gg-reset]');
   }
  };
  const open=id=>{
   if(active||answered.has(id))return;active=true;draw();
   const [r,i]=id.split(':').map(Number), c=categories[r], [prompt,good,b,d,explain,...extra]=c.questions[i], value=tier(i);
   choiceQuestion(prompt,shuffled([good,b,d,...extra]),good,(ok,m)=>{
    answered.set(id,ok);if(ok)points+=value;draw();
    after(m,answered.size===total?'Подвести итог':'Вернуться к табло',()=>{
     active=false;draw();
     if(answered.size<total){
      q('.gg-question').innerHTML='<div class="gg-jeo-empty"><span>'+icon('grid',28)+'</span><h3>Выбери следующую клетку</h3><p>Открытый вопрос больше не начисляет очки.</p></div>';
      focus('.gg-tile:not(:disabled)');
     }
    });
   },{explain,eyebrow:c.title+' · '+value+' ОЧКОВ'});
   if(matchMedia('(max-width: 760px)').matches)q('.gg-question').scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
  };
  q('.gg-question').innerHTML='<div class="gg-jeo-empty"><span>'+icon('grid',28)+'</span><h3>Табло ждёт</h3><p>Выбери любой вопрос: от 100 до '+tier(Math.max(...categories.map(c=>c.questions.length))-1)+' очков.</p></div>';
  draw();
 }
 function showTrail(prefs){
  cancelPending();
  q('.dice-overlay')?.remove();
  const normalized=item=>item[0].normalize('NFC').trim().toLocaleLowerCase('ru').replace(/[\p{P}\s]+/gu,' ').trim();
  const unique=[...new Map([...content.tf.map(([st,ok,ex])=>[st,ok?'Правда':'Ложь',null,null,ex]),...content.jeopardy.flatMap(row=>row.questions),...content.trail].map(item=>[normalized(item),item])).values()];
  const tiles=36,totalSteps=tiles-1,minQuestions=20;
  if(unique.length<totalSteps)throw new Error('Trail requires '+totalSteps+' distinct source questions per lesson');
  const pilot=l.n===26&&globalThis.geoTransportTrail;
  const plan=pilot?pilot.plan(prefs?.season,prefs?.mode):null, selected=plan?.selected;
  const first=pilot?pilot.first(plan):null;
  const bank=first?[first,...shuffled(unique.filter(item=>normalized(item)!==normalized(first))).slice(0,totalSteps-1)]:shuffled(unique).slice(0,totalSteps);
  // One question per landing, including the finish. Capping double steps at
  // 35−20 guarantees at least 20 landings without forced checkpoints.
  const boostLimit=selected?.maxBoost??totalSteps-minQuestions;
  let boosts=boostLimit;
  let pos=1,index=0,right=0,phase='ready';
  const answered=new Map(), misses=[], steelDeck=steel?steel.deck.map(shuffled):null;
  let announcedStage=0;
  const stage=p=>steel?steel.stage(p):Math.min(2,Math.floor((p-1)/12));
  const mod=selected?.terrain??theme[2],rail=plan?plan.mode==='rail':['rail','coal','steel','transport'].includes(mod), tokenKind=plan?.mode==='road'?'cargo':mod;
  const xy=n=>{
   if(steel)return steel.xy(n);
   if(pilot)return pilot.route(n,plan.mode);
   const row=Math.floor((n-1)/6),i=(n-1)%6,col=row%2?5-i:i;
   return [9+col*16.4,11+row*15.6];
  };
  const pathData=(()=>{
   const pts=Array.from({length:tiles},(_,i)=>xy(i+1));
   const along=([x,y],[a,b],length)=>{const t=length/Math.hypot(a-x,b-y);return [x+(a-x)*t,y+(b-y)*t]};
   let d='M'+pts[0].join(' ');
   for(let i=1;i<pts.length-1;i++){
    const p0=pts[i],c=3.45;
    d+=' L'+along(p0,pts[i-1],c).join(' ')+' Q'+p0.join(' ')+' '+along(p0,pts[i+1],c).join(' ');
   }
   return d+' L'+pts.at(-1).join(' ');
  })();
  const stages=steel?steel.regions.map(r=>r.name):selected?.stages??theme[4];
  if(steel)q('.gg-shell').classList.add('gg-steel-shell');
  const blockedPath=plan?.season==='winter'?'M9 29C28 24 30 55 48 53S71 43 90 61':'';
  const controls=pilot?'<section class="gg-transport-scenario" aria-label="Сценарий перевозки"><div class="gg-season"><span>Сезон</span><div role="group" aria-label="Сезон перевозки">'+Object.entries(pilot.seasons).map(([v,label])=>btn(label,'gg-route-choice','data-g-season="'+v+'" aria-pressed="'+(v===plan.season)+'"')).join('')+'</div></div>'+
   '<div class="gg-transport-pick"><span>Транспорт</span><div role="group" aria-label="Вид транспорта">'+Object.values(pilot.modes).map(m=>btn(m.title+(plan.blocked.includes(m.id)?' · закрыта':''),'gg-route-choice','data-g-mode="'+m.id+'" aria-pressed="'+(m.id===plan.mode)+'" '+(plan.blocked.includes(m.id)?'disabled':''))).join('')+'</div></div>'+
   '<p><b>'+safe(selected.title)+':</b> '+safe(selected.detail)+(plan.season==='winter'?' В этой миссии речной участок закрыт из-за льда.':' Навигация в этой миссии открыта.')+'</p></section>':'';
  const routeCells=Array.from({length:tiles},(_,i)=>{
   const n=i+1,[x,y]=xy(n);
   return '<div class="gg-cell gg-z'+stage(n)+' '+(n===1?' start':n===tiles?' finish':'')+'" style="--x:'+x+'%;--y:'+y+'%" data-gg-cell="'+n+'" aria-label="Клетка '+n+'">'+
   '<span>'+digits(n)+'</span>'+(n===1?icon('loc',15):n===tiles?icon('flag',17):'')+'</div>';
  }).join('');
  work.innerHTML='<div class="gg-trail-wrap'+(pilot?' gg-transport-board':steel?' gg-steel-board':'')+'" data-gg-board-view'+(pilot?' data-season="'+plan.season+'" data-transit="'+plan.mode+'" style="--transport-color:'+selected.color+'"':'')+'>'+
  '<div class="gg-trail-head"><div class="gg-trail-heading"><div class="gg-eyebrow">'+(steel?'ПРОИЗВОДСТВЕННАЯ ИГРА':'ПОЛЕВАЯ КАРТА')+' · '+digits(l.n)+'</div><h3>'+safe(steel?'Партия № 12':theme[1])+'</h3><p>'+(steel?'Доставь руду, выплавь металл и изготовь рельс.':shortName)+'</p></div><div class="gg-trailstats" aria-live="polite"></div></div>'+
  controls+(steel?'<div class="gg-steel-deck"><span>В ПРОИЗВОДСТВЕ</span><strong data-steel-load>Железная руда</strong><small data-steel-description></small></div>':'')+'<div class="gg-trail-layout"><section class="gg-trackpanel" aria-label="Маршрут из 36 клеток">'+
  '<div class="gg-atlas-meta"><span>'+icon('map',17)+(pilot?'Схема маршрута · '+safe(plan.seasonTitle)+' · '+safe(selected.title):(steel?'Производственный маршрут':'Карта маршрута'))+'</span><span class="gg-atlas-compass">✦ <b>С</b></span></div>'+
  '<div class="gg-track" data-terrain="'+mod+'">'+(steel?'<div class="gg-steel-world" aria-hidden="true"></div>'+steel.regions.map((r,i)=>'<div aria-hidden="true" class="gg-steel-map-label gg-steel-map-label-'+i+'"><b>0'+(i+1)+'</b>'+safe(r.name)+'</div>').join(''):geoTrailWorld(mod,l.n))+'<svg class="gg-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+(blockedPath?'<path class="gg-blocked-river" d="'+blockedPath+'"/>':'')+'<path class="gg-route-halo" d="'+pathData+'"/>'+
  (rail?'<path class="gg-sleepers" d="'+pathData+'"/><path class="gg-rails" d="'+pathData+'"/><path class="gg-rail-gap" d="'+pathData+'"/>':'<path class="gg-route-line" d="'+pathData+'"/><path class="gg-route-dash" d="'+pathData+'"/>')+
  '<path class="gg-route-done" pathLength="100" d="'+pathData+'"/></svg>'+routeCells+'<div class="gg-mover" style="--x:9%;--y:11%" aria-hidden="true">'+(steel?steel.token(0):figure(tokenKind))+'</div></div>'+
  '<div class="gg-stagebar">'+stages.map((s,i)=>'<span data-gg-stage="'+i+'"><b>0'+(i+1)+'</b>'+(steel?'<em class="gg-steel-stage-name">'+safe(s)+'</em><em class="gg-steel-stage-narrow">'+['Карьер','Домна','Сталь','Прокат'][i]+'</em><small>'+safe(steel.regions[i].material)+'</small>':safe(s))+'</span>').join('')+'</div></section>'+
  '</div><div class="gg-board-rail"><div class="gg-board-guide"><b>'+(steel?'Производственный журнал':'Экспедиция')+'</b><p class="gg-track-status" aria-live="polite"></p></div><div class="gg-trail-action"></div></div>'+
  '<details class="gg-trail-rules"><summary>Правила игры</summary><p>На каждой клетке, куда попадает фишка, открывается новый вопрос. На старте вопроса нет, на финише есть.</p><p>1–3 на кубике: 1 клетка. 4–6: 2 клетки, пока есть ускорения. На партию даётся '+boostLimit+' ускорений, чтобы на маршруте было не меньше 20 вопросов. Ошибка не сбрасывает ход.</p></details></div>'+
  '<section class="gg-trail-full-question" data-gg-question-view hidden aria-label="Полноэкранный вопрос"><div class="gg-trail-question-hero"><div class="gg-eyebrow" data-gg-trail-chapter>'+shortName+'</div><p data-gg-qstep></p></div><div class="gg-trail-question-copy gg-question"></div></section>';
  const shell=q('.gg-shell'), board=q('[data-gg-board-view]'), qview=q('[data-gg-question-view]');
  const mover=q('.gg-mover'),questionPanel=q('.gg-question'),action=q('.gg-trail-action'),status=q('.gg-track-status'),track=q('.gg-track'),line=q('.gg-route-done');
  const view=question=>{
   board.hidden=question;qview.hidden=!question;shell.dataset.trailView=question?'question':'board';
   work.scrollTop=0;
  };
  if(pilot){
   qa('[data-g-season]').forEach(x=>x.onclick=()=>{if(pos===1&&phase==='ready'&&x.dataset.gSeason!==plan.season){const val=x.dataset.gSeason;showTrail({season:val,mode:plan.mode});q('[data-g-season="'+val+'"]')?.focus();}});
   qa('[data-g-mode]').forEach(x=>x.onclick=()=>{if(pos===1&&phase==='ready'&&x.dataset.gMode!==plan.mode){const val=x.dataset.gMode;showTrail({season:plan.season,mode:val});q('[data-g-mode="'+val+'"]')?.focus();}});
  }
  const update=()=>{
   q('.gg-trailstats').innerHTML=stat('Клетка',digits(pos)+' / '+tiles)+stat('Ответов',index)+stat('Верно',right);
   qa('[data-gg-cell]').forEach((cell,i)=>{
    const n=i+1,result=answered.get(n);cell.classList.toggle('seen',n<pos);cell.classList.toggle('here',n===pos);
    cell.classList.toggle('answered-correct',result===true);cell.classList.toggle('answered-incorrect',result===false);
    cell.setAttribute('aria-label','Клетка '+n+(result===true?', верный ответ':result===false?', неверный ответ':''));
    if(n===pos)cell.setAttribute('aria-current','step');else cell.removeAttribute('aria-current');
   });
   qa('[data-gg-stage]').forEach((tag,i)=>{tag.classList.toggle('active',i===stage(pos));tag.classList.toggle('passed',i<stage(pos));});
   track.dataset.activeStage=String(stage(pos));
   if(steel){
    const r=steel.regions[stage(pos)];
    q('[data-steel-load]').textContent=pos===tiles&&answered.has(pos)?'Готовый рельс':r.material;
    q('[data-steel-description]').textContent=r.learn;
    q('.gg-steel-deck').style.setProperty('--steel-stage',r.color);
   }
   line.style.setProperty('--route-progress',(pos-1)/totalSteps*100);
   const [x,y]=xy(pos);
   mover.style.setProperty('--x',x+'%');mover.style.setProperty('--y',y+'%');
   mover.style.setProperty('--heading',rail&&Math.floor((pos-1)/6)%2?-1:1);
   if(mover.dataset.stage!==String(stage(pos))){mover.dataset.stage=stage(pos);mover.innerHTML=steel?steel.token(stage(pos)):figure(tokenKind,stage(pos))}

  };
  const ready=initial=>{
   phase='ready';view(false);
   status.textContent=initial?'Первый ход: брось кубик. Вопрос откроется после перемещения фишки.':steel&&announcedStage!==stage(pos)?steel.regions[stage(pos)].motion:'Брось кубик, чтобы сделать следующий ход.';
   if(steel)announcedStage=stage(pos);
   action.innerHTML='<span class="gg-boosts">Ускорения <b>'+boosts+' / '+boostLimit+'</b></span>'+btn('Бросить кубик','gg-primary','data-gg-roll');
   q('[data-gg-roll]').onclick=roll;
   if(!initial)focus('[data-gg-roll]');
  };
  const showRetry=(n=0,passed=0)=>{
   const item=misses[n];
   if(!item){
    questionPanel.innerHTML='<div class="gg-steel-results"><h3>Повторение закончено</h3><p>Исправлено '+passed+' из '+misses.length+'.</p>'+btn('К итогам партии','gg-primary','data-steel-back')+'</div>';
    q('[data-steel-back]').onclick=finish;focus('[data-steel-back]');return;
   }
   q('[data-gg-trail-chapter]').textContent=steel.regions[item.zone].part;
   q('[data-gg-qstep]').textContent='РАБОТА НАД ОШИБКАМИ';
   const [prompt,correct,b,c,explain]=item.question;
   choiceQuestion(prompt,shuffled([correct,b,c]),correct,(ok,m)=>{
    after(m,n+1===misses.length?'К итогу повторения':'Следующий вопрос',()=>showRetry(n+1,passed+Number(ok)));
   },{explain,section:steel.regions[item.zone].section,eyebrow:'ПОВТОР '+digits(n+1)+' / '+misses.length});
  };
  const finish=()=>{
   phase='finished';view(true);action.innerHTML='';
   q('[data-gg-qstep]').textContent='КЛЕТКА '+tiles+' ИЗ '+tiles;
   if(steel){
    q('[data-gg-trail-chapter]').textContent='ГОТОВАЯ ПАРТИЯ · ПРОКАТ';
    const problem=steel.regions.map((r,i)=>({r,n:misses.filter(x=>x.zone===i).length})).filter(x=>x.n).sort((a,b)=>b.n-a.n);
    questionPanel.innerHTML='<div class="gg-steel-results">'+steel.token(3)+'<h3>Маршрут пройден</h3><p>Рельс готов. Верных ответов: <b>'+right+' из '+index+'</b>.</p>'+
    (problem.length?'<h4>Что повторить</h4><div class="gg-steel-errors">'+problem.map(({r,n})=>'<button type="button" class="gg-steel-topic" data-steel-section="'+r.section+'"><b>'+safe(r.part)+'</b><small>'+n+' · открыть в уроке</small></button>').join('')+'</div>':'<p>Все этапы пройдены без ошибок.</p>')+
    '<div class="gg-steel-result-actions">'+(misses.length?btn('Повторить ошибки','gg-primary','data-steel-retry'):'')+btn('Новая партия',misses.length?'gg-secondary':'gg-primary','data-gg-reset')+reviewButton()+'</div></div>';
    if(misses.length)q('[data-steel-retry]').onclick=()=>showRetry();
    qa('[data-steel-section]').forEach(x=>x.onclick=()=>dlg.dispatchEvent(new CustomEvent('geo-review-topic',{detail:{lesson:l.n,index:Number(x.dataset.steelSection)}})));
   }else questionPanel.innerHTML=result('Маршрут пройден',right+' верных ответов из '+index+'. В новой партии будет другая выборка вопросов.','flag');
   q('[data-gg-reset]').onclick=()=>showTrail(plan?{season:plan.season,mode:plan.mode}:null);
   focus('[data-gg-reset]');
  };
  const ask=()=>{
   phase='question';action.innerHTML='';view(true);
   const zone=stage(pos),question=steel?steelDeck[zone].pop():bank[index];
   const [prompt,good,b,c,explain,...extra]=question;
   if(steel)q('[data-gg-trail-chapter]').textContent=steel.regions[zone].name+' · '+steel.regions[zone].material;
   const boolean=b===null;
   q('[data-gg-qstep]').textContent='КЛЕТКА '+digits(pos)+' ИЗ '+tiles;
   choiceQuestion(prompt,boolean?['Правда','Ложь']:shuffled([good,b,c,...extra]),good,(ok,m)=>{
    if(ok)right++;else if(steel)misses.push({zone,question});answered.set(pos,ok);index++;update();
    after(m,pos===tiles?'К результату':'Вернуться на поле',()=>{if(pos===tiles)finish();else ready(false)});
   },{boolean,explain,section:steel?steel.regions[zone].section:null,eyebrow:'ВОПРОС '+digits(index+1)});
  };
  // Exact Literature cube: same Unicode die faces, CSS, rotations and timings.
  const rollEnds={1:'rotateX(720deg) rotateY(720deg)',2:'rotateX(720deg) rotateY(630deg)',3:'rotateX(720deg) rotateY(540deg)',4:'rotateX(720deg) rotateY(810deg)',5:'rotateX(630deg) rotateY(720deg)',6:'rotateX(810deg) rotateY(720deg)'};
  shell.insertAdjacentHTML('beforeend','<div class="dice-overlay" aria-hidden="true"><div class="dice-stage"><div class="dice-cube"><div class="die-face f1">⚀</div><div class="die-face f2">⚁</div><div class="die-face f3">⚂</div><div class="die-face f4">⚃</div><div class="die-face f5">⚄</div><div class="die-face f6">⚅</div></div><div class="dice-result" aria-live="polite"></div></div></div>');
  const overlay=q('.dice-overlay'), cube=q('.dice-cube'), diceResult=q('.dice-result');
  const roll=()=>{
   if(phase!=='ready')return;
   phase='rolling';
   if(pilot)qa('[data-g-season],[data-g-mode]').forEach(b=>b.disabled=true);
   const face=1+Math.floor(Math.random()*6);
   const double=face>=4&&boosts>0&&pos<tiles-1;
   const dest=pos+(double?2:1);
   if(double)boosts--;
   const boostDisplay=q('.gg-boosts b');if(boostDisplay)boostDisplay.textContent=boosts+' / '+boostLimit;
   const r=q('[data-gg-roll]');r.disabled=true;r.textContent='Кубик вращается…';

   status.textContent='';
   const advance=()=>{
    if(pos<dest){
     pos++;update();
     if(!reduced){wait(advance,205);return;}
     if(pos<dest){advance();return;}
    }
    ask();
   };
   const showResult=()=>{
    diceResult.textContent='Выпало '+face;diceResult.classList.add('visible');
    status.textContent='Выпало '+face+'. Ход на '+(double?'2 клетки':'1 клетку')+'.';
    update();
   };
   const move=()=>{
    phase='moving';r.textContent='Фишка в пути…';
    status.textContent='Ход до клетки '+dest+'.';
    advance();
   };
   if(reduced){showResult();wait(move,0);return;}
   diceResult.textContent='';diceResult.classList.remove('visible');cube.classList.remove('spinning');
   cube.style.setProperty('--dice-end',rollEnds[face]);
   overlay.classList.add('active');overlay.setAttribute('aria-hidden','false');
   void cube.offsetWidth;cube.classList.add('spinning');
   wait(()=>{showResult();wait(()=>{overlay.classList.remove('active');overlay.setAttribute('aria-hidden','true');wait(move,260);},720);},1830);
  };
  update();ready(true);
 }
 if(mode==='trail')showTrail();else if(mode==='truth')showTruth();else showJeopardy();
}

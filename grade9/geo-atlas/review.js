/* Geography review: device-local queue. Question keys do not depend on order or game mode. */
(function(G){
'use strict';
const key='school.geo9.review.1', sources={check:'Проверка',truth:'Правда или ложь',jeopardy:'Своя игра',trail:'Бродилка',lab:'Практикум',map:'Карта вслепую'};
const norm=s=>String(s??'').normalize('NFC').toLocaleLowerCase('ru').replaceAll('ё','е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const qid=(lesson,prompt,answer)=>JSON.stringify([lesson,norm(prompt),norm(answer)]);
function load(){
 try{
  const x=JSON.parse(localStorage.getItem(key)||'[]');
  return new Map(Array.isArray(x)?x.filter(a=>a&&typeof a.id==='string'&&Number.isInteger(a.lesson)&&['quiz','map'].includes(a.kind)).map(a=>[a.id,a]):[]);
 }catch{return new Map();}
}
let data=load();
function write(fn){
 if(available)data=load();
 fn(data);
 try{localStorage.setItem(key,JSON.stringify([...data.values()]));available=true;}catch{available=false;}
 G.dispatchEvent(new Event('geo-review-change'));
}
let available=true;
function record(item){
 if(!item.id||!item.prompt)return;
 write(m=>{
  const old=m.get(item.id);
  m.set(item.id,{...old,...item,section:item.section??old?.section??null,sources:[...new Set([...(old?.sources||[]),item.source])],misses:(old?.misses||0)+1,time:Date.now()});
 });
}
function question(lesson,source,prompt,choices,answer,explain,section){
 if(!Number.isInteger(lesson)||!sources[source]||!Array.isArray(choices)||!choices.includes(answer))return;
 record({id:qid(lesson,prompt,answer),kind:'quiz',lesson,source,prompt,choices:[...new Set(choices)],answer,explain,section});
}
function map(t){
 record({id:'map:'+t.id,kind:'map',lesson:t.theme==='steel'?12:26,source:'map',prompt:t.name,target:t.id});
}
function items(){
 if(available)data=load();
 return [...data.values()].filter(a=>a.kind==='map'?G.geoBlindModel?.tasks.some(t=>t.id===a.target):typeof a.prompt==='string'&&Array.isArray(a.choices)&&a.choices.includes(a.answer)).sort((a,b)=>b.time-a.time);
}
G.addEventListener('storage',e=>{if(e.key===key||e.key===null){available=true;G.dispatchEvent(new Event('geo-review-change'));}});
G.geoReview={question,map,items,sources,resolve:item=>write(m=>m.delete(item.id)),persistent:()=>available};

const el=(tag,cls,val)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(val!==undefined)a.textContent=val;return a;};
const control=(txt,fn,cls='gr-secondary')=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b;};
const shuffle=a=>{
 a=a.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
 return a;
};
const caption=n=>n+' '+(n%100>=11&&n%100<=14?'заданий':n%10===1?'задание':n%10>=2&&n%10<=4?'задания':'заданий');
G.geoReviewMount=function(root,{onClose,titleOf,onTheory,onMap,onTools,initialLesson}){
 const R=G.geoReview, shell=el('div','gr-shell'), head=el('header','gr-head'), body=el('div','gr-body');
 const brand=el('div','gr-brand');brand.append(el('span','gr-index','↻'),el('span','','ГЕОГРАФИЯ · ТРЕНИРОВКА'));
 head.append(brand,control('Выйти',onClose));shell.append(head,body);root.replaceChildren(shell);
 let lesson=0,mode='all';
 if(R.items().some(x=>x.lesson===initialLesson))lesson=initialLesson;
 const title=(k,t,desc)=>{
  const area=el('div','gr-title'), h=el('h2','',t);h.id='geoReviewTitle';h.tabIndex=-1;
  area.append(el('p','gr-kicker',k),h,el('p','gr-description',desc));return area;
 };
 const theory=item=>control('К материалам урока ↗',()=>onTheory(item),'gr-text-button');
 const focus=()=>body.querySelector('h2')?.focus({preventScroll:true});
 const redraw=()=>{home();focus();};
 function home(){
  const all=R.items(), quizzes=all.filter(a=>a.kind==='quiz'), maps=all.filter(a=>a.kind==='map');
  if(lesson&&!all.some(x=>x.lesson===lesson))lesson=0;
  let listed=lesson?all.filter(x=>x.lesson===lesson):all;
  if(mode!=='all')listed=listed.filter(x=>x.kind===mode);
  const qs=listed.filter(a=>a.kind==='quiz'), ms=listed.filter(a=>a.kind==='map');
  body.replaceChildren(title('ЛИЧНЫЙ ТРЕНАЖЁР','Работа над ошибками','Здесь только задания, на которых ты ошибся. Верный ответ в этом тренажёре убирает задание из списка.'));
  if(!R.persistent())body.append(el('p','gr-storage','Браузер не сохраняет данные. Список доступен до обновления страницы.'));
  if(!all.length){
   const empty=el('section','gr-empty');empty.append(el('span','gr-empty-mark','✓'),el('h3','','Пока нечего повторять'),el('p','','Ошибки из игр, проверки и карты появятся здесь после ответа.'),control('К урокам',onTools,'gr-primary'));
   body.append(empty);return;
  }
  const filters=el('section','gr-filters'), modes=el('div','gr-modes');
  modes.setAttribute('role','group');modes.setAttribute('aria-label','Тип задания');
  for(const [id,name,count] of [['all','Все',all.length],['quiz','Вопросы',quizzes.length],['map','Карта',maps.length]]){
   const b=control(name+' · '+count,()=>{mode=id;home();body.querySelector('[data-kind="'+id+'"]')?.focus();},'gr-filter');
   b.dataset.kind=id;b.setAttribute('aria-pressed',String(mode===id));modes.append(b);
  }
  const picker=el('label','gr-picker','Урок'), select=el('select','');
  for(const n of [0,...new Set(all.map(a=>a.lesson).sort((a,b)=>a-b))]){const opt=el('option','',n?n+' · '+titleOf(n):'Все уроки');opt.value=String(n);select.append(opt);}
  select.value=String(lesson);select.onchange=()=>{lesson=Number(select.value);home();body.querySelector('select')?.focus();};picker.append(select);filters.append(modes,picker);body.append(filters);
  if(!listed.length){body.append(el('p','gr-empty','В этом фильтре нет заданий.'));return;}
  const intro=el('div','gr-run');intro.append(el('b','',caption(listed.length)+' к повторению'));
  if(qs.length)intro.append(control('Повторить вопросы',()=>quiz(shuffle(qs)),'gr-primary'));
  if(ms.length)intro.append(control('Повторить на карте',()=>onMap(ms),qs.length?'gr-secondary':'gr-primary'));
  body.append(intro);
  const list=el('ul','gr-list');
  for(const item of listed){
   const row=el('li','gr-row'), left=el('div','');
   left.append(el('small','',item.lesson+' · '+(item.sources||[item.source]).map(s=>R.sources[s]).filter(Boolean).join(' / ')),el('b','',item.prompt));
   const b=control('Повторить',()=>item.kind==='map'?onMap([item]):quiz([item]),'gr-text-button');
   b.setAttribute('aria-label','Повторить: '+item.prompt);
   row.append(left,b);list.append(row);
  }
  body.append(list,el('p','gr-storage','Список хранится только в этом браузере.'));
 }
 function quiz(queue,i=0,cleared=0){
  if(i>=queue.length){
   body.replaceChildren(title('ИТОГ','Повторение закончено','Исправлено: '+cleared+' из '+queue.length+'. Неисправленные задания остались в списке.'),control('К списку',redraw,'gr-primary'));
   focus();return;
  }
  const item=queue[i], panel=el('section','gr-quiz'), answers=el('div','gr-options'), feedback=el('p','gr-feedback'), acts=el('div','gr-run');
  feedback.setAttribute('role','status');
  body.replaceChildren(title('ВОПРОС '+(i+1)+' / '+queue.length,item.prompt,item.lesson+' · '+titleOf(item.lesson)),panel);
  panel.append(answers,feedback,acts);
  acts.append(control('К списку',redraw));
  const options=shuffle(item.choices);
  const buttons=options.map(a=>control(a,()=>{
   const ok=a===item.answer;
   for(const [j,b] of buttons.entries()){b.disabled=true;if(options[j]===item.answer)b.classList.add('right');else if(options[j]===a)b.classList.add('wrong');}
   if(ok)R.resolve(item);
   feedback.classList.add(ok?'right':'wrong');
   feedback.textContent=(ok?'Верно. ':'Верный ответ: '+item.answer+'. ')+(item.explain||'');
   const next=control(i===queue.length-1?'К итогу':'Следующий вопрос',()=>quiz(queue,i+1,cleared+Number(ok)),'gr-primary');
   acts.prepend(next,theory(item));next.focus({preventScroll:true});
  },'gr-option'));
  answers.append(...buttons);body.scrollTop=0;focus();
 }
 home();return ()=>root.replaceChildren();
};
})(globalThis);

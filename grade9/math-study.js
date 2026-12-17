'use strict';
const setup=window.MathCourse,course=setup.lessons,chapters=setup.chapters;
let activeMath=-1,activeFrame=null;
const main=document.getElementById('main'), dialog=document.getElementById('lab-dialog'), labContent=document.getElementById('lab-content'), labTitle=document.getElementById('lab-title');
const storage='school.'+setup.slug+'9.chapters.2';
let progress={solved:{},labs:{},last:0};
try{const p=JSON.parse(localStorage.getItem(storage));if(p&&typeof p==='object'){progress.solved=p.solved&&typeof p.solved==='object'?p.solved:{};progress.labs=p.labs&&typeof p.labs==='object'?p.labs:{};if(Number.isInteger(p.last)&&p.last>=1&&p.last<=course.length)progress.last=p.last}}catch{}
function save(){try{localStorage.setItem(storage,JSON.stringify(progress))}catch{}}
function complete(j){return Boolean(progress.labs[j]&&course[j].quiz.every((_,k)=>progress.solved[j+':'+k]));}
function el(tag,txt,c){const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(c)e.className=c;return e;}
function btn(text,fn,c){const b=el('button',text,c);b.type='button';b.onclick=fn;return b;}
function link(text,href,c){const a=el('a',text,c);a.href=href;return a;}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function via(s){location.hash=s;}


function art(j,eager=false){return window.courseArt(setup.slug,j+1,eager);}
const choose=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r);};
const fmt=(x,n=3)=>Number(x.toFixed(n)).toLocaleString('ru-RU',{useGrouping:false});
const pct=(x)=>fmt(x*100,1)+'%';
const approx=(s)=>{s=String(s).trim().replace(/\s/g,'').replace(',','.').replace('−','-');if(/^[-+]?\d+(?:\.\d+)?%$/.test(s))return Number(s.slice(0,-1))/100;if(/^[-+]?\d+\/\d+$/.test(s)){const [a,b]=s.split('/').map(Number);return b?a/b:NaN;}return /^[-+]?\d+(?:\.\d+)?$/.test(s)?Number(s):NaN;};
const program='https://edsoo.ru/wp-content/uploads/2025/06/05_frp_matematika-5-9-klassy_baza_17062025_itog-na-sajt.pdf#page=93';
function crumbs(ending){const p=el('div',null,'path');p.append(link('Школьный портал','../'),el('span','›'),link('Предметы','subjects.html'),el('span','›'),ending?link('Оглавление '+setup.genitive,'#course'):el('span',setup.title));if(ending)p.append(el('span','›'),el('span',ending));return p;}
function renderHome(){
 document.title=setup.title;
 main.replaceChildren(crumbs());
 const hero=el('section',null,'hero'), intro=el('div'), cover=el('div');
 const h=el('h1',setup.title);h.tabIndex=-1;
 const buttons=el('div',null,'row');buttons.append(link('К параграфам','#topics','btn primary'),link('Все прежние практикумы',setup.slug+'-lab.html?v=practice1#lab','btn'));
 if(progress.last)buttons.append(link('Продолжить §'+progress.last,'#lesson-'+progress.last,'btn'));
 const n=course.filter((_,i)=>complete(i)).length;
 intro.append(h,el('p',setup.intro),buttons,el('p','Параграфы: '+n+' из '+course.length+' · Прогресс хранится на этом устройстве.','meter'));cover.innerHTML=window.courseArt(setup.slug,null,true);hero.append(intro,cover);main.append(hero);
 const list=el('section'),toolbar=el('div',null,'toolbar'), introH=el('h2','Оглавление');list.id='topics';introH.tabIndex=-1;
 const input=el('input');input.type='search';input.id='topic-search';input.placeholder=setup.placeholder;const l=el('label','Найти параграф');l.htmlFor=input.id;
 const nav=el('div',null,'row');const status=el('p',null,'muted'), out=el('div');
 status.setAttribute('role','status');
 function filter(){const q=input.value.toLowerCase().replace(/ё/g,'е').trim();let count=0;out.replaceChildren();
 chapters.forEach((c,i)=>{const a=course.map((p,j)=>[p,j]).filter(([p])=>p.g===i+1&&[p.t,p.d,p.body.join(' '),p.lab].join(' ').toLowerCase().replace(/ё/g,'е').includes(q));if(!a.length)return;count+=a.length;
 const sect=el('section',null,'chapter');sect.id='section-'+(i+1);const head=el('div',null,'chapter-info');head.append(el('span',String(i+1).padStart(2,'0'),'num'),el('h2',c));const grid=el('div',null,'cards');
 a.forEach(([p,j])=>{const card=link('', '#lesson-'+(j+1),'card');card.innerHTML=art(j);const copy=el('div',null,'card-copy');const tag=el('div','§ '+(j+1)+' · Параграф','tag');if(complete(j)){tag.append(' ',el('span','Пройден','done'));}copy.append(tag,el('h3',p.t),el('p',p.d),el('span','Открыть параграф →','go'));card.append(copy);grid.append(card)});
 sect.append(head,grid);out.append(sect);
 });status.textContent=count===0?'Нет параграфов по этому запросу.':('Параграфов: '+count);}
 chapters.forEach((c,i)=>nav.append(link(c,'#section-'+(i+1),'btn'))); input.addEventListener('input',filter);
 toolbar.append(l,input,nav,status);list.append(introH,toolbar,out);main.append(list);filter();
}
function renderLesson(j,focus){
 const p=course[j];progress.last=j+1;save();document.title='§ '+(j+1)+'. '+p.t+' · Школьный портал';
 main.replaceChildren(crumbs('§ '+(j+1)));
 const layout=el('div',null,'layout'), aside=el('aside',null,'contents'), list=el('details'), summary=el('summary','Оглавление параграфов'), nav=el('nav');
 list.open=!(typeof matchMedia==='function'&&matchMedia('(max-width: 600px)').matches);nav.setAttribute('aria-label','Параграфы ВиС');
 course.forEach((q,i)=>{const a=link('§ '+(i+1)+'. '+q.t+(complete(i)?' ✓':''),'#lesson-'+(i+1));if(i===j)a.setAttribute('aria-current','page');nav.append(a);});list.append(summary,nav);aside.append(list);
 const article=el('article',null,'paper'), cover=el('div',null,'lesson-cover'), heading=el('div'), ill=el('div');ill.innerHTML=art(j,true);
 const h=el('h1',p.t);h.tabIndex=-1;heading.append(el('p',chapters[p.g-1]+' · § '+(j+1),'tag'),h,el('p',p.d,'muted'));cover.append(heading,ill);
 const copy=el('div',null,'lesson-copy');copy.append(el('h2','Разбираем тему'));p.body.forEach(x=>copy.append(el('p',x)));
 if(j===0)copy.append(link('Федеральная рабочая программа',setup.program,'source'));
 const ex=el('section',null,'example');ex.append(el('h3','Разобранный пример'),el('p',p.example));
 const launch=btn('Открыть практикум →',()=>briefing(j),'primary');const mission=el('section',null,'mission');mission.append(el('p','Интерактивная работа','tag'),el('h2',p.lab),el('p',p.brief),launch);if(progress.labs[j])mission.append(el('span',' ✓ Практикум выполнен','muted'));
 const test=el('section');const status=el('p',complete(j)?'✓ Параграф пройден':'Проверь расчёт и выполни практикум.','meter');status.setAttribute('role','status');test.append(el('h2','Проверь себя'),status);
 p.quiz.forEach(([question,answer,why],k)=>{
  const form=el('form'), fs=el('fieldset',null,'quiz'), q=el('legend',(k+1)+'. '+question),fb=el('p',null,'feedback'),actions=el('div',null,'row');
  fs.append(q);fb.setAttribute('role','status');let read;
  if(Array.isArray(answer)){const order=(j+k)%answer.length;const variants=answer.map((_,i)=>(i+answer.length-order)%answer.length);let value=null;variants.forEach(i=>{const l=el('label'), r=el('input');r.type='radio';r.name='question-'+k;r.value=i;r.addEventListener('change',()=>value=i);l.append(r,document.createTextNode(answer[i]));fs.append(l)}); read=()=>value==null?null:value===0;}
  else {const input=el('input');input.type='text';input.autocomplete='off';input.inputMode=String(answer).includes('/')?'text':'decimal';input.placeholder='Число, дробь или %';input.setAttribute('aria-label','Ответ: '+question);fs.append(input);read=()=>{if(!input.value.trim())return null;const n=approx(input.value);return Number.isFinite(n)&&Math.abs(n-approx(answer))<.000051;};}
  const submit=btn('Проверить',null,'primary');submit.type='submit';const help=btn('Показать разбор',()=>{fb.className='feedback';fb.textContent='Разбор: '+why;});
  actions.append(submit,help);fs.append(actions,fb);form.append(fs);
  if(progress.solved[j+':'+k]){fb.textContent='✓ Уже решено. Можно повторить.';fb.classList.add('good');}
  form.onsubmit=e=>{e.preventDefault();const valid=read();fb.classList.toggle('good',valid===true);fb.textContent=valid==null?'Сначала дай ответ.':valid?'✓ Верно. '+why:'Пока не сходится. Проверь условие или открой разбор.';if(valid){progress.solved[j+':'+k]=true;save();if(complete(j)){status.textContent='✓ Параграф пройден';const active=nav.querySelector('[aria-current=page]');if(!active.textContent.endsWith(' ✓'))active.append(' ✓');}}};
  test.append(form);
 });
 const footer=el('nav',null,'row footnav');footer.setAttribute('aria-label','Переход между параграфами');footer.append(link(j?'← § '+j+'. '+course[j-1].t:'← Оглавление',j?'#lesson-'+j:'#course','btn'),link(j+1<course.length?'§ '+(j+2)+'. '+course[j+1].t+' →':'К оглавлению →',j+1<course.length?'#lesson-'+(j+2):'#course','btn primary'));
 copy.append(ex,mission,test,footer);article.append(cover,copy);layout.append(aside,article);main.append(layout);if(focus){window.scrollTo(0,0);h.focus({preventScroll:true});}
}
function route(focus){const hash=location.hash;const match=hash.match(/^#lesson-(\d+)$/), legacy=hash.match(/^#topic-(\d+)-(\d+)$/);const j=match?Number(match[1])-1:legacy?course.findIndex((p,i)=>p.g===Number(legacy[1])&&course.slice(0,i+1).filter(x=>x.g===p.g).length===Number(legacy[2])):-1; if(j>=0&&j<course.length){renderLesson(j,focus)}else{
 if(!main.querySelector('.hero'))renderHome();
 if(hash==='#lab')via('lesson-'+setup.firstLab);else if(hash==='#practice')via('topics');
 else if(hash==='#topics'||/^#section-[1-6]$/.test(hash)||/^#unit-0[1-6]$/.test(hash)){const id=hash.replace(/^#unit-0/,'#section-');const target=document.getElementById(id.slice(1));if(target){target.scrollIntoView({block:'start'});if(hash==='#topics'&&focus)target.querySelector('h2').focus({preventScroll:true});}}
 else if(focus){window.scrollTo(0,0);main.querySelector('h1').focus({preventScroll:true});}
 }
}
function briefing(j){const p=course[j];labTitle.textContent=p.lab;labContent.replaceChildren(el('p','Что исследуем','tag'),el('p',p.brief),el('p','Модель можно повторять сколько угодно. Она не меняет отметки и данные аккаунта.','muted'));
 labContent.append(btn('Начать практикум',()=>{
  try{const req=dialog.requestFullscreen?.();if(req)req.catch(()=>{});}catch{}
  mountLab(j);
 },'primary'));if(!dialog.open)dialog.showModal();}
function closeLab(){const meeting=activeMath;activeMath=-1;activeFrame=null;if(document.fullscreenElement===dialog&&document.exitFullscreen){const p=document.exitFullscreen();p?.catch(()=>{});}if(dialog.open)dialog.close();if(meeting>=0&&location.hash==='#lesson-'+(meeting+1)){renderLesson(meeting,false);main.querySelector('.mission button')?.focus();}}
document.getElementById('lab-close').onclick=closeLab;dialog.addEventListener('cancel',e=>{e.preventDefault();closeLab();});
window.addEventListener('hashchange',()=>{if(dialog.open)closeLab();route(true)});
document.getElementById('main').addEventListener('click',e=>{const skip=e.target.closest('a[href="#topics"]');if(skip&&location.hash==='#topics'){e.preventDefault();document.getElementById('topics')?.scrollIntoView()}});
window.addEventListener('DOMContentLoaded',()=>{const portal=window.SchoolPortal;if(portal&&portal.savedToken()){portal.request('profile').then(r=>{const u=r.user;if(!u?.role)return;portal.render(u);const base=new URL('../',location.href);document.getElementById('subjectMenu').querySelectorAll('a[href]').forEach(a=>{a.href=new URL(a.getAttribute('href'),base).href;});}).catch(()=>{});}});



window.addEventListener('message',e=>{
 if(e.origin!==location.origin||!dialog.open||!activeFrame||e.source!==activeFrame.contentWindow||activeMath<0)return;
 const d=e.data;if(d?.kind!=='school.math.done'||d.subject!==setup.slug||d.mode!==Number(course[activeMath].mode.slice(5)))return;
 progress.labs[activeMath]=true;save();const n=labContent.querySelector('.frame-status');if(n)n.textContent='✓ Работа на стенде выполнена. Результат сохранён.';
});
function mountLab(j){
 const p=course[j];activeMath=j;activeFrame=null;
 if(p.mode.startsWith('embed')){
  const m=Number(p.mode.slice(5)),f=el('iframe',null,'lab-frame'),row=el('div',null,'row'),status=el('p','Выполни любое задание на этом стенде: результат сохранится здесь.','frame-status meter');
  status.setAttribute('role','status');f.title='Управляемая модель: '+p.lab;f.src=setup.slug+'-lab.html?v=practice1&embed=1&mode='+m;f.allow='fullscreen';f.setAttribute('allowfullscreen','');
  row.append(link('Открыть стенд целиком',setup.slug+'-lab.html?v=practice1&mode='+m+'#lab','btn'));row.firstChild.target='_blank';row.firstChild.rel='noopener';
  labContent.replaceChildren(MathBench.intro(document,p.brief),status,f,row);activeFrame=f;return;
 }
 const pane=el('section',null,'math-lab math-specimen'),controls=el('div',null,'math-controls'), drawing=el('div',null,'math-drawing'),read=el('p',null,'meter work-readout'),result=el('p',null,'feedback'),actions=el('div',null,'row'), log=el('ul',null,'math-log');
 result.setAttribute('role','status');pane.append(MathBench.intro(document,p.brief),controls,drawing,read,actions,result,log);labContent.replaceChildren(pane);
 const say=(s,ok=false)=>{result.className=ok?'feedback good':'feedback';result.textContent=s;};
 function pass(s){progress.labs[j]=true;save();say('✓ '+s,true);}
 const fmt=(n,d=2)=>Number(n.toFixed(d)).toLocaleString('ru-RU',{useGrouping:false});
 const rad=x=>x*Math.PI/180, zero=n=>Math.abs(n)<1e-8;
 const svg=(draw,label,altW=420,altH=220)=>MathBench.svg(draw,label,altW,altH),l=(d,c='#317b61',w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`,ball=(x,y,n,c='#3f816b')=>`<circle cx="${x}" cy="${y}" r="${n+2}" fill="#fdfcf3" stroke="${c}" stroke-opacity=".35" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${n-1}" fill="${c}" stroke="#fffdf3" stroke-width="1"/>`;
 const tx=(x,y,s)=>`<text x="${x}" y="${y}" fill="#254e42" text-anchor="middle" font-family="system-ui" font-size="13" font-weight="650" stroke="#fdfcf3" stroke-width="2.6" paint-order="stroke">${esc(s)}</text>`;
 const x=n=>210+n*(setup.slug==='geometry'?16:22),y=n=>110-n*16;
 const grid=()=>Array.from({length:17},(_,i)=>l('M'+x(i-8)+' 16V204','#d2e0d1',1)).join('')+Array.from({length:11},(_,i)=>l('M22 '+y(i-5)+'H398','#d2e0d1',1)).join('')+l('M20 110H403 M210 205V14 m-4 6 4 -6 4 6 M397 106l6 4 -6 4','#588178',1.7)+[-8,-6,-4,-2,2,4,6,8].map(t=>tx(x(t),124,t)).join('')+[-4,-2,2,4].map(t=>tx(192,y(t)+4,t)).join('')+tx(397,102,'x')+tx(223,25,'y');
 function curve(f,lo=-8,hi=8,stroke='#317b61'){let b='',prev=false;for(let i=0;i<=200;i++){const t=lo+(hi-lo)*i/200,z=f(t);if(!Number.isFinite(z)||Math.abs(z)>6){prev=false;continue;}b+=(prev?'L':'M')+x(t)+' '+y(z)+' ';prev=true;}return l(b,'#fffdf3',6)+l(b,stroke,3);}
 function axis(rows){
  let a=l('M25 111H395 m-7 -4 7 4 -7 4 M31 107l-6 4 6 4','#577f73',2)+Array.from({length:17},(_,i)=>l('M'+x(i-8)+' 105v12','#74937d',1)+tx(x(i-8),138,i-8)).join('');
  for(let i=0;i<rows.length;i++){const [from,to,left,right,stroke]=rows[i],h=83-i*24;a+=l('M'+x(from)+' '+h+'H'+x(to),stroke,5)+(!left&&left==null?l('M'+(x(from)+8)+' '+(h-5)+'l-8 5 8 5',stroke,2):'')+(right==null?l('M'+(x(to)-8)+' '+(h-5)+'l8 5 -8 5',stroke,2):'')+[ [from,left],[to,right] ].map(([v,f])=>f==null?'':`<circle cx="${x(v)}" cy="${h}" r="5" fill="${f?stroke:'#f1f5e9'}" stroke="${stroke}" stroke-width="2"/>`).join('');}
  return svg(a,'Числовая ось и отмеченные интервалы',420,159);
 }
 function range(c,draw){const [name,min,max,step,v]=c;const label=el('label'),o=el('span'),r=el('input');r.type='range';r.min=min;r.max=max;r.step=step;r.value=v;const val=()=>Number(r.value);function sync(){o.textContent=name+': '+fmt(val());r.setAttribute('aria-label',name);r.setAttribute('aria-valuetext',fmt(val()));}sync();label.append(o,r);controls.append(label);r.oninput=()=>{sync();draw();};val.reset=()=>{r.value=v;sync();};return val;}
 function select(c,draw){const [name,list,index]=c;const label=el('label',name+' '),s=el('select');list.forEach((v,i)=>{const a=el('option',v);a.value=i;s.append(a)});s.value=String(index);s.onchange=draw;label.append(s);controls.append(label);const val=()=>Number(s.value);val.reset=()=>s.value=String(index);return val;}
 if(p.mode.startsWith('logic')){
  const boards={
   logic0:['Что сохраняет корень x=0 в уравнении x(x−3)=0?',['Разбить произведение на два случая','Разделить уравнение на x без проверки','Прибавить 1 только к левой части'],'У произведения, равного нулю, хотя бы один множитель равен нулю.'],
   logic1:['В дробном уравнении (x²−1)/(x−1)=2 после умножения получено x=1. Что с ним?',['Отклонить: знаменатель равен нулю','Принять: преобразованное уравнение верно','Подставить 2 вместо x без вычислений'],'ОДЗ запрещает x=1. В этом примере других корней нет.'],
   logic2:['Меньшая сторона x, другая x+2. Площадь 48 см². Какая модель подходит?',['x(x+2)=48 при x>0','x+(x+2)=48','x(x+2)=48 при x<0'],'Площадь равна произведению длин; меньшая длина положительна.']
  };const [q,opts,w]=boards[p.mode];drawing.append(el('p','Выбери шаг решения','tag'),el('h3',q));
  const figure=el('div');const modes={
   logic0:()=>svg(l('M209 61V91 M110 91H308 M110 91V111 M308 91V111','#689385',2)+`<rect x="162" y="27" width="94" height="36" rx="8" fill="#c6dfcd" stroke="#719e86"/><rect x="62" y="111" width="96" height="44" rx="8" fill="#d0e6dd" stroke="#719e86"/><rect x="260" y="111" width="96" height="44" rx="8" fill="#eedab5" stroke="#a88652"/>`+tx(209,50,'x(x − 3) = 0')+tx(110,137,'первый множитель')+tx(308,137,'второй множитель'),'Два множителя в произведении',420,173),
   logic1:()=>svg(l('M45 95H376 m-8 -4 8 4 -8 4 M250 64V89','#638a7c',2)+[-3,-2,-1,0,1,2,3].map(t=>l('M'+(210+t*40)+' 91v8','#6b9689',1)+tx(210+t*40,123,t)).join('')+ball(250,95,6,'#a85e42')+tx(250,55,'кандидат x = 1'),'Кандидат в корни на числовой оси',420,149),
   logic2:()=>svg(`<rect x="116" y="48" width="185" height="111" rx="4" fill="#b9daca" stroke="#3b7c65" stroke-width="2.5"/><path d="M116 29H301m-185-4v8m185-8v8 M92 48V159m-4-111h8m-8 111h8" stroke="#705a43" fill="none"/>`+tx(209,21,'x + 2')+tx(79,106,'x')+tx(209,108,'48 см²'),'Измерительные отметки сторон прямоугольника',420,181)
  };figure.innerHTML=modes[p.mode]();drawing.append(figure);const row=el('div',null,'math-choices');
  opts.forEach((_,i)=>{const k=(i+(j%3))%3;row.append(btn(opts[k],()=>k===0?pass(w):say('Пока нет. Проверь ограничения и равносильность.')));});drawing.append(row);return;
 }
 const config={
  domain:[[['Под корнем x−k: k',-3,3,1,1],['Знаменатель x−b: b',-3,6,1,3]],([k,b])=>{const left=b<k?'[':b===k?'(':'[';const str=b>k?'['+k+'; '+b+') ∪ ('+b+'; +∞)':left+k+'; +∞)';return ['Область: '+str+(b>=k?' · x='+b+' исключён.':''),axis(b<k?[[k,8,true,null,'#388568']]:b===k?[[k,8,false,null,'#388568']]:[[k,b,true,false,'#388568'],[b,8,false,null,'#388568']]),b===k];},'Сделай начало области открытым: совмести нуль знаменателя с границей корня.'],
  family:[[['Функция',['y = x','y = |x|','y = √x','y = x³','y = 4/x'],0],['Сравнительное x',-4,4,1,2]],([c,t])=>{const fs=[x=>x,Math.abs,Math.sqrt,x=>x*x*x,x=>4/x],f=fs[c],v=f(t),cur=c===4?curve(f,-8,-.01)+curve(f,.01,8):curve(f);return ['При x = '+t+': '+(Number.isFinite(v)?'y = '+fmt(v):'функция не определена')+'.',svg(grid()+cur+(Number.isFinite(v)&&Math.abs(v)<6?ball(x(t),y(v),5,'#a46b32'):''),'График выбранной функции'),c===2&&t<0];},'Выбери корень и покажи x, которого нет в его области определения.'],
  discriminant:[[['b при x²+bx+c',-6,6,1,2],['c',-6,6,1,3]],([b,c])=>{const D=b*b-4*c,roots=D<0?[]:D===0?[-b/2]:[(-b-Math.sqrt(D))/2,(-b+Math.sqrt(D))/2];return ['D = '+D+'. '+(roots.length?'Корни: '+roots.map(v=>fmt(v)).join('; '):'Действительных корней нет.') ,svg(grid()+curve(t=>t*t+b*t+c)+roots.map(v=>ball(x(v),y(0),5,'#a46b32')).join(''),'Парабола и её пересечения с осью'),D===0];},'Добейся ровно одного пересечения параболы с осью x.'],
  biquad:[[['Первое значение t',-4,6,1,-1],['Второе значение t',-4,6,1,4]],([a,b])=>{const vals=[...new Set([a,b])].filter(t=>t>=0).flatMap(t=>t===0?[0]:[-Math.sqrt(t),Math.sqrt(t)]).sort((a,b)=>a-b);return ['t: '+a+' и '+b+' · действительные корни x: '+(vals.length?vals.map(v=>fmt(v)).join('; '):'нет')+'.',svg(grid()+vals.map(v=>ball(x(v),y(0),7,'#a46b32')).join(''),'Допустимые корни на оси'),vals.length===4];},'Подбери два разных положительных значения t, чтобы получилось четыре корня.'],
  linear:[[['Сдвиг второй прямой b',-6,6,1,-2]],([b])=>{const a=b/2;return ['y = x и y = −x + '+b+'. Точка ('+fmt(a)+'; '+fmt(a)+').',svg(grid()+curve(x=>x)+curve(x=>b-x,-8,8,'#a67541')+ball(x(a),y(a),6),'Пересечение двух прямых'),b===4];},'Подстрой вторую прямую так, чтобы пересечение было в (2;2).'],
  interval:[[['x > a: a',-5,5,1,-3],['x ≤ b: b',-5,5,1,1]],([a,b])=>['Общее решение: '+(a<b?'('+a+'; '+b+']':'пусто')+'.',axis([[a,8,false,null,'#8e8051'],[-8,b,null,true,'#6d8caa'],...(a<b?[[a,b,false,true,'#317b61']]:[])]),a===b],'Выставь равные границы и объясни, почему точка пересечения не входит.'],
  rational:[[['Нуль a',-5,5,1,2],['Запрет b',-5,5,1,-1]],([a,b])=>{const ranges=a===b?[[-8,b,null,false,'#388568'],[b,8,false,null,'#388568']]:a>b?[[-8,b,null,false,'#388568'],[a,8,true,null,'#388568']]:[[-8,a,null,true,'#388568'],[b,8,false,null,'#388568']];return ['Для (x−a)/(x−b) ≥ 0 закрашен допустимый нуль; x = '+b+' исключён.',axis(ranges),a===b];},'Совмести нуль и запрет. После сокращения проверь, почему исключённая точка остаётся.'],
  plane:[[['Верхняя граница y ≤ h',-3,5,1,2],['Абсцисса проверяемой точки',-4,4,1,0],['Ордината проверяемой точки',-3,5,1,1]],([h,a,b])=>{let mask=`<path d="M${x(-8)} ${y(h)}H${x(h)}L${x(-5)} ${y(-5)}H${x(-8)}Z" fill="#b9dbb9" opacity=".8"/>`;return ['y≥x: '+(b>=a?'да':'нет')+' · y≤h: '+(b<=h?'да':'нет')+'.',svg(mask+grid()+curve(t=>t)+l('M22 '+y(h)+'H396','#a67541',3)+ball(x(a),y(b),6),'Две границы и проверяемая точка'),(b>=a)!==(b<=h)];},'Выбери точку, которая удовлетворяет ровно одному условию.'],
  growth:[[['Процент за шаг',0,30,1,10],['Число шагов',1,8,1,2]],([r,n])=>{const vals=Array.from({length:n+1},(_,i)=>[1000*(1+r/100)**i,1000+i*10*r]);const max=Math.max(...vals.flat()),step=max>4000?2500: max>2100?1000:500, top=Math.ceil(max/step)*step,anchor=(x,z)=>[56+x*42,178-131*z/top],ticks=Array.from({length:Math.round(top/step)+1},(_,i)=>i*step),axes=ticks.map(v=>l('M53 '+anchor(0,v)[1]+'H407','#a9c2b5',1)+tx(29,anchor(0,v)[1]+4,v)).join('')+l('M53 39V179H408','#6d988a',1.7)+Array.from({length:n+1},(_,i)=>tx(anchor(i,0)[0],198,i)).join('')+tx(355,214,'номер шага');return ['Сложный рост: '+fmt(vals[n][0])+' · простая прибавка: '+fmt(vals[n][1])+'.',svg(axes+[0,1].map((i)=>l(vals.map((v,k)=>(k?'L':'M')+anchor(k,v[i]).join(' ')).join(' '),i?'#ad8452':'#317b61',2)).join('')+vals.map(([u,v],k)=>{const [a,b]=anchor(k,v),[,c]=anchor(k,u);return ball(a,b,4,'#a77742')+ball(a,c,4,'#347f68')+tx(a,213,k);}).join(''),'Точки двух моделей роста'),r===10&&n===2];},'Сравни две схемы после двух шагов по 10%.'],
  distance:[[['Абсцисса точки B',-4,6,1,1],['Ордината точки B',-4,6,1,3]],([a,b])=>{let u=a+1,v=b-2,m=[(a-1)/2,(b+2)/2];return ['AB = '+fmt(Math.hypot(u,v))+' · середина ('+fmt(m[0])+'; '+fmt(m[1])+').',svg(grid()+l('M'+x(-1)+' '+y(2)+'H'+x(a)+'V'+y(b),'#ad8452',2)+l('M'+x(-1)+' '+y(2)+'L'+x(a)+' '+y(b))+ball(x(-1),y(2),5)+tx(x(-1)-9,y(2)-11,'A')+ball(x(a),y(b),7)+tx(x(a)+10,y(b)-9,'B')+ball(x(m[0]),y(m[1]),4,'#ac793e'),'Катеты, отрезок и середина'),Math.hypot(u,v)===5];},'Найди положение B на расстоянии 5 от A(−1; 2).'],
  dot:[[['bₓ',-5,5,1,1],['bᵧ',-5,5,1,2]],([a,b])=>['(2;1) · ('+a+';'+b+') = '+(2*a+b)+'.',svg(grid()+l('M210 110L'+x(2)+' '+y(1))+l('M210 110L'+x(a)+' '+y(b),'#ad8452')+ball(x(2),y(1),5)+tx(x(2)+11,y(1)-8,'a')+ball(x(a),y(b),6,'#ad8452')+tx(x(a)-11,y(b)+12,'b'),'Два вектора с общим началом'),(a!==0||b!==0)&&2*a+b===0],'Сделай скалярное произведение нулевым, не выбирая нулевой вектор.'],

  circle:[[['x точки',-5,7,1,2],['y точки',-4,7,1,2]],([a,b])=>{const D=(a-1)**2+(b-2)**2,xx=t=>210+t*14,yy=t=>128-t*14;const zone=D===25?'на окружности':D<25?'внутри':'снаружи';return ['Расстояние² = '+D+'. Точка '+zone+'.',svg(l('M35 128H390 M210 16V209','#a5bba4',1)+`<circle cx="${xx(1)}" cy="${yy(2)}" r="70" fill="#b1cfba" fill-opacity=".42" stroke="#317b61" stroke-width="2"/>`+l('M'+xx(1)+' '+yy(2)+'L'+xx(a)+' '+yy(b),'#ad8452')+ball(xx(a),yy(b),6),'Окружность в сетке с одинаковым масштабом осей'),D===25];},'Найди точку на окружности радиуса 5 с центром (1;2).'],
  trig:[[['Угол, °',0,180,5,45]],([a])=>{const h=rad(a),X=210+78*Math.cos(h),Y=110-78*Math.sin(h);return ['sin = '+fmt(Math.sin(h),3)+' · cos = '+fmt(Math.cos(h),3)+'.',svg(`<circle cx="210" cy="110" r="78" fill="none" stroke="#91aaa0" stroke-width="2"/>`+l('M109 110H310 M210 20V194','#94ac99',1)+l('M210 110L'+X+' '+Y)+`<path d="M${X} ${Y}V110 M${X} ${Y}H210" fill="none" stroke="#9e6d3b" stroke-width="1.8" stroke-dasharray="4 4"/>`+ball(X,Y,7)+tx(X+12,Y-9,'P')+tx(313,116,'cos')+tx(226,24,'sin'),'Единичная окружность и проекции'),a===120];},'Поставь 120° и проверь знак косинуса.'],
  sines:[[['Угол A, °',15,120,5,40],['Угол B, °',15,135,5,65]],([a,b])=>{const c=180-a-b;if(c<=0)return ['Треугольник невозможен: сумма двух углов не меньше 180°.',svg(tx(210,108,'Недопустимая конфигурация'),'Нет треугольника'),false];const A=rad(a),B=rad(b),C=rad(c),side=6*Math.sin(B)/Math.sin(A),base=6*Math.sin(C)/Math.sin(A),k=140/Math.max(6,base,side),dist=k*side,px=115+dist*Math.cos(A),py=170-dist*Math.sin(A);
 return ['a = 6, b ≈ '+fmt(side)+' · C = '+c+'° · диаметр ≈ '+fmt(6/Math.sin(A))+'.',svg(`<path d="M115 170L${115+k*base} 170L${px} ${py}Z" fill="#85ba9b" fill-opacity=".52" stroke="#317b61" stroke-width="3"/>`+tx(103,185,'A')+tx(127+k*base,185,'B')+tx(px,py-10,'C'),'Треугольник по трём углам и стороне напротив A'),a===30&&b===90];},'Установи A=30° и B=90°. Сравни b с диаметром.'],
  area:[[['Сторона AB',2,10,1,5],['Сторона AC',2,10,1,6],['Угол между ними, °',15,165,5,40]],([a,b,t])=>{const X=190+b*12*Math.cos(rad(t)),Y=173-b*12*Math.sin(rad(t)),S=a*b*Math.sin(rad(t))/2;return ['Площадь ≈ '+fmt(S)+' кв. ед.',svg(`<path d="M190 173L${190+12*a} 173L${X} ${Y}Z" fill="#85ba9b" fill-opacity=".52" stroke="#317b61" stroke-width="3"/>`+l('M'+X+' '+Y+'V173'+(X<190?'H190':X>190+12*a?'H'+(190+12*a):''),'#ad8452',2)+ball(X,Y,5)+tx(X+12,Y-8,'C')+tx(X+18,(173+Y)/2,'h')+tx(190,193,'A')+tx(190+12*a,193,'B'),'Треугольник и высота к основанию'),a===10&&b===8&&t===150];},'Найди площадь 20 для сторон 10 и 8 при тупом угле.'],
  sector:[[['Радиус',1,8,1,4],['Угол, °',10,350,5,45]],([r,a])=>{const t=rad(a),R=r*11,X=210+R*Math.cos(t),Y=110+R*Math.sin(t);return ['Длина дуги ≈ '+fmt(r*t)+' · площадь ≈ '+fmt(r*r*t/2)+'.',svg(`<circle cx="210" cy="110" r="${R}" fill="#deebe0" stroke="#82a995"/><path d="M210 110H${210+R} A${R},${R} 0 ${a>180?1:0} 1 ${X} ${Y}Z" fill="#96c4a4" stroke="#3b7c65" stroke-width="2"/>`,'Выделенный сектор окружности'),r===6&&a===60];},'Установи r=6 и угол 60°, затем сравни 2π и 6π.'],
  scale:[[['Коэффициент масштаба',.5,3,.25,1.5]],([k])=>['Отношение длин: '+fmt(k)+' · отношение площадей: '+fmt(k*k)+'.',svg(`<rect x="76" y="119" width="40" height="40" fill="#93bdad" stroke="#317b61" stroke-width="2.5"/><rect x="213" y="${159-40*k}" width="${40*k}" height="${40*k}" fill="#ebd1a2" stroke="#a67541" stroke-width="2.5"/>`+tx(96,184,'исходная')+tx(213+20*k,184,'образ'),'Два квадрата в заданном масштабе'),k===2],'Подбери увеличение длин в два раза и проверь, во сколько раз изменится площадь.'],
  proof:[[['Ордината Q на оси',-5,5,1,1]],([q])=>{const h=Math.hypot(3,q-2);return ['QP = QP′ ≈ '+fmt(h)+'. Отражение оставляет Q неподвижной.',svg(grid()+l('M210 '+y(q)+'L'+x(3)+' '+y(2)+' M210 '+y(q)+'L'+x(-3)+' '+y(2))+ball(210,y(q),7)+ball(x(3),y(2),6)+ball(x(-3),y(2),6),'Равные расстояния от точки оси до симметричных точек'),q===2];},'Поставь Q на ту же горизонталь, что P, и сравни расстояния до и после изменения.']
 }[p.mode];
 if(!config){say('Модель не найдена.');return;}
 const inputs=config[0].map(c=>Array.isArray(c[1])?select(c,draw):range(c,draw));let chosen=false,last='';
 function draw(){const [label,pic,ok]=config[1](inputs.map(fn=>fn()));chosen=ok;last=label;read.textContent=label;read.setAttribute('role','status');drawing.innerHTML=pic;}
 actions.append(btn('Записать наблюдение',()=>{if(log.lastChild?.textContent===last)return;if(log.children.length>=5)log.firstChild.remove();log.append(el('li',last));}),btn('Проверить условие',()=>{if(!chosen){say('Пока условие не выполнено. Измени настройки и сверь наблюдение.');return;}pass('Условие выполнено. '+last);},'primary'),btn('Исходные настройки',()=>{inputs.forEach(v=>v.reset());say('');draw();}));
 controls.before(el('p',config[2],'math-goal'));
 draw();
}
route(false);

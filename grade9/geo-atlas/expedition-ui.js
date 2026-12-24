(function(G){
'use strict';
const M=G.geoExpeditionModel;
if(!M)return;
const key='school.geo9.expedition.rails.1';
let memory=M.empty();
function read(){
 try{const x=localStorage.getItem(key);if(x)memory=M.normalize(JSON.parse(x));}catch{}
 return M.normalize(memory);
}
function save(state){memory=M.normalize(state);try{localStorage.setItem(key,JSON.stringify(memory));}catch{}}
G.geoExpeditionRead=read;
const el=(tag,c,t)=>{const a=document.createElement(tag);if(c)a.className=c;if(t!==undefined)a.textContent=t;return a;};
const link=(text,n)=>{const a=el('a','geox-lesson',text);a.href='#urok-'+n;return a;};
const btn=(text,cls,fn,id)=>{const a=el('button',cls,text);a.type='button';a.onclick=fn;if(id)a.dataset.geox=id;return a;};
const pad=n=>String(n).padStart(2,'0');
const stageTag=['Партия','Маршрут','Меры'];
const cost=(n)=>n+' б.',hours=(n)=>n+' ч';
const plantKey=id=>'supplier-'+id,modeKey=id=>'mode-'+id;
function metricCard(label,val,max,ready){
 const d=el('div','geox-metric');
 d.append(el('span','',label),el('strong','',val==null?'—':val),el('small','',val==null?'До '+max:'из '+max));
 if(ready&&val!=null&&val>max)d.classList.add('above');
 if(ready&&val!=null&&val<=max)d.classList.add('within');
 return d;
}
function makeLayer(title,note,points=[],lines=[]){return {title,note,points,lines};}
function feature(id,title,xy,note,color,radius=7){return [title,...xy,note,{id,color,radius}];}
const town=(id,description,color,r)=>feature(id,M.towns[id].name,M.towns[id].xy,description,color,r);
const mapNote='Города реальные. Связи и условия поставок в этой экспедиции условные: линии не точные трассы.';
function line(title,via,color,dashed=false){
 return {title,points:via.map(id=>M.towns[id].xy),color,width:dashed?2.3:4,opacity:.93,dash:dashed?[6,5]:[]};
}
function transportLine(state,id,r){
 const v=M.modes[id];
 // Curve shared parallel corridors slightly to distinguish options at wide scales.
 const points=r.via.map(a=>M.towns[a].xy);
 const off=id==='road'?.33:id==='rail'?-.30:.08;
 const shaped=points.flatMap((p,i)=>{
  if(i===points.length-1)return [p];
  const q=points[i+1];return [p,[(p[0]+q[0])/2+off*.45,(p[1]+q[1])/2+off]];
 });
 return {title:v.name,points:shaped,color:v.color,width:state.mode===id?4.8:3.1,opacity:state.mode&&state.mode!==id?.68:.96,dash:id==='road'?[2,5]:id==='river'?[7,3]:[]};
}
function layers(state,calc){
 const {step,supplier,mode,season}=state,s=calc.supplier;
 const destination=town('kazan','Стройка получает общую партию рельсов.','#836634',9);
 const plants=Object.entries(M.suppliers).map(([id,p])=>feature(plantKey(id),p.name,M.towns[p.origin].xy,p.detail,id===supplier?'#26714d':'#a66a45',id===supplier?10:7));
 if(step===0)return [
  makeLayer('Комбинаты и стройка','Сравни вклад комбинатов: цена, время до склада и нагрузка на среду.',[...plants,destination]),
  makeLayer('Подвоз до склада',mapNote,[...plants,destination,...Object.values(M.suppliers).map(x=>town(x.hub,'Промежуточный склад в учебной задаче.','#3f6b66'))],Object.entries(M.suppliers).map(([id,x])=>line('Подвоз до склада',[x.origin,x.hub],supplier===id?'#268259':'#9e7350',true)))
 ];
 if(step===1){
  const route=calc.route, hub=town(s.hub,'Склад принимает рельсы от комбината. Отсюда начинается второй этап.','#8d5b39',9);
  return [
   makeLayer('Варианты доставки',mapNote,[hub,destination,...Object.entries(M.modes).map(([id,x],i)=>{
    const a=M.towns[s.hub].xy,b=M.towns.kazan.xy,r=M.route(state,id);
    const pos=[(a[0]+b[0])/2+i*.4-.4,(a[1]+b[1])/2+(i-1)*.52];
    const label=r?x.name:x.name+' · закрыта';
    return feature(modeKey(id),label,pos,x.detail,r?(id===mode?'#29805a':x.color):'#77756e',mode===id?10:7);
   })],Object.keys(M.modes).map(id=>[id,M.route(state,id)]).filter(([,r])=>r).map(([id,r])=>transportLine(state,id,r))),
   makeLayer('Выбранный маршрут',route?mapNote:'Сначала выбери способ перевозки.',[hub,destination,...(route?route.via.slice(1,-1).map(a=>town(a,'Узел учебного маршрута.','#386c60')):[])],route?[transportLine(state,mode,route)]:[])
  ];
 }
 const r=calc.route, m=M.modes[mode], o=M.towns[s.origin].xy;
 const src=town(s.origin,'Комбинат. Меры в этом сценарии меняют его вклад, но не убирают след транспорта.','#a8603b',10);
 const impact=(id,word,base,after,limit,offset,color)=>makeLayer(word,'Метки показывают учебные точки наблюдения, а показатели суммируют вклад завода и транспорта. Это не карта реальных загрязнений.',
 [src,feature(id,word==='Вода'?'Условный створ ниже по течению':'Условный пост наблюдения', [o[0]+offset[0],o[1]+offset[1]],'Индекс проекта: было '+base+', стало '+after+'. Предел '+limit+'.',after>limit?'#b96b44':'#338255',10)],
 [{title:'Условная связь с точкой наблюдения',points:[[...o],[o[0]+offset[0],o[1]+offset[1]]],color,width:2.4,dash:[4,5]}]);
 return [
  impact('impact-water','Вода',calc.baseWater,calc.water,calc.limit.water,s.origin==='cher'?[.22,-.27]:[-.10,-.27],'#267ca0'),
  impact('impact-air','Воздух',calc.baseAir,calc.air,calc.limit.air,[.26,.19],'#916a43'),
  makeLayer('Весь маршрут',mapNote,[src,town(s.hub,'Промежуточный склад.','#895d3e'),destination],[line('Подвоз до склада',[s.origin,s.hub],'#936239',true),transportLine(state,mode,r)])
 ];
}
G.geoExpeditionMount=function(root,lessonProvider,{onClose}={}){
 let state=read(),disposer=null,dead=false,resetArmed=false;
 const shell=el('div','geox-shell'), top=el('div','geox-top'), brand=el('div','geox-brand'), head=el('div','geox-header');
 brand.append(el('span','geox-emblem','Г'),el('span','','География / Экспедиция'));
 const close=btn('Выйти','geox-close',()=>onClose?.(),'close');top.append(brand,close);
 const band=el('section','geox-hero'), title=el('h2','', 'Рельсы для нового участка');title.id='geoExpeditionTitle';
 const bandText=el('p','','Собери одну поставку в Казань: выбери комбинат, способ доставки и меры для воды и воздуха.');
 band.append(el('p','geox-cap','УЧЕБНАЯ ЭКСПЕДИЦИЯ · КАЗАНЬ'),title,bandText);
 const nav=el('ol','geox-progress');nav.setAttribute('aria-label','Этапы экспедиции');
 const metrics=el('div','geox-dashboard');metrics.setAttribute('aria-live','polite');metrics.setAttribute('aria-label','Показатели проекта');
 const body=el('div','geox-body'), grid=el('div','geox-grid'), work=el('section','geox-work'), choice=el('div','geox-choice'), mapArea=el('section','geox-map-card'), mapTop=el('div','geox-map-top'), mapTitle=el('h3','','Атлас экспедиции'),
 mapLabel=el('span','geox-map-label'), mapMount=el('div','geox-map'), footer=el('div','geox-actions'), prompt=el('h3','geox-question'), brief=el('p','geox-brief'), theory=el('div','geox-theory'), choices=el('div','geox-choices'),
 summary=el('section','geox-summary'), message=el('p','geox-message'), journal=el('details','geox-journal'), journalHeading=el('summary','','Журнал решений'), notes=el('ol','geox-journal-items');
 message.setAttribute('role','status');prompt.tabIndex=-1;
 const back=btn('Назад','geox-button',()=>apply('back',null,{move:true}),'back');
 const next=btn('Дальше','geox-primary',()=>apply('next',null,{move:true}),'next');
 footer.append(back,next);choice.append(prompt,brief,theory,choices,message,footer);work.append(choice,summary);
 const jump=btn('К решению','geox-jump',()=>{
  const target=state.step===3?summary.querySelector('h3'):prompt;
  target?.focus({preventScroll:true});work.scrollIntoView({block:'start'});
 },'jump');
 mapTop.append(mapTitle,mapLabel,jump);mapArea.append(mapTop,mapMount);
 grid.append(mapArea,work);journal.append(journalHeading,notes);
 const disclaimer=el('p','geox-disclaimer','Учебная модель. Цены, часы, индексы и маршруты условны. Индексы складывают вклад производства и перевозки, а меры снижают только вклад производства.');
 const reset=btn('Новая экспедиция','geox-button geox-reset',()=>{
  if(!resetArmed){resetArmed=true;reset.textContent='Подтвердить сброс';message.textContent='Текущий план будет заменён новым.';return;}
  apply('reset',null,{move:true});
 },'reset');
 const resetZone=el('div','geox-reset-zone');resetZone.append(disclaimer,reset);
 body.append(band,nav,metrics,grid,journal,resetZone);shell.append(top,body);root.replaceChildren(shell);
 function apply(type,value,{move=false}={}){
  const old=state,active=document.activeElement?.dataset?.geox;
  const draft=M.reduce(state,type,value),changed=JSON.stringify(draft)!==JSON.stringify(old);
  if(!changed){
   if(type==='mode'&&!M.available(state.season,value))message.textContent='Зимой баржа недоступна. Выбери наземную перевозку.';
   return;
  }
  state=draft;save(state);resetArmed=false;reset.textContent='Новая экспедиция';message.textContent='';
  const phase=old.step!==state.step;
  draw(phase);
  if(move&&phase)requestAnimationFrame(()=>{
   const focus=state.step===3?summary.querySelector('h3'):prompt;
   focus?.focus({preventScroll:true});
   const top=grid.offsetTop-body.offsetTop;
   if(body.scrollTop>top+12)grid.scrollIntoView({block:'start'});
  });
  else if(active){[...root.querySelectorAll('[data-geox]')].find(x=>x.dataset.geox===active)?.focus({preventScroll:true});}
 }
 function chip(id,name,active,fn){
  const b=btn(name,'geox-chip',fn,id);
  b.setAttribute('aria-pressed',String(active));return b;
 }
 function pillRow(name,keys){
  const g=el('div','geox-chiprow');g.setAttribute('role','group');g.setAttribute('aria-label',name);g.append(...keys);return g;
 }
 function card(id,name,details,labels,pressed,fn,disabled=false){
  const b=btn('','geox-card',fn,id);
  const title=el('span','geox-card-title',name), desc=el('span','geox-card-description',details), stats=el('span','geox-card-stats');
  stats.append(...labels.map(x=>el('span','',x)));
  b.append(title,desc,stats);b.setAttribute('aria-pressed',String(pressed));b.disabled=disabled;
  return b;
 }
 function row(t,detail){
  const li=el('li','');li.append(el('b','',t),el('span','',detail));notes.append(li);
 }
 function draw(refit=false){
  const c=M.calculate(state),stage=M.stages[state.step];
  choice.hidden=state.step===3;summary.hidden=state.step!==3;jump.textContent=state.step===3?'К итогу':'К решению';
  nav.replaceChildren(...M.stages.map((s,i)=>{
   const li=el('li',(i===state.step?'current':i<state.step?'passed':''));
   const mark=el('b','',i<state.step?'✓':pad(i+1));
   if(i===state.step)li.setAttribute('aria-current','step');
   const b=btn(s.name,'geox-step',()=>apply('edit',i,{move:true}),'go-'+i);
   b.disabled=i>=state.step;
   b.prepend(mark);
   li.append(b);return li;
  }),el('li','geox-finish-label'+(state.step===3?' current':''),'Итог'));
  metrics.replaceChildren(metricCard('Бюджет, б.',state.supplier?c.cost:null,c.limit.budget,state.step>0),
   metricCard('Срок, ч.',state.supplier?c.time:null,c.limit.deadline,state.step>0),
   metricCard('Вода, индекс',c.water,c.limit.water,state.step>=2),metricCard('Воздух, индекс',c.air,c.limit.air,state.step>=2));
  if(stage){
   mapLabel.textContent=state.step===0?'Комбинаты и склады':state.step===1?'Поволжье · '+c.limit.name.toLocaleLowerCase('ru'):'Вода и воздух';
   prompt.textContent=stage.question;
   choices.replaceChildren();theory.replaceChildren(link('Теория · урок '+stage.lesson,stage.lesson));
   if(state.step===0){
    brief.textContent='Сначала сравни комбинаты. Выбирая сезон, ты меняешь срок заказа и доступность реки.';
    choices.append(pillRow('Сезон',Object.entries(M.seasons).map(([id,v])=>chip('season-'+id,v.name,id===state.season,()=>apply('season',id)))));
    choices.append(...Object.entries(M.suppliers).map(([id,s])=>card(plantKey(id),s.name,s.detail,[cost(s.cost),hours(s.time),'Склад: '+M.towns[s.hub].name],id===state.supplier,()=>apply('supplier',id))));
    next.textContent='Перейти к перевозке';next.disabled=!state.supplier;back.hidden=true;
   }else if(state.step===1){
    const from=M.towns[c.supplier.hub].name;
    brief.textContent='На складе в городе '+from+' уже заложены '+cost(c.supplier.cost)+' и '+hours(c.supplier.time)+'. Выбери путь от склада до Казани.';
    choices.append(...Object.entries(M.modes).map(([id,v])=>{
     const r=M.route(state,id);
     return card(modeKey(id),v.name,v.detail,r?[ '+'+cost(r.cost),'+'+hours(r.time),'Вода +'+r.water,'Воздух +'+r.air]:['Маршрут закрыт зимой'],state.mode===id,()=>apply('mode',id),!r);
    }));
    next.textContent='Перейти к экологии';next.disabled=!state.mode;back.hidden=false;
   }else{
    brief.textContent='Можно выбрать до двух мер на заводе. Смотри, как они меняют показатели вверху и на карте.';
    choices.append(...Object.entries(M.measures).map(([id,v])=>card('measure-'+id,v.name,v.detail,['+'+cost(v.cost),'+'+hours(v.time),v.water?'Вода −'+v.water:'Воздух −'+v.air],state.measures.includes(id),()=>apply('measure',id),state.measures.length>=2&&!state.measures.includes(id))));
    next.textContent='Проверить поставку';next.disabled=false;back.hidden=false;
   }
  }else{
   mapLabel.textContent='Итоговый маршрут';summary.replaceChildren();
   const h=el('h3','',c.pass?'Заказ выполнен':'Заказ требует доработки');h.tabIndex=-1;
   summary.append(el('p','geox-cap','РЕШЕНИЕ ПО ЗАКАЗУ'),h,
    el('p','geox-brief',c.pass?'Рельсы дошли до Казани вовремя. Все четыре ограничения соблюдены.':'Партия собрана, но не все условия заказа соблюдены. Посмотри, какие ограничения превышены.'));
   const scores=el('ul','geox-checks');
   const items=[['cost','Бюджет',cost(c.cost),cost(c.limit.budget)],['time','Срок',hours(c.time),hours(c.limit.deadline)],['water','Вода',String(c.water),String(c.limit.water)],['air','Воздух',String(c.air),String(c.limit.air)]];
   for(const [id,t,value,cap] of items){
    const q=el('li',c.check[id]?'ok':'fail');
    q.append(el('b','',t),el('span','',value+' / '+cap+' · '+(c.check[id]?'в пределах':'выше лимита')));
    scores.append(q);
   }
   summary.append(scores);
   if(!c.pass)summary.append(el('p','geox-hint',!c.check.cost||!c.check.time?'Сравни более дешёвый или быстрый путь. Другой комбинат тоже изменит бюджет и оставшееся время.':'Добавь меру именно для того показателя, который превышен, или измени способ доставки.'));
   const edit=el('div','geox-actions geox-summary-actions');edit.append(btn('Изменить меры','geox-primary',()=>apply('edit',2,{move:true}),'edit-2'),btn('Изменить маршрут','geox-button',()=>apply('edit',1,{move:true}),'edit-1'));
   summary.append(edit);
  }
  notes.replaceChildren();
  row('Сезон',c.limit.name+' · до '+hours(c.limit.deadline)+' / '+cost(c.limit.budget));
  row('Производство',c.supplier?c.supplier.name+' → склад в городе '+M.towns[c.supplier.hub].name+' · '+hours(c.supplier.time)+' / '+cost(c.supplier.cost):'Площадка ещё не выбрана.');
  row('Доставка',c.route?M.modes[state.mode].name+' · '+c.route.via.map(id=>M.towns[id].name).join(' → ')+' · '+hours(c.route.time)+' / '+cost(c.route.cost):'Способ доставки ещё не выбран.');
  row('Экология',state.measures.length?state.measures.map(id=>M.measures[id].name).join('; ')+' · вода '+c.baseWater+' → '+c.water+', воздух '+c.baseAir+' → '+c.air:'Меры ещё не выбраны.');
  const ll=layers(state,c);
  if(disposer)disposer.updateLayers(ll,{refit,...(refit?{initialLayer:state.step===3?2:0}:{})});
  else if(typeof G.geoAtlasV2==='function')disposer=G.geoAtlasV2(mapMount,lessonProvider(stage?.lesson||30),ll,{compact:false,editorial:true,initialLayer:state.step===3?2:0,showPointInfo:true,onPoint({id}){
    if(state.step===0&&typeof id==='string'&&id.startsWith('supplier-'))apply('supplier',id.slice(9));
    if(state.step===1&&typeof id==='string'&&id.startsWith('mode-'))apply('mode',id.slice(5));
   }});
  else mapMount.textContent='Карта не загрузилась; выбери вариант в списке.';
 }
 draw();
 return ()=>{if(dead)return;dead=true;disposer?.();root.replaceChildren();};
};
})(globalThis);

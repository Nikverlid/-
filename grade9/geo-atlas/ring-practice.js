(function(G){
'use strict';
const towns={
 v:{name:'Владимир',coords:[40.41,56.13],note:'Исторический город на Клязьме и отправная точка задания.'},
 s:{name:'Суздаль',coords:[40.44,56.42],note:'Исторический город к северу от Владимира; ближайшая метка из предложенных городов Золотого кольца.'},
 i:{name:'Иваново',coords:[40.97,57.0],note:'Город Золотого кольца, но он заметно дальше от Владимира, чем Суздаль.'},
 y:{name:'Юрьев-Польский',coords:[39.68,56.50],note:'Город к северо-западу от Владимира, не входит в классическую восьмёрку Золотого кольца.'},
 k:{name:'Ковров',coords:[41.32,56.36],note:'Город к востоку от Владимира, не входит в классическую восьмёрку Золотого кольца.'}
};
const scenarios=[
 {title:'Три группы в одном сеансе',desc:'Автобус организован. Все 36 туристов приходят к 12:00.',bus:true,slots:[36,0]},
 {title:'Два сеанса, без организованного переезда',desc:'На 12:00 и 13:00 записано по 18 человек. Проезд между городами не предусмотрен.',bus:false,slots:[18,18]},
 {title:'Автобус и два сеанса',desc:'На 12:00 и 13:00 записано по 18 человек. Автобус привозит обе группы к началу их сеансов.',bus:true,slots:[18,18]}
];
const point=(id,visited)=>[towns[id].name,...towns[id].coords,towns[id].note,{id,radius:visited?9:7,color:visited?'#ba683e':'#24694f'}];
const mapSkin=(stage)=>[{title:'Владимир и окрестности',note:'Метки городов · линия маршрута схематическая',points:Object.keys(towns).map((id)=>point(id,id==='v'&&stage>0||id==='s'&&stage>1)),lines:stage>1?[{points:[towns.v.coords,towns.s.coords],color:'#ae5b37',width:4,dash:[7,5]}]:[]}];
const el=(tag,c,txt)=>{const a=document.createElement(tag);if(c)a.className=c;if(txt!==undefined)a.textContent=txt;return a;};
const button=(txt,fn,c='ring-button')=>{const b=el('button',c,txt);b.type='button';b.onclick=fn;return b;};
G.geoRingPractice=function(root,l,{onComplete}){
 let step=0, selected=-1, map, feedback=el('p','ring-feedback');feedback.setAttribute('role','status');
 const shell=el('div','ring-shell'), banner=el('section','ring-banner'), rail=el('div','ring-rail'), grid=el('div','ring-grid');
 banner.append(el('span','ring-kicker','УЧЕБНЫЙ МАРШРУТ · ЗОЛОТОЕ КОЛЬЦО'),el('h2','','Маршрут без перегрузки'),el('p','','Ты организуешь поездку для 36 человек. Найди на карте два города, затем выбери переезд и время посещения музея.'));
 const panel=el('section','ring-panel'), field=el('section','ring-field'), mapRoot=el('div','ring-map'), note=el('p','ring-map-note','Оранжевым выделены выбранные остановки. Пунктир показывает связь между городами, а не точную трассу автобуса.');
 field.append(el('h3','','Карта маршрута'),mapRoot,note);grid.append(panel,field);shell.append(banner,rail,grid);root.replaceChildren(shell);
 const stepNames=['Старт','Второй город','План поездки'];
 function head(){
  rail.replaceChildren(...stepNames.map((x,i)=>{
   const a=el('span',i===step?'current':i<step?'past':'',String(i+1).padStart(2,'0')+'  '+x);if(i===step)a.setAttribute('aria-current','step');return a;
  }));
 }
 function msg(txt,kind){feedback.className='ring-feedback '+kind;feedback.textContent=txt;}
 function pick(id){
  if(step>=2||!towns[id])return;
  const expected=step===0?'v':'s';
  if(id!==expected){msg(towns[id].note+' Попробуй другую метку.','wrong');return;}
  step++;
  map?.updateLayers(mapSkin(step));
  draw();
  panel.querySelector('h3')?.focus({preventScroll:true});
  if(step===1)msg('Владимир отмечен как старт. Теперь найди вторую остановку.','ok');
 }
 function draw(){
  head();msg('','');
  const h=el('h3','',step===0?'Найди город отправления':step===1?'Найди ближайшую остановку':'Проверь, как поедут группы');
  h.tabIndex=-1;
  panel.replaceChildren(el('span','ring-panel-kicker','ШАГ '+(step+1)+' ИЗ 3'),h);
  if(step<2){
   panel.append(el('p','',step===0?'Экскурсия начинается во Владимире. Нажми его метку на карте.':'От Владимира едем в ближайший из отмеченных городов классического Золотого кольца к северу. Рядом есть и города, которые в классический маршрут не входят.'));
   if(step===1)panel.append(el('p','ring-tip','Если названия наложились, приблизь карту. Нажатие на неподходящую метку подскажет, чем город отличается.'));
   // A screen-reader and keyboard equivalent of selecting the same map markers.
   const alternatives=el('details','ring-a11y');
   alternatives.append(el('summary','','Выбрать метку из списка'));
   const labels={v:'Владимир, стартовая точка',s:'Суздаль, рядом к северу',i:'Иваново, дальше к северо-востоку',y:'Юрьев-Польский, к северо-западу',k:'Ковров, к востоку'};
   for(const id of ['i','k','s','v','y'])alternatives.append(button(labels[id],()=>pick(id)));
   panel.append(feedback,alternatives);return;
  }
  panel.append(el('p','','Маршрут на карте: Владимир → Суздаль. В учебной задаче музей принимает не более 20 человек за сеанс. Нужен также организованный переезд между городами.'));
  const plans=el('div','ring-plans');plans.setAttribute('role','group');plans.setAttribute('aria-label','Планы поездки');
  const submit=button('Проверить и завершить',()=>{if(selected<0||panel.classList.contains('ring-finished'))return;const p=scenarios[selected];
   if(!p.bus){msg('Музей не перегружен, но нет организованного переезда между выбранными городами.','wrong');return;}
   if(p.slots.some(n=>n>20)){msg('В первый сеанс придут 36 человек. Лимит 20, значит на 16 человек больше допустимого.','wrong');return;}
   onComplete();panel.classList.add('ring-finished');submit.disabled=true;
   for(const b of plans.children)b.disabled=true;
   msg('Практикум выполнен. Маршрут собран на карте, переезд организован, в каждом сеансе по 18 человек при лимите 20.','ok');
   feedback.tabIndex=-1;feedback.focus({preventScroll:true});
  },'ring-button ring-primary');
  submit.disabled=true;
  scenarios.forEach((p,i)=>{
   const b=button('',()=>{selected=i;[...plans.children].forEach((a,j)=>a.setAttribute('aria-pressed',String(j===i)));submit.disabled=false;msg('','');},'ring-plan');
   b.setAttribute('aria-pressed','false');b.append(el('b','',p.title),el('span','',p.desc));plans.append(b);
  });
  panel.append(plans,submit,feedback);
 }
 draw();
 map=G.geoAtlasV2(mapRoot,l,mapSkin(0),{compact:true,center:[40.42,56.52],zoom:22,onPoint({id}){pick(id);},guided:true});
 return ()=>{map?.();root.replaceChildren();};
};
})(globalThis);

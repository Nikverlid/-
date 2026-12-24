/* Scenario-based freight planning on the shared, real geography atlas. */
(function(){
'use strict';
const ui=(tag,cl,t)=>{const a=document.createElement(tag);if(cl)a.className=cl;if(t!==undefined)a.textContent=t;return a;};
const names={rail:'Железная дорога',road:'Автодорога',water:'Речной транспорт',sea:'Морской транспорт',air:'Авиация',pipeline:'Трубопровод'};
const hues={rail:'#326c7b',road:'#8b5a44',water:'#265993',sea:'#265993',air:'#735794',pipeline:'#a4543d'};
const seasonNames={summer:'Летняя навигация',winter:'Зимний сезон',autumn:'Осенний сезон',spring:'Весенний сезон'};
const number=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2});
const fmt=(x,s)=>Number.isFinite(Number(x))&&x!==null&&x!==undefined?number.format(Number(x))+(s?' '+s:''):'—';
const pointNote=(node,at)=>node===at?'Текущая точка маршрута':'Транспортный узел учебной сети';
window.geoTransportPractice=function(root,lesson,{onComplete}={}){
 if(!root)throw TypeError('Transport practice root is required');
 if(root._geoTransport)root._geoTransport();
 const M=window.geoTransportModel;
 if(!M?.nodes||!Array.isArray(M?.scenarios)||!M.scenarios.length||!Array.isArray(M?.edges)||typeof M.evaluate!=='function'||typeof window.geoAtlasV2!=='function'){
  root.replaceChildren(ui('p','rt-empty','Не удалось открыть транспортную лабораторию. Обнови страницу и попробуй снова.'));
  return ()=>{};
 }
 const abort=new AbortController(),{signal}=abort;
 const on=(a,k,fn)=>a.addEventListener(k,fn,{signal});
 // Dynamic cards use property listeners, allowing discarded card trees to be collected.
 const btn=(text,cls,fn)=>{const b=ui('button',cls,text);b.type='button';b.onclick=fn;return b;};
 const shell=ui('section','rt'), task=ui('div','rt-task'), top=ui('div','rt-top'), heading=ui('div'), scenarioForm=ui('label','rt-scenario','Сценарий'), scenarioSelect=ui('select');
 const shellTitle=ui('h2','', 'Грузовой диспетчер');
 heading.append(ui('div','rt-kicker','Транспортная лаборатория · урок 26'),shellTitle);
 scenarioSelect.setAttribute('aria-label','Выбрать сценарий перевозки');
 M.scenarios.forEach(x=>{const o=ui('option','',x.title);o.value=x.id;scenarioSelect.append(o);});
 scenarioForm.append(scenarioSelect);top.append(heading,scenarioForm);task.append(top);
 const brief=ui('p','rt-brief'), badges=ui('div','rt-badges');task.append(brief,badges);
 const con=ui('div','rt-grid'), west=ui('div','rt-west'), east=ui('aside','rt-east'), atlasroot=ui('div','rt-map');
 const mapTop=ui('div','rt-map-header'), legend=ui('div','rt-maplegend'), legendTitle=ui('b','','Учебная сеть'), showLabel=ui('label','rt-show','Показать закрытые связи'), showClosed=ui('input');
 showClosed.type='checkbox';showClosed.checked=true;showLabel.prepend(showClosed);mapTop.append(legendTitle,showLabel);
 const seasonal=ui('span','rt-season-badge');
 const seasonKey=ui('span','rt-legend-dashed','Закрыто / мало места');
 const selectedKey=ui('span','rt-legend-route','Собранный маршрут');
 const possibleKey=ui('span','rt-legend-open','Доступное продолжение');
 legend.append(seasonal,possibleKey,seasonKey,selectedKey);
 west.append(mapTop,atlasroot,legend);
 const current=ui('h3','rt-current'), instructions=ui('p','rt-instructions'), via=ui('ol','rt-via');
 via.setAttribute('aria-label','Собранный маршрут');
 const stats=ui('div','rt-stats'), time=ui('b'), cost=ui('b'), transfer=ui('b');
 for(const [a,t] of [[time,'В дороге'],[cost,'Расходы'],[transfer,'Пересадки']]){
  const d=ui('div');d.append(ui('span','',t),a);stats.append(d);
 }
 const routeLabel=ui('div','rt-kicker','Твои шаги'), stepHeader=ui('div','rt-kicker'), options=ui('div','rt-choices');
 const actions=ui('div','rt-actions');
 const undo=btn('↶ Отменить шаг','rt-secondary',()=>{
  if(!route.length)return;
  route.pop();target=null;clearMessage();redraw();undo.focus({preventScroll:true});
 });
 const reset=btn('Сначала','rt-secondary',()=>{
  route=[];target=null;clearMessage();redraw();reset.focus({preventScroll:true});
 });
 const evaluate=btn('Проверить маршрут','rt-primary',check);
 actions.append(undo,reset,evaluate);
 const footnote=ui('div','rt-footnote',M.note||'Сроки и расходы условные, связи не являются точными трассами.');
 const feedback=ui('div','rt-feedback');feedback.hidden=true;feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
 east.append(current,instructions,stats,routeLabel,via,stepHeader,options,actions,feedback,footnote);
 con.append(west,east);shell.append(task,con);root.replaceChildren(shell);
 let scenario=M.scenarios[0],route=[],target=null,disposed=false,map=null;
 const completed=new Set(),nodes=M.nodes,edges=M.edges,edgeBy=new Map(edges.map(e=>[String(e.id),e]));
 const name=id=>nodes[id]?.[0]||id||'—';
 const from=e=>e.a??e.from;
 const to=e=>e.b??e.to;
 const other=(e,v)=>from(e)===v?to(e):to(e)===v?from(e):null;
 const end=()=>{
  let h=scenario.from;
  for(const id of route){const e=edgeBy.get(String(id));if(!e)break;const next=other(e,h);if(!next)break;h=next;}
  return h;
 };
 const visited=()=>{
  const arr=[scenario.from];
  for(const id of route){const e=edgeBy.get(String(id));if(e){const v=other(e,arr.at(-1));if(v)arr.push(v);}}
  return arr;
 };
 const railName=e=>names[e.mode]||e.mode||'Перевозка';
 const openReason=e=>{
  if(Array.isArray(e.seasons)&&!e.seasons.includes(scenario.season))return 'Недоступно в этом сезоне';
  if(Number.isFinite(+e.capacity)&&+e.capacity < +scenario.tons)return 'Недостаточная вместимость';
  return '';
 };
 const available=()=>edges.filter(e=>other(e,end())&&!openReason(e));
 const renderOutline=()=>{
  brief.textContent=scenario.brief||scenario.description||'Собери маршрут доставки. Сравни сроки, расходы и доступность участков.';
  badges.replaceChildren();
  for(const [title,val] of [['Задача',name(scenario.from)+' → '+name(scenario.to)],['Сезон',seasonNames[scenario.season]||scenario.season],['Груз',fmt(scenario.tons,'т')],['Срок',fmt(scenario.deadline,'ч')],...(scenario.budget==null?[]:[['Бюджет',fmt(scenario.budget,'баллов')]])]){
    const b=ui('div','rt-badge');b.append(ui('span','',title),ui('strong','',val));badges.append(b);
  }
  seasonal.textContent=seasonNames[scenario.season]||scenario.season;
  showLabel.hidden=!edges.some(openReason);
 };
 function mapLayers(){
  const curr=end(), candidates=new Set(available().map(e=>other(e,curr))), points=[],lines=[],live=new Set(visited());
  for(const [id,n] of Object.entries(nodes)){
    if(!Array.isArray(n)||n.length<3)continue;
    const c=id===curr?'#a45439':id===target?'#b0762a':id===scenario.to?'#6c4b8a':candidates.has(id)?'#2a7565':live.has(id)?'#9e573b':'#6d8d85';
    points.push([n[0],n[1],n[2],pointNote(id,curr),{id,color:c,radius:id===curr||id===target?9:id===scenario.to?8:6}]);
  }
  const routeSet=new Set(route.map(String));
  const order=[...edges].sort((a,b)=>Number(routeSet.has(String(a.id)))-Number(routeSet.has(String(b.id))));
  for(const e of order){
    const a=nodes[from(e)],b=nodes[to(e)];if(!a||!b)continue;
    const selected=routeSet.has(String(e.id)),closed=!!openReason(e);if(closed&&!showClosed.checked&&!selected)continue;
    const near=!!other(e,curr),active=selected||near;
    // The lateral displacement for parallel modes is a screen-study convention, not a second track.
    const parity=({rail:-1,water:1,road:0,sea:1})[e.mode]||0;
    const mx=(a[1]+b[1])/2,my=(a[2]+b[2])/2, dx=b[1]-a[1],dy=b[2]-a[2],length=Math.hypot(dx,dy)||1;
    const curve=[mx-dy/length*.14*parity,my+dx/length*.14*parity];
    const c=selected?'#c16d42':closed?'#899084':active?hues[e.mode]||'#2a7565':'#829c8c';
    lines.push({title:railName(e),points:[[a[1],a[2]],curve,[b[1],b[2]]],color:c,width:selected?5.3:near&&!closed?3:1.75,opacity:active?.98:.78,dash:selected||!closed?[]:[4,6]});
  }
  return [{title:'Транспортная сеть',points,lines,note:'Учебные связи, не точная геометрия трасс.'}];
 }
 function mountMap(){
  map=window.geoAtlasV2(atlasroot,{title:scenario.title},mapLayers(),{
   compact:true,
   initialLayer:0,
   onPoint:point=>{
    const id=nodes[point.id]?point.id:Object.keys(nodes).find(k=>name(k)===point.name);
    if(!id)return;
    target=target===id?null:id;
    clearMessage();drawChoices();map?.updateLayers?.(mapLayers(),{initialLayer:0});
   }
  });
 }
 function clearMessage(){feedback.hidden=true;feedback.className='rt-feedback';feedback.replaceChildren();}
 function message(title,parts,kind='warn'){
  feedback.className='rt-feedback '+kind;feedback.replaceChildren(ui('strong','',title));
  if(parts.length>1){const ul=ui('ul');for(const p of parts)ul.append(ui('li','',p));feedback.append(ul);}
  else if(parts.length)feedback.append(ui('p','',parts[0]));
  feedback.hidden=false;
 }
 function renderRoute(){
  current.textContent='Сейчас: '+name(end());
  instructions.textContent=end()===scenario.to?'Пункт назначения достигнут. Проверь весь маршрут.':'Нажми на узел на карте или выбери следующий участок из списка.';
  const ev=M.evaluate(scenario,route);
  time.textContent=fmt(ev.hours,'ч');cost.textContent=fmt(ev.cost,'б.');
  transfer.textContent=fmt(ev.transfers??route.reduce((n,id,i)=>n+(i&&edgeBy.get(String(route[i-1]))?.mode!==edgeBy.get(String(id))?.mode?1:0),0));
  const v=visited();via.replaceChildren();
  v.forEach((k,i)=>{
   const li=ui('li');
   if(i){const e=edgeBy.get(String(route[i-1]));li.append(ui('small','',railName(e)));}
   li.append(ui('span','',name(k)));if(i===v.length-1)li.setAttribute('aria-current','step');via.append(li);
  });
  undo.disabled=!route.length;reset.disabled=!route.length;evaluate.disabled=!route.length;
 }
 function drawChoices(){
  options.replaceChildren();
  const here=end();
  if(here===scenario.to){
   stepHeader.textContent='Пункт назначения';
   options.append(ui('div','rt-empty','Финиш. Сравни расчёт с условиями и проверь маршрут.'));return;
  }
  stepHeader.replaceChildren(ui('span','',target?'Варианты в '+name(target):'Следующий участок'));
  if(target)stepHeader.append(btn('Все направления','rt-backchoices',()=>{target=null;drawChoices();map?.updateLayers?.(mapLayers(),{initialLayer:0});options.querySelector('button:not(:disabled)')?.focus();}));
  const next=edges.filter(e=>other(e,here)&&(!target||other(e,here)===target));
  if(!next.length){
   options.append(ui('div','rt-empty',target?'Из текущего узла прямой связи сюда нет. Выбери соседний узел карты.':'Из этой точки нет исходящих участков. Отмени последний шаг.'));return;
  }
  next.sort((a,b)=>Boolean(openReason(a))-Boolean(openReason(b))||Number(a.hours)-Number(b.hours));
  const v=visited();
  for(const e of next){
   const dest=other(e,here),reason=openReason(e)||(v.includes(dest)?'Этот узел уже есть в маршруте':'');
   const b=btn('','rt-edge',()=>{
    route.push(e.id);target=null;clearMessage();redraw();
    if(end()===scenario.to)evaluate.focus({preventScroll:true});else options.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
   });
   b.incidentNode=dest;b.disabled=!!reason;
   const dot=ui('i','rt-dot');dot.style.setProperty('--mode',hues[e.mode]||'#2a7565');
   const choice=ui('span','rt-edge-main');choice.append(ui('strong','',name(dest)),ui('span','',railName(e)));
   const metric=ui('span','rt-edge-meta',fmt(e.hours,'ч')+' · '+fmt(e.cost,'б.'));
   b.append(dot,choice,metric);
   if(reason)b.append(ui('small','rt-edge-reason',reason));
   else if(v.length>1&&edgeBy.get(String(route.at(-1)))?.mode!==e.mode)b.append(ui('small','rt-edge-reason rt-reload',M.transfer?'Перегрузка: +'+fmt(M.transfer.hours,'ч')+' · +'+fmt(M.transfer.cost,'б.'):'Перегрузка на другой вид транспорта'));
   options.append(b);
  }
 }
 function redraw(refit=false){
  renderOutline();renderRoute();drawChoices();map?.updateLayers?.(mapLayers(),{initialLayer:0,refit});
 }
 function check(){
  const ev=M.evaluate(scenario,route);
  const detail=Array.isArray(ev.problems)?ev.problems.map(p=>typeof p==='string'?p:p.message||p.text||'Проверь выбранный участок.'):[];
  if(ev.valid&&ev.complete){
   const statsText='Доставка: '+fmt(ev.hours,'ч')+' · '+fmt(ev.cost,'баллов')+'.';
   const modes=new Set(route.map(id=>edgeBy.get(String(id))?.mode)), explanation=modes.size>1?
    'Ты совместил несколько видов транспорта. Каждая смена вида уже учтена во времени и расходах.':
    modes.has('water')?'Летняя навигация открыла речной путь: он справился с объёмом груза и ограниченным бюджетом.':
    modes.has('rail')?'Железная дорога перевезла всю партию одним видом транспорта; зимнее закрытие реки не помешало.':
    'Для небольшого груза вместимости автодорог хватило. Маршрут уложился в заданный срок.';
   message('Маршрут принят',[statsText,explanation],'success');
   if(!completed.has(scenario.id)){completed.add(scenario.id);onComplete?.({scenario:scenario.id,route:[...route],...ev});}
  }else if(!ev.complete&&ev.valid)message('Маршрут ещё не закончен',[...detail,'Продолжи до пункта «'+name(scenario.to)+'».']);
  else message('Маршрут нужно исправить',detail.length?detail:['Проверь связность, сезон, вместимость, срок и бюджет.']);
 }
 on(scenarioSelect,'change',()=>{
  scenario=M.scenarios.find(x=>String(x.id)===scenarioSelect.value)||M.scenarios[0];
  route=[];target=null;clearMessage();redraw();
 });
 on(showClosed,'change',()=>map?.updateLayers?.(mapLayers(),{initialLayer:0}));
 renderOutline();mountMap();redraw();
 function dispose(){
  if(disposed)return;disposed=true;abort.abort();map?.();shell.remove();if(root._geoTransport===dispose)delete root._geoTransport;
 }
 root._geoTransport=dispose;return dispose;
};
})();

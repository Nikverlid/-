/* Reference locations from the school atlas; basin outlines are didactic zones, not geological boundaries. */
(function(G){
'use strict';
const themes={
 mixed:{title:'Смешанный',region:'Запад и юг России',box:[29,45,92,64],description:'6 заданий из двух тем'},
 steel:{title:'Металлургия',region:'Рудные и промышленные районы',box:[28,45,92,64],description:'2 города и 2 района'},
 transport:{title:'Транспорт',region:'Среднее Поволжье',box:[41,51.7,53.7,58.4],description:'4 узла Поволжья'}
};
const tasks=[
 {id:'cherepovets',theme:'steel',name:'Череповец',center:[37.90,59.13],radius:85,detail:'Крупный металлургический центр Северо-Европейского района. Размещение связано с подвозом сырья и транспортными связями.'},
 {id:'magnitogorsk',theme:'steel',name:'Магнитогорск',center:[58.98,53.41],radius:85,detail:'Металлургический центр Южного Урала. Удобный пример того, как в одном центре соединяются выплавка металла и прокат.'},
 {id:'kma',theme:'steel',name:'Курская магнитная аномалия (КМА)',center:[36.37,51.25],area:[[35.1,52.4],[36.3,52.45],[37.65,51.85],[38.8,51.15],[38.05,50.35],[36.6,50.28],[35.55,50.95]],detail:'Крупная железорудная база Центра России. КМА — район месторождений, а не город. Контур на карте учебный, не геологическая граница.'},
 {id:'kuzbass',theme:'steel',name:'Кузнецкий угольный бассейн (Кузбасс)',center:[86.28,54.15],area:[[85.24,55.88],[86.32,55.94],[87.18,55.47],[87.68,54.68],[88.01,53.54],[87.18,52.89],[86.21,53.25],[85.69,54.34]],detail:'Кузбасс в Западной Сибири связан с добычей коксующихся углей. Контур на карте учебный, он не показывает точные границы бассейна.'},
 {id:'nizhny',theme:'transport',name:'Нижний Новгород',center:[43.9981,56.335],radius:48,detail:'Транспортный узел у слияния Оки и Волги. Здесь речная сеть связана с сухопутными путями.'},
 {id:'cheboksary',theme:'transport',name:'Чебоксары',center:[47.25,56.13],radius:48,detail:'Город на Волге между Нижним Новгородом и Казанью. На карте полезно ориентироваться по изгибам реки и водохранилищу.'},
 {id:'kazan',theme:'transport',name:'Казань',center:[49.1244,55.7519],radius:48,detail:'Крупный узел на Волге, рядом с устьем Казанки. Здесь сочетаются железнодорожные, автомобильные и водные связи.'},
 {id:'samara',theme:'transport',name:'Самара',center:[50.1493,53.197],radius:48,detail:'Волжский транспортный узел у Самарской Луки, заметной по большому изгибу реки.'}
];
const radians=n=>n*Math.PI/180;
function distance(a,b){
 const y0=radians(a[1]),y1=radians(b[1]),x=radians(b[0]-a[0]);
 const h=Math.sin((y1-y0)/2)**2+Math.cos(y0)*Math.cos(y1)*Math.sin(x/2)**2;
 return 12742*Math.asin(Math.sqrt(Math.max(0,Math.min(1,h))));
}
function inside(position,ring){
 const [x,y]=position;
 let inside=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[j],[c,d]=ring[i];
  const cross=(x-a)*(d-b)-(y-b)*(c-a);
  if(Math.abs(cross)<1e-10&&x>=Math.min(a,c)&&x<=Math.max(a,c)&&y>=Math.min(b,d)&&y<=Math.max(b,d))return true;
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
 }
 return inside;
}
function judge(task,guess){
 if(!task||!Array.isArray(guess)||guess.length!==2||guess.some(x=>!Number.isFinite(x))||Math.abs(guess[1])>90)return null;
 if(task.area)return {ok:inside(guess,task.area),km:null};
 const km=distance(guess,task.center);
 return {ok:km<=task.radius,km};
}
function circle(center,km){
 const d=km/6371,lat=radians(center[1]),lon=radians(center[0]),deg=180/Math.PI;
 return Array.from({length:48},(_,i)=>{
  const t=i/48*Math.PI*2;
  const y=Math.asin(Math.sin(lat)*Math.cos(d)+Math.cos(lat)*Math.sin(d)*Math.cos(t));
  const x=lon+Math.atan2(Math.sin(t)*Math.sin(d)*Math.cos(lat),Math.cos(d)-Math.sin(lat)*Math.sin(y));
  return [x*deg,y*deg];
 });
}
function shuffled(xs,rng=Math.random){
 const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
}
function round(theme,rng=Math.random){
 if(!Object.hasOwn(themes,theme))theme='mixed';
 if(theme!=='mixed')return shuffled(tasks.filter(t=>t.theme===theme),rng);
 const areas=tasks.filter(t=>t.area);
 const cities=shuffled(tasks.filter(t=>t.theme==='steel'&&!t.area),rng).slice(0,1);
 return [...shuffled([...areas,...cities],rng),...shuffled(tasks.filter(t=>t.theme==='transport'),rng).slice(0,3)];
}
G.geoBlindModel={tasks,themes,distance,inside,judge,circle,round};
})(globalThis);

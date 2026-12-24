/* Fictional classroom contract using real geographic reference points. All coefficients are illustrative. */
(function(G){
'use strict';
const towns={
 cher:{name:'Череповец',xy:[37.90,59.13]},
 magn:{name:'Магнитогорск',xy:[58.98,53.41]},
 nizh:{name:'Нижний Новгород',xy:[43.9981,56.335]},
 cheb:{name:'Чебоксары',xy:[47.25,56.13]},
 kazan:{name:'Казань',xy:[49.1244,55.7519]},
 uly:{name:'Ульяновск',xy:[48.41,54.33]},
 sam:{name:'Самара',xy:[50.1493,53.197]}
};
const suppliers={
 north:{name:towns.cher.name,origin:'cher',hub:'nizh',cost:47,time:72,water:64,air:57,detail:'Ниже цена партии, но больше времени на подвоз до склада и выше исходная нагрузка в модели.'},
 ural:{name:towns.magn.name,origin:'magn',hub:'sam',cost:55,time:48,water:50,air:43,detail:'Дороже у завода, но быстрее до склада и ниже исходная нагрузка в модели.'}
};
const modes={
 river:{name:'Баржа',color:'#226c91',detail:'Вместительная, но медленнее. В зимнем сценарии навигация закрыта.'},
 rail:{name:'Железная дорога',color:'#a35c35',detail:'Цена выше, зато срок не зависит от навигации.'},
 road:{name:'Автоколонна',color:'#577537',detail:'Самая быстрая, но повышает индекс нагрузки на воздух. По условию груз везут несколькими машинами.'}
};
const options={
 north:{
  river:{cost:24,time:70,water:7,air:2,via:['nizh','cheb','kazan']},
  rail:{cost:35,time:36,water:1,air:5,via:['nizh','kazan']},
  road:{cost:28,time:29,water:2,air:14,via:['nizh','cheb','kazan']}},
 ural:{
  river:{cost:22,time:60,water:3,air:2,via:['sam','uly','kazan']},
  rail:{cost:30,time:33,water:1,air:4,via:['sam','uly','kazan']},
  road:{cost:26,time:28,water:2,air:14,via:['sam','kazan']}}
};
const measures={
 water:{name:'Очистка стоков',cost:17,time:12,water:26,air:0,detail:'Снижает водную нагрузку до сброса. На воздух не влияет.'},
 air:{name:'Фильтр на источнике выбросов',cost:16,time:12,water:0,air:24,detail:'Сокращает нагрузку на воздух у завода. Водную нагрузку не изменяет.'},
 cycle:{name:'Замкнутый водооборот',cost:26,time:26,water:37,air:0,detail:'Сильнее снижает водную нагрузку, но требует больше времени и денег.'},
 reuse:{name:'Повторное использование части воды',cost:11,time:8,water:10,air:0,detail:'Бюджетная мера. Эффекта может не хватить, если исходная нагрузка велика.'},
 fuel:{name:'Замена топлива на участке нагрева',cost:24,time:22,water:0,air:30,detail:'Сильнее уменьшает выбросы от участка нагрева, но стоит дороже.'}
};
const seasons={
 summer:{name:'Лето',deadline:168,budget:118,water:45,air:44},
 winter:{name:'Зима',deadline:135,budget:118,water:45,air:44}
};
const stages=[
 {lesson:12,name:'Производство',question:'Где заказать партию рельсов?'},
 {lesson:26,name:'Перевозка',question:'Как доставить рельсы в Казань?'},
 {lesson:30,name:'Экология',question:'Как снизить нагрузку и не сорвать срок?'}
];
const own=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
const empty=()=>({version:1,step:0,season:'summer',supplier:null,mode:null,measures:[]});
function available(season,key){return own(modes,key)&&!(season==='winter'&&key==='river');}
function normalize(input){
 const x=input?.version===1?input:{}, season=own(seasons,x.season)?x.season:'summer';
 const supplier=own(suppliers,x.supplier)?x.supplier:null;
 const mode=supplier&&available(season,x.mode)?x.mode:null;
 const selected=mode&&Array.isArray(x.measures)?[...new Set(x.measures.filter(k=>own(measures,k)))].slice(0,2):[];
 const ceiling=!supplier?0:!mode?1:3;
 return {version:1,step:Number.isInteger(x.step)?Math.max(0,Math.min(x.step,ceiling)):0,season,supplier,mode,measures:selected};
}
function route(state,key=state.mode){return state.supplier&&available(state.season,key)?options[state.supplier]?.[key]||null:null;}
function calculate(state){
 const x=normalize(state),supplier=suppliers[x.supplier], r=route(x),limit=seasons[x.season], rows=x.measures.map(id=>measures[id]);
 const measure=rows.reduce((t,y)=>({cost:t.cost+y.cost,time:t.time+y.time,water:t.water+y.water,air:t.air+y.air}),{cost:0,time:0,water:0,air:0});
 if(!supplier)return {cost:0,time:0,water:null,air:null,baseWater:null,baseAir:null,supplier:null,route:null,measure,limit,check:null};
 const baseWater=supplier.water+(r?.water||0),baseAir=supplier.air+(r?.air||0);
 const cost=supplier.cost+(r?.cost||0)+measure.cost,time=supplier.time+(r?.time||0)+measure.time,
 water=Math.max(0,supplier.water-measure.water)+(r?.water||0),air=Math.max(0,supplier.air-measure.air)+(r?.air||0);
 const check={cost:cost<=limit.budget,time:time<=limit.deadline,water:water<=limit.water,air:air<=limit.air};
 return {cost,time,water,air,baseWater,baseAir,supplier,route:r,measure,limit,check,pass:!!r&&Object.values(check).every(Boolean)};
}
function reduce(state,type,value){
 const x=normalize(state);
 if(type==='reset')return empty();
 if(type==='season'&&x.step===0&&own(seasons,value)&&value!==x.season)return {...x,season:value,mode:null,measures:[]};
 if(type==='supplier'&&x.step===0&&own(suppliers,value)&&value!==x.supplier)return {...x,supplier:value,mode:null,measures:[]};
 if(type==='mode'&&x.step===1&&x.supplier&&available(x.season,value)&&value!==x.mode)return {...x,mode:value,measures:[]};
 if(type==='measure'&&x.step===2&&x.mode&&own(measures,value)){
  if(x.measures.includes(value))return {...x,measures:x.measures.filter(v=>v!==value)};
  if(x.measures.length<2)return {...x,measures:[...x.measures,value]};
 }
 if(type==='next'&&x.step<3&&(x.step===0?x.supplier:x.mode))return {...x,step:x.step+1};
 if(type==='back'&&x.step>0)return {...x,step:x.step-1};
 if(type==='edit'&&Number.isInteger(value)&&value>=0&&value<=2&&value<x.step)return {...x,step:value};
 return x;
}
G.geoExpeditionModel={towns,suppliers,modes,options,measures,seasons,stages,empty,normalize,available,route,calculate,reduce};
})(globalThis);

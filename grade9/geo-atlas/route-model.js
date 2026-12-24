/*
 * Учебная сеть Поволжья. Пункты — реальные города, рёбра — условные связи,
 * не реальные линии, расписания, цены, пропускные способности или инструкции.
 * Координаты: Natural Earth, 1:10m Populated Places (округлены).
 * Официальный справочный контекст: Администрация Волжского бассейна ВВП,
 * Куйбышевская железная дорога (РЖД). Они не являются источниками игровых чисел.
 */
(function () {
  'use strict';
  const nodes=Object.freeze({
    nizhny:Object.freeze(['Нижний Новгород',43.9981,56.3350]),
    cheboksary:Object.freeze(['Чебоксары',47.2500,56.1300]),
    kazan:Object.freeze(['Казань',49.1244,55.7519]),
    ulyanovsk:Object.freeze(['Ульяновск',48.4100,54.3300]),
    samara:Object.freeze(['Самара',50.1493,53.1970])
  });
  const all=Object.freeze(['summer','winter']), navigation=Object.freeze(['summer']);
  const make=(id,a,b,mode,hours,cost,capacity)=>Object.freeze({
    id,a,b,mode,hours,cost,capacity,seasons:mode==='water'?navigation:all
  });
  // Each leg works in both directions. Capacity is for one unsplit shipment.
  const edges=Object.freeze([
    make('nc-water','nizhny','cheboksary','water',12,12,120),
    make('ck-water','cheboksary','kazan','water',8,10,120),
    make('ku-water','kazan','ulyanovsk','water',12,12,120),
    make('us-water','ulyanovsk','samara','water',9,11,120),
    make('nk-rail','nizhny','kazan','rail',9,43,90),
    make('ku-rail','kazan','ulyanovsk','rail',6,31,90),
    make('us-rail','ulyanovsk','samara','rail',5,26,90),
    make('ks-rail','kazan','samara','rail',9,47,90),
    make('nc-road','nizhny','cheboksary','road',5,34,18),
    make('ck-road','cheboksary','kazan','road',5,30,18),
    make('cu-road','cheboksary','ulyanovsk','road',6,40,18),
    make('ku-road','kazan','ulyanovsk','road',6,34,18),
    make('us-road','ulyanovsk','samara','road',4,30,18),
    make('ks-road','kazan','samara','road',6,43,18)
  ]);
  const scenarios=Object.freeze([
    Object.freeze({
      id:'grain',title:'Зерно, летняя навигация',season:'summer',from:'nizhny',to:'samara',
      tons:100,deadline:48,budget:50,
      brief:'Доставьте 100 т зерна к переработчику. Уложитесь в 48 учебных часов и 50 баллов расходов. Делить груз на части нельзя.'
    }),
    Object.freeze({
      id:'winter',title:'Комплектующие, зимняя поставка',season:'winter',from:'nizhny',to:'samara',
      tons:72,deadline:19,
      brief:'Доставьте 72 т комплектующих за 19 учебных часов. В условную зиму все речные участки закрыты. Груз едет одной партией.'
    }),
    Object.freeze({
      id:'express',title:'Срочный груз в обратную сторону',season:'winter',from:'samara',to:'nizhny',
      tons:12,deadline:16,
      brief:'Доставьте 12 т запчастей из Самары за 16 учебных часов. Участки двусторонние, но их надо добавить в порядке движения из Самары.'
    })
  ]);
  const edgeIndex=new Map(edges.map(edge=>[edge.id,edge]));
  const scenarioIndex=new Map(scenarios.map(scenario=>[scenario.id,scenario]));
  const knownNode=id=>Object.hasOwn(nodes,id);
  const name=id=>knownNode(id)?nodes[id][0]:String(id);
  function evaluate(scenario,edgeIds) {
    const s=typeof scenario==='string'?scenarioIndex.get(scenario):scenario;
    let hours=0,cost=0;
    const problems=[];
    const result=(valid,complete)=>({valid,complete,hours,cost,problems});
    if(!s||!knownNode(s.from)||!knownNode(s.to)||!all.includes(s.season)||
       !Number.isFinite(s.tons)||s.tons<=0||!Number.isFinite(s.deadline)||s.deadline<=0||
       (s.budget!=null&&(!Number.isFinite(s.budget)||s.budget<0))) {
      problems.push('Не удалось распознать условия задания.');
      return result(false,false);
    }
    if(!Array.isArray(edgeIds)){
      problems.push('Участки нужно передать в порядке движения.');
      return result(false,false);
    }
    let at=s.from, prevMode=null, connected=true;
    const seen=new Set([at]);
    for(const id of edgeIds) {
      const edge=edgeIndex.get(id);
      if(!edge){problems.push('В маршруте есть неизвестный участок.');connected=false;break;}
      if(edge.a!==at&&edge.b!==at){
        problems.push('Участок '+name(edge.a)+' ↔ '+name(edge.b)+' не продолжает маршрут из точки «'+name(at)+'».');
        connected=false;
        break;
      }
      const next=edge.a===at?edge.b:edge.a;
      const segment=name(at)+' → '+name(next);
      if(seen.has(next)) problems.push(segment+': маршрут возвращается в уже пройденный город.');
      seen.add(next);
      if(!edge.seasons.includes(s.season)) problems.push(segment+': речной участок зимой закрыт.');
      if(s.tons>edge.capacity) problems.push(segment+': участок вмещает '+edge.capacity+' т, нужно '+s.tons+' т.');
      if(prevMode&&prevMode!==edge.mode){hours+=1;cost+=4;}
      hours+=edge.hours;
      cost+=edge.cost;
      at=next;
      prevMode=edge.mode;
    }
    if(hours>s.deadline) problems.push('Превышен срок: '+hours+' ч при лимите '+s.deadline+' ч.');
    if(s.budget!=null&&cost>s.budget) problems.push('Превышен бюджет: '+cost+' баллов при лимите '+s.budget+'.');
    return result(problems.length===0,connected&&at===s.to);
  }
  window.geoTransportModel=Object.freeze({
    nodes,edges,scenarios,evaluate,
    transfer:Object.freeze({hours:1,cost:4}),
    note:'Учебная модель. Линии схематичны. Время, стоимость и грузоподъёмность условны; смена транспорта добавляет 1 ч и 4 балла. Для фактического планирования не использовать.',
    sources:Object.freeze([
      Object.freeze({title:'Natural Earth: населённые пункты',url:'https://www.naturalearthdata.com/downloads/10m-cultural-vectors/'}),
      Object.freeze({title:'Администрация Волжского бассейна: водные пути',url:'https://xn--80adbch2buek4ak3i.xn--p1ai/ob_administratsii/'}),
      Object.freeze({title:'Куйбышевская железная дорога: официальный канал',url:'https://www.youtube.com/channel/UCBYBBBG5oRE9jPtSJpQthxg'})
    ])
  });
}());

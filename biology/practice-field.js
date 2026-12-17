'use strict';

window.BiologyPractice.register(({button, group, options, question, next, readout, bench, tags, scale, plant}) => {
  const metrics = (...items) => `<div class="field-metrics">${items.map(([label, value]) => readout(label, value)).join('')}</div>`;
  const setting = (action, label, labels, selected) => group(label, options(action, labels, selected));
  const plate = (caption, className = '', details = '') => `<figure class="field-plate ${className}">${details}<figcaption>${caption}</figcaption></figure>`;
  const degrees = value => `${value} °C`;
  const panel = (label, markup) => `<div class="field-panel"><strong>${label}</strong>${markup}</div>`;
  const list = (items) => `<ul class="field-ledger">${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
  const commit = (ui, text, step) => { ui.note(text); ui.stage(step); };

  const hours = ['Утро','Полдень','Вечер','Ночь'];
  const specimens = ['Стрекоза','Паук','Кузнечик'];
  const keyRoutes = [[0,0],[1],[0,1]];
  const keyPrompts = [
    ['Число ног', ['Шесть ног','Восемь ног']],
    ['Форма крыльев и ног', ['Две пары прозрачных крыльев','Задние ноги приспособлены к прыжку']]
  ];
  const features = ['6 ног · две пары прозрачных крыльев','8 ног · крыльев нет','6 ног · длинные прыгательные задние ноги'];
  const forms = [
    '<path class="specimen-wing" d="M92 48Q40 4 22 17T90 59M95 48Q150 4 168 17T99 59M91 52Q40 36 23 54T91 62M99 52Q150 36 168 54T99 62"/><path class="specimen-legs" d="M91 46L78 37L66 42M91 49L72 48L64 58M91 53L77 60L71 67M98 46L112 37L125 43M98 49L116 48L125 58M98 53L112 60L119 67"/><ellipse cx="95" cy="48" rx="8" ry="15"/><ellipse cx="95" cy="79" rx="4" ry="25"/><ellipse cx="95" cy="31" rx="9" ry="5"/>',
    '<path class="specimen-legs" d="M85 54L68 38L42 34M83 58L60 43L30 48M84 62L56 61L27 76M85 67L62 78L48 94M105 54L122 38L148 34M107 58L130 43L160 48M106 62L134 61L163 76M105 67L128 78L142 94"/><ellipse cx="95" cy="71" rx="15" ry="22"/><ellipse cx="95" cy="47" rx="12" ry="10"/>',
    '<path class="specimen-legs" d="M65 55L47 63L47 78M68 57L57 70L66 82M73 53L63 47L51 48M84 57L84 77L105 81M101 59L124 32L150 78M104 61L135 41L153 72"/><path d="M55 48Q79 32 118 46Q146 54 149 65Q125 72 92 64Q66 65 55 56Z"/><circle cx="54" cy="50" r="11"/><path class="specimen-legs" d="M47 45L33 33L17 32M49 42L38 27L24 25"/>'
  ];
  const specimen = i => `<div class="field-specimen field-specimen-rich"><svg viewBox="0 0 190 112" aria-hidden="true">
    <defs><radialGradient id="specimen-fade"><stop stop-color="#f8f6df"/><stop offset="1" stop-color="#dbe8cd"/></radialGradient><linearGradient id="specimen-body"><stop stop-color="#83ab82"/><stop offset=".6" stop-color="#456952"/><stop offset="1" stop-color="#27463e"/></linearGradient><linearGradient id="specimen-wing" x2="0" y2="1"><stop stop-color="#fff5c3" stop-opacity=".85"/><stop offset="1" stop-color="#a1c9b0" stop-opacity=".54"/></linearGradient></defs>
    <rect width="190" height="112" fill="url(#specimen-fade)"/><rect x="4" y="5" width="182" height="101" rx="8" fill="none" stroke="#79987e" stroke-dasharray="2 2" stroke-opacity=".56"/>
    ${forms[i]}${i===0?'<path class="specimen-detail" d="M92 52 35 20m56 33L44 24m50 32 49-33m-43 30 55-32M88 55 38 53m56 3 48-5M60 34l-12-5m59 15 34-7M93 70h4m-4 5h4m-4 5h4m-4 5h4m-4 5h4"/>':i===1?'<path class="specimen-detail" d="M95 54v31m0-14-6-4m6 11 8-8m-8 9-6-6m25-21 7-5m-51 1 5 5"/><circle cx="92" cy="40" r="1.5" fill="#ecf1c4"/><circle cx="98" cy="40" r="1.5" fill="#ecf1c4"/>':'<path class="specimen-detail" d="M60 48q28-10 73 9m-45-7 32 10m-47-10 18 9m24-4 12 9m-66-9 10 5"/><circle cx="52" cy="48" r="3" fill="#243f36" stroke="#b3c18d"/>'}${[14,21,28,35,42].map(x=>`<path d="M${x} 94v5" stroke="#59765f" stroke-width=".8"/>`).join('')}<path d="M14 99h28" stroke="#59765f" stroke-width=".8"/></svg></div>`;
  const litter = ['Целый опавший лист','Фрагменты и жилки','Мелкие остатки в подстилке'];
  const scan = ['Бактериальная клетка','Вирусная частица'];
  const climatePlots = [
    ['Опушка',74,63,38],
    ['Под пологом',30,42,66],
    ['Сухой склон',91,83,18],
    ['Затенённый берег',36,49,82]
  ];
  const site = ['Дно','Средний слой','Подо льдом'];
  const waterData = [[4,3,'сумрачно'],[3,7,'рассеянный свет'],[1,5,'светлее']];
  const transects = [
    ['Луг',84,28,37],
    ['Опушка',54,23,55],
    ['Тень дуба',18,19,70]
  ];
  const seasonSamples = ['Распустились почки','Зацвела черёмуха','Появились стрижи'];
  const seasonDates = [['22 апреля','16 мая','27 мая'],['4 мая','23 мая','30 мая']];
  const strata = ['Крона','Подлесок','Травяной ярус'];
  const neighbors = ['Дупло для синицы','Цветы малины и шмели','Сеянцы и травы за свет'];
  const communities = [
    ['Лес','Слегка влажная почва · мало света под кронами · деревья и мхи'],
    ['Луг','Открытое освещённое место · злаки, клевер и бабочки'],
    ['Болото','Вода стоит у поверхности · сфагнум и осоки'],
    ['Пруд','Открытая вода · кувшинки и водные животные']
  ];
  const samples = [
    ['Сфагнум пропитан водой. Деревьев мало.','Почва долго остаётся насыщенной водой.',2],
    ['Много злаков и клевера. Верхнего яруса деревьев нет.','На поверхности много света.',1]
  ];
  const crops = ['Горох','Капуста','Овёс'];
  const earth = `<svg viewBox="0 0 160 160" aria-hidden="true">
    <path d="M12 37L39 26L63 29L68 41L57 53L55 68L38 67L33 79L26 66L20 58ZM49 82L58 75L72 84L83 105L74 116L68 139L57 131L53 110L43 96ZM85 35L103 27L119 31L151 38L144 58L131 59L124 80L109 64L95 61L89 50L77 50ZM86 60L106 62L113 77L103 106L88 109L78 85ZM116 109L134 104L147 112L141 125L120 128Z"/>
  </svg>`;
  const world = [
    ['Тундра',-8,280,'Карликовые кустарники, мхи, северный олень',0],
    ['Степь',9,390,'Высокие злаки, редкие деревья, суслики',1],
    ['Влажный тропический лес',25,2400,'Высокие вечнозелёные деревья, лианы',2]
  ];
  const plans = [
    ['Вдоль берега','Сток идёт прямо в ручей','Путь амфибий пересечён'],
    ['По краю поля','Сток проходит через травяную полосу','Путь между лесом и прудом свободен'],
    ['Через пойму','Вода скапливается на низком участке','Затопляемое место обитания пересечено']
  ];
  const reserve = ['Гнездовье','Кормовой луг','Лесной переход','Обзорная площадка'];
  const mapCells = (names, mask, action = 'mark') => `<div class="field-map">${names.map((name, i) =>
    button(action, name, {value:i, pressed:Boolean(mask & (1<<i))})).join('')}</div>`;

  const drawn = window.BiologyFieldAtlas;
  return {
    11: {
      title:'Сутки зелёного листа', theme:'Фотосинтез и дыхание',
      description:'Сними показания днём и ночью', intro:'Переводи часы и сравнивай процессы в одном листе. Запиши показания при ярком свете и в темноте.',
      steps:['Часы','Две записи','Вывод'],
      initial:()=>({hour:0, seen:0}),
      view(s) {
        const night=s.hour===3;
        return {scene:bench('Лист в камере наблюдения',
          drawn.light(s.hour) + '<p class="field-atlas-caption">Стрелки показывают суммарный газообмен в условной модели.</p>' 
          + metrics(['Свет',['Слабый','Яркий','Слабеет','Темно'][s.hour]],['Фотосинтез',night?'Остановился':s.hour===1?'Активный':'Слабый'],['Дыхание','Идёт'])
          + tags(s.seen&1?'Полдень записан':'Полдень —',s.seen&2?'Ночь записана':'Ночь —')),
          controls: s.seen===3 ? question('Что происходит с дыханием ночью?', ['Продолжается','Останавливается вместе с фотосинтезом','Начинается впервые'])
            : setting('hour','Время суток',hours,s.hour)+next('record','Снять показания')};
      },
      act(s,a,v,ui) {
        if(a==='hour') s.hour=v;
        if(a==='record') {
          if(s.hour!==1 && s.hour!==3) return ui.note('Для сравнения выбери полдень или ночь.');
          s.seen|=s.hour===1?1:2;
          commit(ui,'Запись добавлена в журнал.',s.seen===3?2:1);
        }
        if(a==='answer') ui.answer(v===0,'Сравни показатель «Дыхание» в двух условиях.','Дыхание зелёного листа идёт и при свете, и в темноте. В этой модели ночью прекращается фотосинтез.');
      }
    },
    12: {
      title:'Ключ определителя', theme:'Классификация организмов',
      description:'Определи образцы по ветвям ключа', intro:'Рассмотри карточку и двигайся по определителю. На каждой развилке ориентируйся на видимый признак.',
      steps:['Первый образец','Ещё два образца','Итог'],
      initial:()=>({specimen:0, branch:0}),
      view(s) {
        const i=s.specimen;
        return {scene:bench('Карточки образцов',(i<3?specimen(i)+tags(`Образец ${i+1}`):tags('Коллекция определена'))
          + (i<3?metrics(['Заметные признаки',features[i]]):'') + list(specimens.slice(0,i))),
          controls:i===3 ? question('Что задаёт путь по определителю?', ['Размер карточки','Последовательность проверенных признаков','Первая буква названия'])
          : setting('branch',...keyPrompts[s.branch])};
      },
      act(s,a,v,ui) {
        if(a==='branch') {
          const route=keyRoutes[s.specimen];
          if(route[s.branch]!==v) return ui.note('У этой ветви признак отличается от указанного на карточке.');
          s.branch++;
          if(s.branch===route.length) {
            const found=specimens[s.specimen++];
            s.branch=0;
            commit(ui,'Определён образец: '+found,s.specimen===3?2:1);
          }
        }
        if(a==='answer') ui.answer(v===1,'Вспомни, что сравнивали на каждой развилке.','Определитель ведёт по последовательности признаков. Название появляется в конце, когда выбранные признаки совпали.');
      }
    },
    13: {
      title:'Лес после листопада', theme:'Роли растений, животных и грибов',
      description:'Проследи изменения лесной подстилки', intro:'Сдвигай время и рассматривай разные слои. Найди, что происходит с листом до и после того, как он опал.',
      steps:['Подстилка','Три наблюдения','Вывод'],
      initial:()=>({week:0, layer:0, found:0}),
      view(s) {
        const notes=['На поверхности лежат опавшие листья.','В подстилке мокрица измельчает лист.','В более глубоком влажном слое видны нити грибницы.'];
        return {scene:bench('Разрез лесной подстилки',drawn.litter(s.week,s.layer) + `<p class="field-atlas-caption">${litter[s.week]} · пунктир выделяет выбранный слой.</p>`
          + metrics(['Слой',['Поверхность','Подстилка','Влажный слой'][s.layer]],['Время',['Сразу после листопада','Через несколько недель','Позже'][s.week]],['Наблюдение',s.layer===s.week?notes[s.week]:'На этом слое следов пока не видно'])
          + tags(`Записей: ${[1,2,4].filter(i=>s.found&i).length} из 3`)),
          controls:s.found===7?question('Что показал разрез?', ['Лист просто исчез','Все остатки превратились в животных','Растения оставляют опад, а животные и грибы участвуют в его переработке'])
          : scale('week',0,2,s.week,'Прокрути время')+setting('layer','Заглянуть в слой',['Верх','Середина','Глубже'],s.layer)+next('record','Записать наблюдение')};
      },
      act(s,a,v,ui) {
        if(a==='week'||a==='layer') s[a]=v;
        if(a==='record') {
          if(s.week!==s.layer) return ui.note('Для этой даты рассмотри другой слой.');
          s.found|=1<<s.week;
          commit(ui,'Запись внесена.',s.found===7?2:1);
        }
        if(a==='answer') ui.answer(v===2,'Вспомни, откуда взялся лист, кто измельчил его и где появились нити грибницы.','Листья поступают от растений. Многие почвенные животные измельчают их, а грибы и бактерии участвуют в дальнейшем разложении.');
      }
    },
    14: {
      title:'Два масштаба', theme:'Клетка и вирусная частица',
      description:'Сравни строение двух учебных моделей', intro:'Открой два образца и приблизь модели, чтобы сравнить строение. Работай с условным изображением.',
      steps:['Модели','Признаки','Сравнение'],
      initial:()=>({sample:0, zoom:0, found:0}),
      view(s) {
        const details=s.sample?['Белковая оболочка','Генетический материал']:['Цитоплазма','Клеточная мембрана','Генетический материал'];
        return {scene:bench('Сравнительный экран',drawn.compareForm(s.sample,s.zoom)
          + metrics(['Образец',scan[s.sample]],['Относительный размер в примере',s.sample?'Меньше клетки':'Больше вирусной частицы'])
          + (s.zoom?tags(...details):'') + tags(`Образцы рассмотрены: ${Boolean(s.found&1)+Boolean(s.found&2)} из 2`)),
          controls:s.found===3?question('Какое различие видно по строению?', ['Обе модели показывают клетки','Клеточное строение есть у бактерии','Клеточное строение есть только у вируса'])
          : setting('sample','Образец',scan,s.sample)+setting('zoom','Режим',['Силуэт','Разрез'],s.zoom)+next('record','Отметить признаки')};
      },
      act(s,a,v,ui) {
        if(a==='sample'||a==='zoom') s[a]=v;
        if(a==='record') {
          if(!s.zoom) return ui.note('Открой разрез, чтобы увидеть внутренние части.');
          s.found|=1<<s.sample;
          commit(ui,'Признаки образца записаны.',s.found===3?2:1);
        }
        if(a==='answer') ui.answer(v===1,'Вспомни, на каком разрезе есть цитоплазма и клеточная мембрана.','Бактерия — клетка. Вирусная частица имеет иное строение. Для размножения вирус использует клетку хозяина.');
      }
    },
    15: {
      title:'Окно выживания', theme:'Факторы среды',
      description:'Найди место по нескольким условиям', intro:'Для мха в этой модели нужны умеренный или слабый свет и влажность от 60%. Проверь участки и подбери подходящий.',
      steps:['Карта','Проверка условий','Вывод'],
      initial:()=>({plot:0, water:0, found:false}),
      view(s) {
        const [name,light,temp,humidity]=climatePlots[s.plot];
        const wet=Math.min(100,humidity+s.water*14);
        return {scene:bench('Карта участков',
          drawn.terrain(s.plot,0,s.water)+`<p class="field-atlas-caption">${name} · ${s.water?'измерения после дождя':'измерения без дождя'}.</p>`+metrics(['Свет',light+'%'],['Температура',degrees(Math.round(12+temp*.2))],['Влажность',wet+'%'])),
          controls:s.found?question('Почему подошёл участок?', ['Достаточно одной высокой влажности','Мху важна только температура','Влажность и освещённость одновременно вошли в подходящие пределы'])
          : setting('plot','Участок',climatePlots.map(p=>p[0]),s.plot)+setting('water','Условия',['Без дождя','После дождя'],s.water)+next('check','Проверить участок: свет до 50%')};
      },
      act(s,a,v,ui) {
        if(a==='plot'||a==='water') {s[a]=v; ui.stage(1);}
        if(a==='check') {
          const [,light,,wet]=climatePlots[s.plot];
          if(light>50||wet+s.water*14<60) return ui.note(light>50?'Участок слишком светлый для выбранного мха.':'Влажность ниже нужного уровня.');
          s.found=true; commit(ui,'Пределы освещённости и влажности соблюдены.',2);
        }
        if(a==='answer') ui.answer(v===2,'Сравни оба показателя с условиями миссии.','Набор подходящих условий определяет, где организму легче выжить. Изменение одного фактора может сделать участок пригодным или непригодным.');
      }
    },
    16: {
      title:'Погружение под лёд', theme:'Зимний пруд',
      description:'Опусти зонд и найди пригодный слой', intro:'Найди для условной рыбы место с температурой не ниже 2 °C и кислородом не ниже 6 мг/л.',
      steps:['Зонд','Журнал глубин','Выбор места'],
      initial:()=>({depth:2, samples:0, ready:false}),
      view(s) {
        const [temp,oxygen,light]=waterData[s.depth];
        return {scene:bench('Разрез зимнего пруда',drawn.pond(s.depth) + '<p class="field-atlas-caption">Подсветка и зонд показывают, на какой глубине сняты показания.</p>' 
          + metrics(['Температура',degrees(temp)],['Кислород',oxygen+' мг/л'],['Освещение',light]) + list(site.flatMap((name,i)=>s.samples&(1<<i)?[`${name} · ${degrees(waterData[i][0])} · ${waterData[i][1]} мг/л`]:[]))),
          controls:s.ready?question('Какой слой соответствует обоим условиям?',site)
          : scale('depth',0,2,s.depth,'Положение зонда · от дна ко льду')+next('record','Записать показание слоя')};
      },
      act(s,a,v,ui) {
        if(a==='depth') s.depth=v;
        if(a==='record') {
          s.samples|=1<<s.depth;
          s.ready=s.samples===7;
          commit(ui,'Показание появилось в журнале.',s.ready?2:1);
        }
        if(a==='answer') ui.answer(v===1,'Найди строку, где одновременно не менее 2 °C и 6 мг/л.','В этом пруду подходит средний слой: 3 °C и 7 мг/л кислорода. В разных водоёмах профиль может отличаться.');
      }
    },
    17: {
      title:'Полдень на опушке', theme:'Наземно-воздушная среда',
      description:'Сними профиль от луга к тени дуба', intro:'Пройди полевой маршрут, сделай замеры на трёх остановках и подбери участок для теневыносливого растения.',
      steps:['Маршрут','Полевые замеры','Размещение'],
      initial:()=>({spot:0, samples:0, placed:false}),
      view(s) {
        const [name,light,temp,humidity]=transects[s.spot];
        return {scene:bench('Маршрут в полдень',drawn.terrain(s.spot,1,false)+`<p class="field-atlas-caption">Точка замера · ${name}.</p>`
          + metrics(['Освещённость',light+'%'],['Температура',degrees(temp)],['Влажность воздуха',humidity+'%'])
          + list(transects.flatMap(([label,l,t,h],i)=>s.samples&(1<<i)?[`${label} · ${l}% света · ${degrees(t)} · ${h}% влажности`]:[]))),
          controls:s.placed?question('Зачем растению на сухом солнечном месте плотные покровы?', ['Чтобы уменьшить потерю воды','Чтобы быстрее терять воду','Чтобы остановить дыхание'])
          : setting('spot','Остановка',transects.map(r=>r[0]),s.spot)+next('record','Сделать замеры')
            +(s.samples===7?next('place','Отметить самое тенистое место'):'')};
      },
      act(s,a,v,ui) {
        if(a==='spot') s.spot=v;
        if(a==='record') {
          s.samples|=1<<s.spot;
          commit(ui,'Замеры добавлены.',s.samples===7?2:1);
        }
        if(a==='place') {
          if(s.spot!==2) return ui.note('Сверь журнал: у нужной остановки самая низкая освещённость.');
          s.placed=true;
        }
        if(a==='answer') ui.answer(v===0,'Подумай, что происходит с водой листа в сухом воздухе.','Покровы могут замедлять испарение. На суше различия света, температуры и влажности заметны даже на небольшом расстоянии.');
      }
    },
    18: {
      title:'Почва в разрезе', theme:'Пористость и вода',
      description:'Сравни, как вода проходит через две колонки', intro:'Налей одинаковый объём воды в две колонки и сравни, сколько воды прошло за один и тот же интервал.',
      steps:['Порции воды','Просачивание','Сравнение'],
      initial:()=>({left:0,right:0,tick:0}),
      view(s) {
        const samples=[['Рыхлая',s.left,s.tick?Math.round(s.left*[0,.4,.7][s.tick]):0],['Уплотнённая',s.right,s.tick?Math.round(s.right*[0,.1,.3][s.tick]):0]];
        return {scene:bench('Две почвенные колонки',drawn.columns(samples)+`<div class="field-atlas-cards">${samples.map(([name,water,out])=>panel(name,metrics(['Налито',water+' мл'],['Собралось снизу',out+' мл']))).join('')}</div>`+tags(`Время: ${s.tick*2} мин`)),
          controls:s.tick===2?question('Через какую почву за это время прошло больше воды?', ['Через уплотнённую','Через рыхлую','Результат одинаковый'])
          : (s.tick===0?group('Добавляй порциями по 20 мл',button('left','Налить в рыхлую',{disabled:s.left===60})+button('right','Налить в уплотнённую',{disabled:s.right===60})):'')
            +next('wait','Подождать 2 минуты')};
      },
      act(s,a,v,ui) {
        if(a==='left'||a==='right') s[a]+=20;
        if(a==='wait') {
          if(!s.left||s.left!==s.right) return ui.note('Для честного сравнения объёмы воды должны быть одинаковыми.');
          s.tick++; ui.stage(s.tick);
        }
        if(a==='answer') ui.answer(v===1,'Сравни объём в нижних ёмкостях.','В рыхлой почве больше связанных пор и ходов. В этой модели вода через неё проходит быстрее, чем через уплотнённую.');
      }
    },
    19: {
      title:'Жизнь на хозяине', theme:'Организм как среда обитания',
      description:'Сравни две связи и определи их последствия', intro:'Разбери два случая. Расположи карточки по тому, кто получает пользу и кто испытывает вред.',
      steps:['Два случая','Связи','Вывод'],
      initial:()=>({case:0,mapped:0}),
      view(s) {
        const cases=['Клещ на коже оленя','Микроорганизмы в пищеварительной системе коровы'];
        return {scene:bench('Два места обитания',drawn.relationship(s.case)+`<p class="field-atlas-caption">${cases[s.case]} · учебная иллюстрация ситуации.</p>`
          + metrics(['Обитатель',s.case?'Получает пищу и подходящую среду':'Получает питание'],['Хозяин',s.case?'Лучше использует пищу благодаря работе микроорганизмов':'Теряет кровь и испытывает раздражение'])
          + list(cases.flatMap((name,i)=>s.mapped&(1<<i)?[name+' · связь определена']:[]))),
          controls:s.mapped===3?question('О чём следует спросить при анализе связи?', ['Похожи ли организмы внешне','Кто получает пользу и кто испытывает вред','Как назвать более крупный организм'])
          : setting('case','Случай',cases,s.case)+setting('relation','Выбери тип связи',['Паразитизм','Взаимная польза'])};
      },
      act(s,a,v,ui) {
        if(a==='case') s.case=v;
        if(a==='relation') {
          if(v!==s.case) return ui.note('Перечитай последствия для обоих участников.');
          s.mapped|=1<<s.case;
          commit(ui,'Случай отмечен.',s.mapped===3?2:1);
        }
        if(a==='answer') ui.answer(v===1,'Сравни строки «Обитатель» и «Хозяин».','Жизнь внутри или на поверхности другого организма может иметь разные последствия. При паразитизме хозяин страдает, а при взаимной пользе выигрывают оба участника.');
      }
    },
    20: {
      title:'Календарь у окна', theme:'Фенологические наблюдения',
      description:'Сравни события двух вёсен по записям', intro:'Собери календарь обычной и холодной весны. Каждую дату нужно привязать к её наблюдению.',
      steps:['Обычная весна','Холодная весна','Сравнение'],
      initial:()=>({year:0, mask:0, records:[[],[]]}),
      view(s) {
        const year=['Обычная весна','Холодная весна'][s.year];
        const event=s.records[s.year].length;
        return {scene:bench('Календарь наблюдений',drawn.phenology(s.records)+`<div class="field-seasons">${seasonDates.map((dates,i)=>panel(i?'Холодная весна':'Обычная весна',
          list(dates.map((date,j)=>`${seasonSamples[j]}<small>${s.records[i][j]??'Дата ещё не внесена'}</small>`)))).join('')}</div>`),
          controls:s.mask===3?question('Какое событие сдвинулось на большее число дней?', ['Распустились почки','Сильнее всего сдвинулось появление стрижей','Все три события сдвинулись одинаково'])
          : setting('year','Лист календаря',['Обычная','Холодная'],s.year)
            + (event<3?group(`${year}. Запись из дневника: ${seasonSamples[event]} — ${seasonDates[s.year][event]}. Выбери дату для календаря.`,
                options('date',[...seasonDates[s.year]].reverse())):tags('Этот календарь заполнен'))};
      },
      act(s,a,v,ui) {
        if(a==='year') s.year=v;
        if(a==='date') {
          const event=s.records[s.year].length;
          if(v!==2-event) return ui.note('Сверь дату наблюдения со строкой дневника.');
          s.records[s.year].push(seasonDates[s.year][event]);
          if(event===2) {
            s.mask|=1<<s.year;
            if(s.mask!==3) s.year=1-s.year;
            commit(ui,'Даты внесены в календарь.',s.mask===3?2:1);
          }
        }
        if(a==='answer') ui.answer(v===0,'Сравни разницу в днях для каждого события.','Почки распустились на 12 дней позже, черёмуха зацвела на 7 дней позже, а стрижи появились на 3 дня позже. Сезонные события могут сдвигаться по-разному.');
      }
    },
    21: {
      title:'Соседи по лесу', theme:'Пространство и связи',
      description:'Собери лес по ярусам и проверь одну потерю', intro:'Распредели три связи по ярусам. Затем убери старое дерево на модели и посмотри, кто теряет место.',
      steps:['Ярусы','Изменение сцены','Вывод'],
      initial:()=>({card:0, fitted:0, tree:true, tested:false}),
      view(s) {
        return {scene:bench('Ярусы леса',drawn.strata(s.fitted,s.tree)+`<div class="field-strata">${strata.map((name,i)=>`<div><strong>${name}</strong><span>${s.fitted&(1<<i)?(i===0&&!s.tree?'Дупло исчезло':neighbors[i]):'Связь ещё не добавлена'}</span></div>`).join('')}</div>`),
          controls:s.tested?question('Какая связь изменилась сразу после удаления дерева?', ['Малина перестала цвести','Синица потеряла дупло','Шмели исчезли из всего леса'])
          : s.fitted===7?next('tree','Убрать старое дерево в модели')
          : setting('card','Карточка связи',neighbors,s.card)+setting('stratum','В какой ярус поместить карточку?',strata)};
      },
      act(s,a,v,ui) {
        if(a==='card') s.card=v;
        if(a==='stratum') {
          if(v!==s.card) return ui.note('Ищи ярус, где эта связь возникает по описанию карточки.');
          s.fitted|=1<<s.card;
          commit(ui,'Связь добавлена в ярус.',s.fitted===7?1:0);
        }
        if(a==='tree') {s.tree=false;s.tested=true;ui.stage(2);}
        if(a==='answer') ui.answer(v===1,'Посмотри, какая строка поменялась после удаления дерева.','Дупло даёт птице укрытие. Пищевые, пространственные и другие связи вместе определяют, как сообщество реагирует на изменение.');
      }
    },
    22: {
      title:'Путь энергии', theme:'Сборка пищевой сети',
      description:'Направь стрелки и проследи два маршрута', intro:'Соедини пищу с теми, кто её использует. Затем переключи слой, чтобы сравнить движение энергии и круговорот веществ.',
      steps:['Стрелки','Два маршрута','Вывод'],
      initial:()=>({from:0, edges:[], mode:0, seen:0}),
      view(s) {
        const names=['Трава','Кузнечик','Лягушка','Грибы','Остатки листьев'];
        return {scene:bench('Пищевая сеть луга',drawn.network(s.from,s.edges,s.mode)+`<div class="field-network">${names.map((name,i)=>button('node',name,{value:i,pressed:i===s.from,disabled:s.edges.length===3})).join('')}</div>`
          + list(s.edges.map(edge=>`${names[Math.floor(edge/5)]} → ${names[edge%5]}`))
          + (s.edges.length===3?metrics(['Что движется',s.mode?'Вещества':'Энергия'],['Маршрут',s.mode?'Остатки → разлагатели → вещества в среде → растения':'Свет → трава → кузнечик → лягушка. Часть энергии рассеивается.']):tags('Звеньев в сети: '+s.edges.length+' из 3'))),
          controls:s.seen===3?question('В чём различие двух маршрутов?', ['Энергия проходит потоком, вещества возвращаются в круговорот','И вещества, и энергия возвращаются к Солнцу','Вещества исчезают на первом звене'])
          : s.edges.length===3?setting('mode','Слой просмотра',['Энергия','Вещества'],s.mode)+next('record','Зафиксировать маршрут')
          : setting('link','Кого соединить стрелкой с выбранным источником?',names.filter((_,i)=>i!==s.from))};
      },
      act(s,a,v,ui) {
        if(a==='node') s.from=v;
        if(a==='link') {
          const target=v>=s.from?v+1:v;
          const edge=s.from*5+target;
          if(![1,7,23].includes(edge)) return ui.note('Стрелка должна идти от пищи к тому, кто её использует.');
          if(s.edges.includes(edge)) return ui.note('Эта стрелка уже на карте.');
          s.edges.push(edge);
          if(s.edges.length===3) ui.stage(1);
        }
        if(a==='mode') s.mode=v;
        if(a==='record') {
          s.seen|=1<<s.mode;
          commit(ui,'Маршрут зафиксирован.',s.seen===3?2:1);
        }
        if(a==='answer') ui.answer(v===0,'В режиме «Вещества» стрелка возвращается к растениям через среду.','Энергия приходит преимущественно со светом, передаётся по цепи и частично рассеивается. Вещества могут снова использоваться организмами.');
      }
    },
    23: {
      title:'Четыре участка одной карты', theme:'Природные сообщества',
      description:'Определи неизвестные участки по следам', intro:'Сначала изучи четыре карточки местности. Затем определи два участка по записям наблюдателя и объясни свой выбор.',
      steps:['Карта','Два участка','Вывод'],
      initial:()=>({visit:0, seen:0, found:0}),
      view(s) {
        const current=samples[s.found];
        return {scene:bench('Карта и полевые записи',drawn.terrain(s.visit,2,false)+mapCells(communities.map(row=>row[0]),1<<s.visit,'visit')
          + metrics(['Карточка участка',communities[s.visit].join(' · ')])
          + (current&&s.seen===15?metrics([`Неизвестный участок ${s.found+1}`,current[0]],['Условия',current[1]]):tags('Осмотрено: '+[1,2,4,8].filter(i=>s.seen&i).length+' из 4'))),
          controls:s.found===2?question('По чему можно надёжнее различить сообщества?', ['По одному цвету на фотографии','По совместному набору условий и обитателей','По номеру площадки'])
          : s.seen===15?setting('identify','Определи участок',communities.map(row=>row[0])):next('inspect','Записать признаки выбранного участка')};
      },
      act(s,a,v,ui) {
        if(a==='visit') s.visit=v;
        if(a==='inspect') {
          s.seen|=1<<s.visit;
          if(s.seen===15) ui.stage(1);
        }
        if(a==='identify') {
          if(v!==samples[s.found][2]) return ui.note('Сопоставь и условия, и отмеченные организмы.');
          s.found++;
          commit(ui,'Участок определён.',s.found===2?2:1);
        }
        if(a==='answer') ui.answer(v===1,'Для каждого места были нужны два признака: условия и характерные организмы.','Природные сообщества различаются средой, составом видов и связями между ними.');
      }
    },
    24: {
      title:'Сад на три сезона', theme:'Искусственное сообщество',
      description:'Спланируй севооборот и место для опылителей', intro:'Веди грядку три сезона. Сохрани состояние почвы и собери не меньше 20 условных корзин суммарно.',
      steps:['Посадка','Сезоны','Итог'],
      initial:()=>({crop:0, flowers:false, soil:65, history:[]}),
      view(s) {
        const total=s.history.reduce((sum,row)=>sum+row.yield,0);
        return {scene:bench('Грядка и журнал урожая',`<div class="field-garden">${crops.map((name,i)=>`<div class="${s.crop===i?'is-selected':''}">${drawn.crop(i,s.crop===i,s.flowers&&s.crop===i)}<span>${name}</span></div>`).join('')}</div>`
          + metrics(['Состояние почвы в модели',s.soil+' из 100'],['Урожай',total+' корзин'],['Цветочная полоса',s.flowers?'Есть':'Нет'])
          + list(s.history.map((row,i)=>`Сезон ${i+1} · ${crops[row.crop]} · ${row.yield} корзин · ${row.flowers?'Есть место для опылителей':'Без цветочной полосы'}`))),
          controls:s.history.length===3 ? (total>=20&&s.soil>=52&&s.history.some(row=>row.flowers)
            ? question('Что помогло сохранить искусственное сообщество?', ['Ежегодная посадка одной культуры без ухода','Запрет на все цветущие растения','Смена культур и уход за участком'])
            : group('Цель сезона не выполнена. Для нового плана чередуй культуры и включи цветочную полосу.',button('reset','Спланировать заново')))
            : setting('crop','Посадка на этот сезон',crops,s.crop)
              + button('flowers',s.flowers?'Цветочная полоса включена':'Добавить цветочную полосу',{pressed:s.flowers})
              + next('harvest','Перейти к урожаю')};
      },
      act(s,a,v,ui) {
        if(a==='crop') s.crop=v;
        if(a==='flowers') s.flowers=!s.flowers;
        if(a==='harvest') {
          const repeated=s.history.at(-1)?.crop===s.crop;
          const yieldCount=Math.max(2,Math.round(s.soil/14)+[2,4,2][s.crop]-(repeated?4:0)+(s.flowers&&s.crop!==2?2:0));
          s.soil=Math.max(0,Math.min(100,s.soil+[11,-10,-4][s.crop]-(repeated?13:0)));
          s.history.push({crop:s.crop,yield:yieldCount,flowers:s.flowers});
          commit(ui,repeated?'Повтор культуры снизил урожай в модели.':'Урожай записан.',s.history.length===3?2:1);
        }
        if(a==='answer') ui.answer(v===2,'Вспомни, что менялось на грядке по сезонам.','Искусственное сообщество требует ухода. Смена культур, защита почвы и участки для опылителей помогают поддерживать сад.');
      }
    },
    25: {
      title:'Экспедиция по климату', theme:'Природные зоны',
      description:'Сопоставь слои климата и виды на карте', intro:'Открой три точки маршрута. У каждой сверяй и температуру, и осадки, прежде чем выбрать природную зону.',
      steps:['Точка маршрута','Слои климата','Итог'],
      initial:()=>({target:0, layer:0, opened:0}),
      view(s) {
        const r=world[s.target] || world[2];
        return {scene:bench('Условная карта климатического маршрута',`<div class="field-climate-device"><div class="field-globe globe-${s.layer}">${earth}<i style="--target:${Math.min(2,s.target)}"></i></div><div class="field-instrument"><b>${s.layer?'Годовые осадки':'Средняя температура'}</b><strong>${s.layer?r[2]+' мм':degrees(r[1])}</strong><meter aria-label="${s.layer?'Годовые осадки':'Средняя годовая температура'}" min="${s.layer?0:-20}" max="${s.layer?2500:35}" value="${s.layer?r[2]:r[1]}"></meter><small>${s.layer?'0–2500 мм':'–20…+35 °C'}</small></div></div>`
          + metrics(['Точка',Math.min(3,s.target+1)+' из 3'],['Слой',s.layer?'Годовые осадки':'Средняя годовая температура'],['Показание',s.layer?r[2]+' мм':degrees(r[1])],['Полевое описание',r[3]])
          + list(world.slice(0,s.target).map(zone=>zone[0]))),
          controls:s.target===3?question('На чём основано сравнение природных зон?', ['Только на температуре в момент визита','Только на размере растений','На многолетних условиях климата и характерных сообществах'])
          : setting('layer','Климатический слой',['Температура','Осадки'],s.layer)
            + next('open','Добавить показание')
            + (s.opened===3?setting('zone','Природная зона',world.map(zone=>zone[0])):'')};
      },
      act(s,a,v,ui) {
        if(a==='layer') s.layer=v;
        if(a==='open') {
          s.opened|=1<<s.layer;
          ui.stage(1);
        }
        if(a==='zone') {
          if(v!==world[s.target][4]) return ui.note('Сверь оба климатических слоя и полевое описание.');
          s.target++;s.opened=0;
          commit(ui,'Зона определена.',s.target===3?2:1);
        }
        if(a==='answer') ui.answer(v===2,'Для каждой зоны понадобились и климатические данные, и сведения об организмах.','Осадки и температура за длительный период помогают объяснить, почему в разных природных зонах формируются разные сообщества.');
      }
    },
    26: {
      title:'Дорога у ручья', theme:'Изменение местообитаний',
      description:'Сравни маршруты дороги после ливня', intro:'На карте нужен проезд между двумя точками. Проверь минимум два маршрута после ливня и выбери вариант с меньшим воздействием.',
      steps:['Маршрут','Ливень','Решение'],
      initial:()=>({route:0, tests:0, saved:false}),
      view(s) {
        const [name,water,habitat]=plans[s.route];
        const tested=Boolean(s.tests&(1<<s.route));
        return {scene:bench('Карта ручья и трёх дорожных трасс',drawn.landscape('road',s.route,tested)
          + `<p class="field-atlas-caption">${name} · ${tested?'синие стрелки показывают сток после ливня':'пунктир отмечает выбранную трассу'}.</p>`
          + (tested?metrics(['После ливня',water],['Места обитания',habitat]):tags('Ливень ещё не запущен для этого маршрута'))
          + list(plans.flatMap((row,i)=>s.tests&(1<<i)?[`${row[0]} · ${row[1]} · ${row[2]}`]:[]))),
          controls:s.saved?question('Почему этот путь дал меньший эффект?', ['Дождь перестал идти','Трава задерживает часть стока, и дорога не разрезает путь между лесом и прудом','Дорога уничтожает русло'])
          : setting('route','Дорожный маршрут',plans.map(p=>p[0]),s.route)+next('storm','Запустить ливень')
            +next('choose','Утвердить текущий маршрут',[1,2,4].filter(i=>s.tests&i).length<2)};
      },
      act(s,a,v,ui) {
        if(a==='route') s.route=v;
        if(a==='storm') {s.tests|=1<<s.route; ui.stage(1);}
        if(a==='choose') {
          if(!(s.tests&(1<<s.route))) return ui.note('Сначала проверь этот маршрут после ливня.');
          if(s.route!==1) return ui.note('Сравни сток в ручей и препятствия на пути животных.');
          s.saved=true;ui.stage(2);
        }
        if(a==='answer') ui.answer(v===1,'Сверь две строки журнала для выбранной трассы.','При планировании дороги полезно проверить направление стока и сохранить пути перемещения животных между местами обитания.');
      }
    },
    27: {
      title:'Заповедник на карте', theme:'Охрана природы',
      description:'Защити связанные участки для двух сезонов', intro:'Можно защитить три территории. Изучи наблюдения весной и осенью, затем начерти границу по клеткам карты.',
      steps:['Следы и записи','Граница охраны','Проверка'],
      initial:()=>({season:0, seen:0, mask:0, confirmed:false}),
      view(s) {
        return {scene:bench('План охраняемой территории',drawn.landscape('reserve',s.mask,false)+mapCells(reserve.map((name,i)=>`${i+1}. ${name}`),s.mask)
          + metrics(['Сезон',s.season?'Осень':'Весна'],['Наблюдения',s.season?'На лугу животные кормятся. Следы ведут по лесному переходу.':'В гнездовье выводят птенцов. Взрослые перемещаются к кормовому лугу.'],
            ['Защищено',[1,2,4,8].filter(i=>s.mask&i).length+' из 3'])),
          controls:s.confirmed?question('Почему в плане нужен лесной переход?', ['Чтобы связать места, которыми животные пользуются в разные сезоны','Чтобы все животные оставались на одном участке','Потому что отдельные участки всегда соединены сами собой'])
          : setting('season','Полевой журнал',['Весна','Осень'],s.season)+next('record','Внести данные в план')+next('audit','Проверить границу')};
      },
      act(s,a,v,ui) {
        if(a==='season') s.season=v;
        if(a==='mark') {
          const bit=1<<v;
          if(!(s.mask&bit)&&[1,2,4,8].filter(i=>s.mask&i).length===3) return ui.note('В лимите три участка. Сними один флажок на карте.');
          s.mask^=bit;
        }
        if(a==='record') {
          s.seen|=1<<s.season;
          commit(ui,'Наблюдения учтены.',s.seen===3?1:0);
        }
        if(a==='audit') {
          if(s.seen!==3) return ui.note('Внеси наблюдения обоих сезонов.');
          if(s.mask!==7) return ui.note('Проверь, есть ли в плане место размножения, кормления и переход между ними.');
          s.confirmed=true;ui.stage(2);
        }
        if(a==='answer') ui.answer(v===0,'Посмотри, какой участок соединяет гнездовье и места кормления.','Охрана работает лучше, когда у вида есть защищённые места для размножения, кормления и перемещения между ними.');
      }
    }
  };
});

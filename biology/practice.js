(() => {
  'use strict';

  const button = (action, label, options = {}) => {
    const {value = '', pressed, disabled, primary} = options;
    return `<button type="button" class="${primary ? 'practice-primary' : ''}" data-action="${action}" data-value="${value}" ${pressed === undefined ? '' : `aria-pressed="${pressed}"`} ${disabled ? 'disabled' : ''}>${label}</button>`;
  };
  const group = (title, items) => `<fieldset><legend>${title}</legend><div class="practice-buttons">${items}</div></fieldset>`;
  const options = (action, labels, selected) => labels
    .map((label, index) => button(action, label, {value: index, pressed: selected === index})).join('');
  const question = (title, labels) => group(title, labels.map((label, i) => button('answer', label, {value: i})).join(''));
  const next = (action, label, disabled = false) => button(action, label, {primary: true, disabled});
  const readout = (label, value) => `<div class="practice-readout"><span>${label}</span><strong>${value}</strong></div>`;
  const bench = (label, body, className = '') => `<div class="practice-stage ${className}" role="group" aria-label="${label}">${body}</div>`;
  const tags = (...items) => `<div class="practice-tags">${items.map(value => `<span>${value}</span>`).join('')}</div>`;
  const scale = (action, min, max, value, label) => `<label class="practice-slider">${label}<input type="range" min="${min}" max="${max}" value="${value}" data-range="${action}"></label>`;
  const plant = (size = 1, muted = false, roots = false) => `<svg class="practice-plant ${muted ? 'is-pale' : ''}" style="--plant-size:${size}" viewBox="0 0 170 190" aria-hidden="true">
    <g class="practice-stem">
      <path d="M88 159Q84 108 88 47M86 124Q66 104 48 92M87 106Q107 87 126 80M86 81Q71 63 58 61"/>
      ${roots ? '<path class="practice-roots" d="M87 153Q89 171 78 188M87 157Q69 170 52 172M86 159Q100 172 114 179M71 166l4 14m28-8 12-3"/>' : ''}
    </g>
    <g class="practice-leaves">
      <path d="M89 69C71 51 77 30 88 16C100 32 111 53 89 69Z"/>
      <path d="M59 65C43 72 26 65 19 43C40 39 55 44 59 65Z"/>
      <path d="M56 100C33 110 17 102 8 81C33 74 52 81 56 100Z"/>
      <path d="M117 87C119 67 138 60 162 65C154 86 137 97 117 87Z"/>
    </g>
    <g class="practice-veins"><path d="M89 65V31M55 62L29 48M51 97L18 86M122 84l29-14"/></g>
  </svg>`;
  const growthChart = values => {
    const x = i => 70 + 59*i;
    const y = height => 130-height*14;
    return `<svg class="journal-chart" viewBox="0 0 300 168" role="img" aria-label="Высота ростка по дням: ${values.join(', ')} сантиметров">
      <text x="12" y="12">Высота, см</text>
      ${[0,2,4,6,8].map(tick=>`<path class="chart-grid" d="M37 ${y(tick)}H270"/><text x="27" y="${y(tick)+3}" text-anchor="end">${tick}</text>`).join('')}
      <path class="chart-axis" d="M36 17V131H274"/>
      <polyline class="chart-series" points="${values.map((height,i)=>`${x(i)},${y(height)}`).join(' ')}"/>
      ${values.map((height,i)=>`<circle cx="${x(i)}" cy="${y(height)}" r="4"/><text x="${x(i)}" y="${y(height)-8}" text-anchor="middle">${height}</text><text x="${x(i)}" y="146" text-anchor="middle">${i+1}</text>`).join('')}
      <text x="268" y="161" text-anchor="end">День</text>
    </svg>`;
  };

  const photo = (sheet, frame, alt, classes = '') => `<div class="practice-photo practice-photo-${sheet} ${classes}" style="--tile-x:${(frame % 3) * 50}%;--tile-y:${Math.floor(frame / 3) * 50}%" role="img" aria-label="${alt}"></div>`;
  const specimenCard = (name, image, detail) => `<figure class="specimen-card"><header>${name}</header>${image}<figcaption>${detail}</figcaption></figure>`;
  const fileTabs = (action, labels, selected) => `<div class="practice-file-tabs">${options(action, labels, selected)}</div>`;
  const statePanel = (title, items) => `<div class="practice-meter"><strong>${title}</strong><div>${items}</div></div>`;
  const growthFrame = day => day === 0 ? 0 : day < 3 ? 1 : 2;
  const draftConditions = ['Прохладно','Умеренно тепло','Слишком горячо'];
  const riseAfter = (time, temp) => Math.round([time * 9, time * 19, time * 1.5][temp] / 1.7);
  const doughImage = rise => rise < 8 ? 3 : rise < 22 ? 4 : 5;
  const dayLabels = ['День 0','День 1','День 2','День 3','День 4'];

  const practices = {
    1: {
      title: 'Семя, кристалл и время', theme: 'Опыт с двумя образцами',
      description: 'Сравни признаки живого и неживого', intro: 'Запусти два процесса и посмотри, что именно изменилось в каждом образце.',
      steps: ['Подготовка', 'Наблюдение', 'Вывод'],
      initial: () => ({water: false, salt: false, day: 0, review: null}),
      view(s) {
        const day = s.review ?? s.day;
        const frame = s.water ? growthFrame(day) : 0;
        const seedState = [s.water?'Семя увлажнено':'Целое сухое семя','Оболочка раскрывается, виден корешок','Разворачиваются первые листья'][frame];
        const saltFrame = s.salt ? growthFrame(day) : 0;
        return {
          scene: bench('Две чашки для наблюдения', `<div class="practice-columns specimen-pair">${specimenCard('Фасоль', photo('growth',frame,seedState,s.water&&!day?'photo-moist':''), seedState)}
            ${specimenCard('Кристалл соли',photo('salt',saltFrame,['Исходный кристалл','Соль осаждается на гранях','Грани кристалла выросли'][saltFrame],s.salt&&!day?'photo-moist':''),
              day ? 'Новые слои соли на гранях' : s.salt?'Добавлен солевой раствор':'Исходный размер')}</div>` +
            statePanel(`Наблюдение · день ${day}`, fileTabs('review',dayLabels.slice(0,s.day+1),day))),
          controls: s.day < 3
            ? group('Подготовь чашки', button('water', s.water ? 'Вода добавлена' : 'Добавить воду к семени', {pressed:s.water, disabled:s.day>0}) +
                button('salt', s.salt ? 'Раствор добавлен' : 'Добавить солевой раствор к кристаллу', {pressed:s.salt, disabled:s.day>0}))
                + next('advance', 'Следующий день', !s.water || !s.salt)
            : question('Чем различаются наблюдаемые процессы?', ['Оба образца стали живыми, потому что выросли', 'Семя развивалось. На кристалл осаждалась соль', 'Кристалл образовал новые клетки'])
        };
      },
      act(s, action, value, ui) {
        if (action === 'water' || action === 'salt') s[action] = true;
        if (action === 'review') s.review = value;
        if (action === 'advance') {
          s.day++; s.review = null;
          ui.stage(s.day === 3 ? 2 : 1);
          ui.note(['','Рассмотри основание семени: появился корешок.','Сверь форму кристалла с первым днём.','Сравни фотографии первого и последнего дня.'][s.day]);
        }
        if (action === 'answer') ui.answer(value === 1, 'Посмотри, у какого образца образовались новые части организма.', 'Рост сам по себе ещё не признак жизни. Семя образовало корень и листья, а кристалл увеличился за счёт осаждения соли.');
      }
    },
    2: {
      title: 'Дело о пятнистой яблоне', theme: 'Полевое расследование',
      description: 'Проверь улики с разных точек зрения', intro: 'На яблоне заметили три разных изменения. Изучи листья под лупой и передай улики специалистам.',
      steps: ['Улики', 'Заключение'],
      initial: () => ({sample: 0, claims: [false, false, false], zoom: false}),
      view(s) {
        const evidence = ['Бледные листья на затенённых ветках', 'Обгрызенный край и гусеница рядом', 'Тёмные пятна на целой поверхности'];
        const result = ['Ботаник выяснил, что бледность заметнее в тени.', 'Зоолог увидел, что гусеница ест листья с края.', 'Миколог обнаружил признаки грибного поражения на пятне.'];
        return {
          scene: bench('Стол с уликами', `<div class="evidence-deck">${specimenCard(evidence[s.sample],photo('lab',s.sample,evidence[s.sample],s.zoom?'photo-inspect':''), s.claims[s.sample]?result[s.sample]:'Рассмотри поверхность и край листа.')}
            ${button('zoom',s.zoom?'Вернуть общий план':'Рассмотреть под лупой',{pressed:s.zoom})}</div>
            <div class="evidence-files">${evidence.map((label,i)=>`<div>${button('sample',`Лист ${i+1}`,{value:i,pressed:i===s.sample})}<small>${s.claims[i]?'Заключение готово':'Ожидает изучения'}</small></div>`).join('')}</div>`),
          controls: s.claims.every(Boolean) ? question('Что следует из всех трёх улик?', ['Все изменения вызвала гусеница', 'На яблоне действуют разные причины', 'Причина точно только в тени'])
            : group(`Кому передать лист ${s.sample+1}?`, options('expert', ['Ботанику','Зоологу','Микологу']))
        };
      },
      act(s, action, value, ui) {
        if (action === 'sample') {s.sample = value; s.zoom = false;}
        if (action === 'zoom') s.zoom = !s.zoom;
        if (action === 'expert') {
          if (value !== s.sample) return ui.note(['Сравнение освещённости и состояния листьев относится к изучению растений.', 'Поищи специалиста по животным, который рассмотрит гусеницу.', 'Пятно с признаками грибного поражения изучает специалист по грибам.'][s.sample]);
          s.claims[s.sample] = true;
          ui.note('Получено заключение по этой улике.');
          ui.stage(Number(s.claims.every(Boolean)));
        }
        if (action === 'answer') ui.answer(value === 1, 'Сопоставь все три наблюдения на столе.', 'Освещённость, питание гусеницы и грибное поражение объясняют разные изменения. Одного наблюдения недостаточно для всего дерева.');
      }
    },
    3: {
      title: 'Хлебная лаборатория', theme: 'Биотехнология',
      description: 'Сравни две расстойки теста', intro: 'Проверь, как условия расстойки влияют на тесто в этой модели. Сравни две партии за одинаковое время.',
      steps: ['Расстойка', 'Две партии', 'Вывод'],
      initial: () => ({temp: 0, time: 0, batches: []}),
      view(s) {
        const settings = draftConditions;
        const rise = riseAfter(s.time,s.temp);
        const shots = s.batches.length === 2 ? s.batches.map(b=>specimenCard(settings[b.temp],photo('lab',doughImage(b.rise),'Тесто после расстойки'),`Подъём: ${b.rise} усл. делений`)).join('')
          : specimenCard(`Партия ${s.batches.length+1} · ${settings[s.temp]}`,photo('lab',doughImage(rise),'Миска с тестом'),`Подъём: ${rise} усл. делений`);
        return {
          scene: bench('Тесто и журнал наблюдений', `<div class="${s.batches.length===2?'practice-columns specimen-pair':'dough-specimen'}">${shots}</div>
          ${statePanel('Таймер расстойки',tags(s.batches.length===2?'Обе партии · 60 мин':`${s.time * 20} из 60 мин`))}
          <div class="practice-log">${s.batches.map((b,i)=>readout(`Партия ${i+1} · ${settings[b.temp]}`,`${b.rise} дел. за 60 мин`)).join('')}</div>`),
          controls: s.batches.length === 2
            ? question('Какая из проверенных партий поднялась выше?', [settings[s.batches[0].temp],settings[s.batches[1].temp],'Обе одинаково'])
            : group('Условия расстойки', settings.map((label,i)=>button('temp',label,{value:i,pressed:s.temp===i,disabled:s.time>0 || s.batches.some(b=>b.temp===i)})).join(''))
              + next('wait','Ускорить на 20 минут',s.time===3)
              + button('record','Записать партию',{disabled:s.time!==3})
        };
      },
      act(s, action, value, ui) {
        if (action === 'temp') s.temp = value;
        if (action === 'wait') s.time++;
        if (action === 'record') {
          s.batches.push({temp:s.temp, rise:riseAfter(3,s.temp)});
          s.time = 0;
          if (s.batches.length < 2) s.temp = s.temp === 1 ? 0 : 1;
          ui.stage(s.batches.length);
        }
        if (action === 'answer') ui.answer(value === (s.batches[0].rise > s.batches[1].rise ? 0 : 1), 'Сравни подъём обеих партий за 60 минут.', 'При брожении дрожжи выделяют углекислый газ. Пузырьки газа поднимают тесто. В этой модели при умеренном тепле подъём больше.');
      }
    },
    4: {
      title: 'Полевая камера', theme: 'Наблюдение',
      description: 'Сравни посещения кормушки по времени', intro: 'Проверь, когда у кормушки больше визитов. Снимай с одной точки и сравнивай равные интервалы.',
      steps: ['Камера', 'Записи', 'Вывод'],
      initial: () => ({angle: 0, interval: 0, time: 0, runs: [], selected: null, frame: 0}),
      view(s) {
        const active = s.runs[s.selected];
        const intervals = active ? [Math.ceil(active.visits/3),Math.floor(active.visits/3),active.visits-Math.ceil(active.visits/3)-Math.floor(active.visits/3)] : [];
        const sight = !s.angle && !active ? 6 : (intervals[s.frame] ? 8 : 7);
        const dusk = (active?.time ?? s.time) ? 'photo-dusk' : '';
        return {
          scene: bench('Вид полевой камеры и журнал', `<div class="camera-photoframe">
            ${photo('lab',sight,['Тропинка в лесу','Пустая кормушка','Птица на кормушке'][sight-6],dusk)}
            <div class="camera-brackets"></div><span class="camera-label">${active?'Архив записи':s.angle?'Кормушка в кадре':'Объектив смотрит на тропинку'}</span>
            ${active ? `<span class="camera-label camera-counter">${active.time ? '17' : '08'}:${String(s.frame * (active.duration===30 ? 10 : 3)).padStart(2,'0')} · Визитов за отрезок: ${intervals[s.frame]}</span>` : ''}
          </div>${active ? `<div class="practice-log">${intervals.map((visits,i)=>button('frame',`Фрагмент ${i+1} · ${visits}`,{value:i,pressed:s.frame===i})).join('')}</div>` : ''}<div class="practice-log">${s.runs.length?button('live','Прямой эфир',{pressed:s.selected===null}):''}${s.runs.map((r,i)=>button('clip',`${r.time ? 'Вечер' : 'Утро'} · ${r.duration} мин · ${r.visits} визитов`,{value:i,pressed:i===s.selected})).join('')}</div>`),
          controls: group('Куда направлена камера?', options('angle', ['Тропинка','Кормушка'], s.angle))
            + group('Длина записи', options('interval', ['10 минут','30 минут'], s.interval))
            + group('Время записи', options('time', ['Утро','Вечер'], s.time))
            + next('record','Сделать запись')
            + (s.runs.length === 2 ? question('Что можно заключить по записям?', ['Утром в этих записях визитов больше','Птицы никогда не прилетают вечером','Вечером визитов больше']) : '')
        };
      },
      act(s, action, value, ui) {
        if (['angle','interval','time'].includes(action)) {s[action] = value; s.selected = null;}
        if (action === 'live') s.selected = null;
        if (action === 'clip') { s.selected = value; s.frame = 0; }
        if (action === 'frame') s.frame = value;
        if (action === 'record') {
          if (!s.angle) return ui.note('С этого ракурса визиты к кормушке не подсчитать. Поверни камеру.');
          if (s.runs.length && s.runs[0].duration !== [10,30][s.interval]) return ui.note('Сохрани ту же длительность, чтобы сравнить визиты за равное время.');
          const run = {time:s.time, duration:[10,30][s.interval], visits:[[3,1],[7,4]][s.interval][s.time]};
          const index = s.runs.findIndex(r=>r.time===s.time);
          if (index >= 0) { s.runs[index] = run; s.selected = index; }
          else { s.selected = s.runs.length; s.runs.push(run); }
          s.frame = 0;
          ui.stage(s.runs.length);
          ui.note('Запись добавлена. Визиты относятся к выбранному интервалу.');
        }
        if (action === 'answer') ui.answer(value===0, 'Сравни утреннюю и вечернюю записи одинаковой длины.', 'В этой паре записей утром визитов больше. Для уверенного вывода сравни такие же интервалы в другие дни.');
      }
    },
    5: {
      title: 'Измерь лист', theme: 'Работа с линейкой',
      description: 'Сними показания и сравни повторные замеры', intro: 'Перетащи лист или сдвинь его ползунком к нулевой риске. Затем запиши длину по ближайшей целой отметке у кончика.',
      steps: ['Настройка', 'Три замера', 'Среднее'],
      initial: () => ({offset: 3, readings: []}),
      view(s) {
        const length = [7.4,7.6,7.45][s.readings.length] || 7.45;
        return {
          scene: bench('Лист на измерительной шкале', `<div class="practice-measure">
          <div class="measure-leaf measure-photo-board ${s.offset===0?'measure-aligned':''}" style="--offset:${s.offset};--length:${length}"><img src="images/practice/measure-leaf.webp" alt="Лист, расположенный над линейкой" draggable="false"><i class="measure-guide"></i><b class="measure-tip" aria-hidden="true"></b></div>
          <div class="practice-ruler">${Array.from({length:13},(_,i)=>`<span>${i}</span>`).join('')}</div>
          </div>${statePanel('Отсчёт',tags(s.readings.length===3?'Три замера записаны':s.offset===0?'Основание совмещено с нулём':'Сдвинь основание к нулевой риске',`Замер ${Math.min(3,s.readings.length+1)} из 3`))}<div class="practice-log">${s.readings.map((n,i)=>readout(`Замер ${i+1}`,`${n} см`)).join('')}</div>`),
          controls: s.readings.length === 3
            ? question('Сумма равна 22 см. Каково среднее до целого сантиметра?', ['6 см','7 см','8 см'])
            : scale('offset',0,4,s.offset,'Положение листа на шкале')
              + group('Длина по шкале', options('reading', ['6 см','7 см','8 см','9 см']))
        };
      },
      act(s, action, value, ui) {
        if (action === 'offset') s.offset = value;
        if (action === 'reading') {
          if (s.offset !== 0) return ui.note('Основание листа ещё не у нулевой риски.');
          const observed = [7,8,7][s.readings.length];
          if (value + 6 !== observed) return ui.note('Округли показание до ближайшей целой отметки у кончика.');
          s.readings.push(observed);
          s.offset = s.readings.length===3 ? 0 : 2;
          ui.stage(s.readings.length === 3 ? 2 : 1);
          ui.note('Замер записан.');
        }
        if (action === 'answer') ui.answer(value===1, 'Раздели сумму трёх замеров на 3 и округли.', 'Среднее — 22 ÷ 3 ≈ 7,3 см. Повторные отсчёты и их разброс помогают оценить точность.');
      }
    },
    6: {
      title: 'Две теплицы', theme: 'Контрольный эксперимент',
      description: 'Оставь одну переменную и проверь гипотезу', intro: 'Проверь гипотезу: после прорастания свет влияет на развитие фасоли.',
      steps: ['Условия', 'Рост', 'Вывод'],
      initial: () => ({light: true, water: true, day: 0, configured: false, review: null}),
      view(s) {
        return {
          scene: bench('Контрольная и опытная теплицы', `<div class="practice-columns specimen-pair">${['Контрольная теплица','Опытная теплица'].map((name,i)=>{
            const lit = !i || s.light;
            const day=s.review ?? s.day;
            const phase = growthFrame(day);
            const state = !phase ? 'Росток только появляется' : lit ? (phase===1?'Семядоли зеленеют':'Раскрылись зелёные листья') : (phase===1?'Бледный стебель вытягивается':'Длинный бледный стебель, листья мелкие');
            const image = photo('growth',(lit?3:6)+phase,state,lit?'photo-lit':'photo-shade');
            return specimenCard(name,image,`${state}<small>${lit?'Свет включён':'Темнота'} · ${!i || s.water?'Полив по графику':'Полив выключен'}</small>`);
          }).join('')}</div>`+statePanel('Кадры модели',fileTabs('review',dayLabels.slice(0,s.day+1),s.review ?? s.day))),
          controls: !s.configured
            ? group('Опытная теплица', button('light',s.light ? 'Свет включён' : 'Свет выключен',{pressed:s.light}) + button('water',s.water?'Полив включён':'Полив выключен',{pressed:s.water}))
              + next('start','Начать опыт')
            : s.day < 4 ? next('day','Следующий день') : question('Какие различия показал опыт?', ['Оба растения позеленели одинаково','Росток без света остался бледнее того, что рос на свету','Свет заменил воду'])
        };
      },
      act(s, action, value, ui) {
        if (action === 'light' || action === 'water') s[action] = !s[action];
        if (action === 'start') {
          if (s.light || !s.water) return ui.note('Выключи свет только в опытной теплице. Полив оставь одинаковым.');
          s.configured = true; ui.stage(1); ui.note('Все условия, кроме света, одинаковы.');
        }
        if (action === 'review') s.review = value;
        if (action === 'day') {
          s.day++; s.review = null;
          if (s.day===4) ui.stage(2);
          ui.note(['','В обеих теплицах появились ростки.','Сравни цвет семядолей.','Сравни ширину листьев и толщину стеблей.','Сравни последний снимок с первым в журнале.'][s.day]);
        }
        if (action === 'answer') ui.answer(value===1, 'Сравни цвет листьев в двух теплицах.', 'На свету проросток позеленел, а в темноте остался бледным. Начальный рост в темноте возможен за счёт запасов семени.');
      }
    },
    7: {
      title: 'Редакция полевого журнала', theme: 'Научный отчёт',
      description: 'Преврати полевые записи в доказательство', intro: 'Собери отчёт о росте фасоли. Для графика нужны измерения, а для вывода — только то, что поддерживают данные.',
      steps: ['Материалы', 'График', 'Заключение'],
      initial: () => ({picked: false, axis: 0, chart: false}),
      view(s) {
        return {
          scene: bench('Листы полевого журнала', `<div class="journal-desk">${photo('bench',s.chart?2:1,'Рабочий стол с полевым журналом','journal-photo')}
          <div class="journal-paper"><strong>Полевой журнал · фасоль</strong>${s.chart ? growthChart([2,4,5,7]) : `<div class="journal-values"><div>${['День','1','2','3','4'].map(x=>`<span>${x}</span>`).join('')}</div><div>${['Высота','2 см','4 см','5 см','7 см'].map(x=>`<span>${x}</span>`).join('')}</div></div><p>Один росток. Высоту записывали каждый день.</p>`}</div></div>`),
          controls: !s.picked ? group('Что взять за основу графика?', options('source',['Таблицу высот по дням','Фотографию последнего дня','Впечатление наблюдателя']))
            : !s.chart ? group('Подписи осей', options('axis',['По горизонтали дни, по вертикали высота','По горизонтали цвет листа, по вертикали дни']))
              : question('Какой вывод поддерживает график?', ['За четыре дня измеренная высота увеличилась с 2 до 7 см','Все растения всегда растут на 5 см за четыре дня','Причиной роста было именно удобрение'])
        };
      },
      act(s, action, value, ui) {
        if (action === 'source') {
          if (value) return ui.note('Нужны числовые измерения, сделанные в несколько дней.');
          s.picked=true; ui.stage(1); ui.note('Таблица измерений добавлена.');
        }
        if (action === 'axis') {
          if (value) return ui.note('Сейчас мы показываем, как высота изменялась со временем.');
          s.chart=true; ui.stage(2); ui.note('График построен. Сравни первую и последнюю точки.');
        }
        if (action === 'answer') ui.answer(value===0, 'В журнале есть измерения одного ростка и нет сравнения удобрений.', 'В этом наблюдении росток вырос с 2 до 7 см. Данных о том, что именно стало причиной, недостаточно.');
      }
    },
    8: {
      title: 'Внутри растения', theme: 'Разрез и уровни организации',
      description: 'Проведи воду по корню, стеблю и листу', intro: 'Проследи путь воды, затем приблизь проводящую ткань и отдельные клетки.',
      steps: ['Маршрут воды', 'Разрез', 'Уровни'],
      initial: () => ({route: 0, level: 0, sawCells: false}),
      view(s) {
        const levelName = ['Стебель · орган','Проводящая ткань','Клетки ткани'][s.level];
        return {
          scene: bench('Модель растения и разрез', `<div class="practice-anatomy">
          ${specimenCard('Путь воды',`<div class="plant-route">${photo('bench',3,'Проросток фасоли целиком')}
            <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><path class="plant-water-track" d="M151 172Q151 124 151 94Q152 70 194 51" pathLength="100" style="--distance:${[0,30,63,100][s.route]}"/></svg></div>`,['Вода в почве','Вода попадает в корень','Вода поднимается по стеблю','Вода доходит до листа'][s.route])}
          ${specimenCard(levelName,photo('bench',s.level===0?4:5,levelName,s.level===2?'photo-inspect':''),['Поперечный разрез стебля','Проводящий пучок крупным планом','Модель клеток проводящей ткани'][s.level])}
          </div>${tags('Условные иллюстрации; масштабы различаются')}`),
          controls: s.route < 3 ? group('Куда вода идёт дальше?', options('organ',['В корень','В стебель','В лист']))
            : !s.sawCells ? group('Приближай по одному уровню',options('level',['Орган','Ткань','Клетки'],s.level))
              : question('Как соотносятся эти уровни?', ['Клетки образуют ткань, ткани входят в состав органа','Органы входят в состав клетки','В стебле нет тканей'])
        };
      },
      act(s, action, value, ui) {
        if (action === 'organ') {
          if (value!==s.route) return ui.note(['Воду из почвы сначала поглощает корень.', 'Из корня вода поднимается по проводящим тканям стебля.', 'По стеблю вода доходит до листьев.'][s.route]);
          s.route++; if (s.route===3) ui.stage(1);
        }
        if (action === 'level') {
          if (value > s.level+1) return ui.note('Сначала рассмотри проводящую ткань.');
          s.level=value; if (value===2) {s.sawCells=true; ui.stage(2);}
        }
        if (action === 'answer') ui.answer(value===0, 'Сопоставь общий вид стебля и разрез при увеличении.', 'Орган состоит из тканей, а ткань — из клеток. Корень, стебель и листья работают согласованно.');
      }
    },
    9: {
      title: 'Оптическая мастерская', theme: 'Практикум с линзами',
      description: 'Подбери поле зрения и рассчитай увеличение', intro: 'Сначала найди жилку при широком обзоре, затем приблизь детали. Следи за полем зрения при смене оптики.',
      steps: ['Обзор', 'Детали', 'Расчёт'],
      initial: () => ({objective: 0, ocular: 0, centred: false, detail: false}),
      view(s) {
        const zoom = [1,1.66,2.4][s.objective] * (s.ocular ? 1.25 : 1);
        const magnification = [4,10,40][s.objective] * [10,15][s.ocular];
        const pan = s.centred ? '0%' : zoom < 1.4 ? '16%' : '48%';
        return {
          scene: bench('Образец в поле зрения', `<div class="optics-workbench"><div class="practice-optical"><div class="practice-optics-glass">
          <div class="optical-image-window" style="--optics:${zoom};--pan:${pan}">${photo('bench',6,'Учебный вид листа с жилкой')}</div><i></i></div>
          <div class="practice-readouts">${readout('Поле зрения',zoom < 1.4?'Широкое':zoom < 2?'Среднее':'Узкое')}${readout('Жилка',s.centred?'В центре сетки':(zoom < 1.4?'Ниже центра':'За краем поля'))}</div></div>
          ${statePanel('Установленная оптика',tags(`Окуляр ${[10,15][s.ocular]}×`,`Объектив ${[4,10,40][s.objective]}×`,`Увеличение ${magnification}×`))}</div>`),
          controls: group('Окуляр',options('ocular',['10×','15×'],s.ocular))
            + group('Объектив',options('objective',['4×','10×','40×'],s.objective))
            + (!s.centred ? next('centre','Поместить жилку в центр') : s.detail ? question('Как вычисляют общее увеличение?', ['Увеличения складывают', 'Увеличения окуляра и объектива перемножают', 'Берут только увеличение объектива'])
              : next('detail','Записать увеличение 100×'))
        };
      },
      act(s, action, value, ui) {
        if (action==='objective' || action==='ocular') s[action]=value;
        if (action==='centre') {
          if (s.objective!==0 || s.ocular!==0) return ui.note('Выбери 10× и 4×. Широкое поле позволяет найти жилку и поместить её в центр.');
          s.centred=true; ui.stage(1); ui.note('Жилка в центре. Теперь собери комбинацию 100×.');
        }
        if (action==='detail') {
          if (s.objective!==1 || s.ocular!==0) return ui.note('Для 100× нужны окуляр 10× и объектив 10×. Изображение в круге меняется при смене линз.');
          s.detail=true; ui.stage(2);
        }
        if (action==='answer') ui.answer(value===1, 'Проверь расчёт для выбранных двух линз: 10 × 10.', 'Общее увеличение равно произведению увеличений линз. При смене объектива с 4× на 10× поле сужается, а детали становятся крупнее.');
      }
    }
  };

  function mount(topic, root) {
    const practice = practices[topic];
    let state, step, feedback, conclusion;
    function reset() {
      state = practice.initial();
      step = 0;
      feedback = '';
      conclusion = '';
    }
    reset();
    const art = topic < 10 ? `practice/${topic}` : `topics/${topic}`;
    root.innerHTML = `<section class="practice${topic<10?' practice-atelier':''}" data-topic="${topic}" style="--practice-cover:url('images/${art}.webp')">
      <header class="practice-heading"><div><p>${practice.theme}</p><h2>${practice.title}</h2><p>${practice.intro}</p></div></header>
      <ol class="practice-progress" aria-label="Этапы практикума"></ol>
      <div class="practice-layout"><div class="practice-scene"></div><div class="practice-console"></div></div>
      <p class="practice-status" role="status" aria-live="polite"></p>
    </section>`;
    const shell = root.firstElementChild;
    const scene = shell.querySelector('.practice-scene');
    const console = shell.querySelector('.practice-console');
    const progress = shell.querySelector('.practice-progress');
    const status = shell.querySelector('.practice-status');
    function paint(updateControls = true) {
      const current = practice.view(state);
      scene.innerHTML = current.scene;
      if (updateControls) console.innerHTML = conclusion
        ? `<div class="practice-result"><p>Практикум завершён</p><h3 tabindex="-1">Что показало исследование</h3><p>${conclusion}</p>${next('reset','Пройти ещё раз')}</div>`
        : `<h3>${practice.steps[step]}</h3><div class="practice-actions">${current.controls}</div>`;
      progress.innerHTML = practice.steps.map((name,i) => `<li ${!conclusion && i===step ? 'aria-current="step"' : ''} class="${conclusion || i<step ? 'is-done' : ''}"><span aria-hidden="true">${conclusion || i<step ? '✓' : i+1}</span>${name}</li>`).join('');
      if (status.textContent !== feedback) status.textContent = feedback;
    }
    function run(action, value) {
      feedback='';
      practice.act(state, action, value, {
        note(message) { feedback=message; },
        stage(index) { step=index; },
        answer(correct, retry, result) {
          if (correct) conclusion=result;
          else feedback=retry;
        }
      });
    }
    shell.addEventListener('click', event => {
      const control = event.target.closest('button[data-action]');
      if (!control || control.disabled) return;
      const {action, value} = control.dataset;
      const reviewing = Boolean(conclusion);
      const reviewActions = ['review','sample','zoom','clip','frame','live'];
      if (reviewing && action !== 'reset' && !(topic < 10 && reviewActions.includes(action))) return;
      if (action === 'reset') reset();
      else run(action, Number(value));
      if (topic < 10) shell.dataset.sceneAction = action;
      paint();
      if (conclusion && !reviewing) console.querySelector('.practice-result h3').focus({preventScroll:true});
      else {
        const replacement = [...shell.querySelectorAll('button[data-action]:enabled')]
          .find(nextControl=>nextControl.dataset.action===action && nextControl.dataset.value===value);
        const focus = replacement || console.querySelector('button:enabled,input');
        focus?.focus({preventScroll:true});
      }
    });
    shell.addEventListener('input', event => {
      if (!event.target.dataset.range) return;
      run(event.target.dataset.range, Number(event.target.value));
      paint(false);
    });
    if (topic === 5) {
      let drag;
      shell.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0 || !event.target.matches('.measure-photo-board img')) return;
        const slider = shell.querySelector('[data-range="offset"]');
        if (!slider) return;
        const board = event.target.parentElement;
        drag = {x:event.clientX, start:Number(slider.value), unit:board.clientWidth/13};
        shell.setPointerCapture(event.pointerId);
      });
      shell.addEventListener('pointermove', event => {
        if (!drag || !event.isPrimary) return;
        const slider = shell.querySelector('[data-range="offset"]');
        if (!slider) return;
        const value = Math.max(0, Math.min(4, drag.start+Math.round((event.clientX-drag.x)/drag.unit)));
        if (value === Number(slider.value)) return;
        slider.value = value;
        slider.dispatchEvent(new Event('input',{bubbles:true}));
      });
      for (const type of ['pointerup','pointercancel','lostpointercapture']) {
        shell.addEventListener(type, () => {drag = null;});
      }
    }
    paint();
  }

  window.BiologyPractice = {
    mount,
    register(build) {
      Object.assign(practices, build({button, group, options, question, next, readout, bench, tags, scale, plant}));
    },
    get(topic) {
      const practice = practices[topic];
      return practice ? {title:practice.title, description:practice.description} : null;
    }
  };
})();

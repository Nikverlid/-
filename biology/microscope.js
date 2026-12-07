(() => {
  const G=window.BIOLOGY_GAMES;
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  // First option is the authored answer; options are shuffled for display.
  const questions={
    9:[
      ['С какого увеличения начинают работу с микроскопом?',['С малого','С самого большого','Увеличение не имеет значения'],'При малом увеличении видно больше пространства, поэтому легче найти объект.'],
      ['Куда помещают приготовленный микропрепарат?',['На предметный столик','На окуляр','Под основание микроскопа'],'Предметный столик удерживает стекло с препаратом.'],
      ['Окуляр увеличивает в 10 раз, объектив — в 4 раза. Каково общее увеличение?',['В 40 раз','В 14 раз','В 6 раз'],'Увеличения перемножают: 10 × 4 = 40.'],
      ['Зачем нужен тонкий препарат для проходящего света?',['Чтобы свет проходил через объект','Чтобы клеткам стало теснее','Чтобы увеличить размер окуляра'],'Слишком толстый образец задерживает свет: его внутренние детали трудно рассмотреть.'],
      ['Изображение размыто. Что помогает сделать его чётким?',['Осторожная настройка винтами фокусировки','Сильное нажатие на стекло','Резкое опускание объектива на препарат'],'Резкость настраивают плавно. Объектив не должен касаться препарата.']
    ],
    10:[
      ['Из чего состоят растения, животные и грибы?',['Из клеток','Только из воды','Из одинаковых органов'],'Клетка — основная единица строения и жизнедеятельности клеточных организмов.'],
      ['Что регулирует поступление веществ в клетку и выход из неё?',['Клеточная мембрана','Окуляр','Клеточный сок'],'Мембрана отделяет клетку от среды и избирательно пропускает вещества.'],
      ['Где находится основная часть наследственной информации в типичной клетке растения?',['В ядре','В клеточной стенке','Снаружи клетки'],'Ядро содержит основную часть ДНК и участвует в управлении работой клетки.'],
      ['В каких структурах зелёных клеток растения идёт фотосинтез?',['В хлоропластах','В окулярах','В клеточной стенке'],'Хлоропласты содержат хлорофилл. Они помогают создавать органические вещества на свету.'],
      ['В клетках кожицы луковицы не видно хлоропластов. Это возможно?',['Да: хлоропласты есть не во всех растительных клетках','Нет: все растительные клетки обязательно зелёные','Нет: у растения вообще нет клеток'],'Кожица луковицы обычно не содержит хлоропластов. Отсутствие зелёного цвета не делает клетку животной.']
    ],
    14:[
      ['Что отличает прокариотическую клетку?',['У неё нет ядра, окружённого ядерной оболочкой','У неё совсем нет наследственного материала','У неё нет клеточной мембраны'],'У прокариот есть ДНК, но она не заключена в оформленное ядро.'],
      ['К какой группе относятся бактерии?',['К прокариотам','К растениям','К животным'],'Бактерии — прокариотические организмы. К прокариотам также относят архей.'],
      ['Может ли одна бактериальная клетка быть целым организмом?',['Да','Нет: организм всегда состоит из органов','Нет: организм всегда многоклеточный'],'Бактерии одноклеточные: одна клетка выполняет основные функции организма.'],
      ['Все ли бактерии вызывают болезни?',['Нет: многие полезны или безвредны','Да: все бактерии опасны','Нет: бактерии вообще не влияют на природу'],'Бактерии разнообразны. Многие участвуют в разложении веществ, пищеварении и других процессах.'],
      ['Какое утверждение о вирусах верно?',['У них нет клеточного строения, для размножения нужна клетка-хозяин','Вирус — маленькая бактериальная клетка','У всех вирусов есть ядро'],'Вирусы имеют неклеточное строение. Их нельзя считать прокариотическими клетками.']
    ],
    21:[
      ['Две водоросли используют один ограниченный источник света. Что возможно между ними?',['Конкуренция','Опыление','Образование общего ядра'],'Конкуренция возникает, когда организмы используют общий ресурс, которого не хватает всем.'],
      ['За что могут конкурировать растения в одном водоёме?',['За свет и минеральные вещества','За школьные микроскопы','За готовые хлоропласты других растений'],'Свет и минеральные вещества нужны растениям. При их недостатке возникает конкуренция.'],
      ['Какие организмы могут быть конкурентами?',['Как одного, так и разных видов','Только разных видов','Только хищники'],'Конкуренция бывает внутри вида и между видами. Главное — использование ограниченного общего ресурса.'],
      ['Чем конкуренция отличается от поедания добычи?',['Конкуренты используют общий ресурс; один не обязательно ест другого','Конкуренты всегда поедают друг друга','Конкуренция возможна только у неживых тел'],'Конкуренция и хищничество — разные виды взаимоотношений.'],
      ['Что входит в экосистему пруда?',['Организмы, неживая среда и связи между ними','Только рыбы','Только вода'],'Экосистема объединяет сообщество живых организмов с водой, светом и другими условиями среды.']
    ],
    22:[
      ['Как называют организм, который сам образует органические вещества из неорганических?',['Продуцент — производитель','Консумент — потребитель','Редуцент — разлагатель'],'Зелёные растения и многие водоросли — продуценты. Они образуют органические вещества при фотосинтезе.'],
      ['Инфузория питается бактериями. Какова её роль в этой пищевой связи?',['Консумент — потребитель','Продуцент — производитель','Неживое условие среды'],'Инфузория использует готовые органические вещества других организмов, поэтому является потребителем.'],
      ['Гриб разлагает опавший лист. Какую роль он выполняет?',['Редуцента — разлагателя','Продуцента — производителя','Источника солнечного света'],'Многие грибы и бактерии разлагают органические остатки, возвращая вещества в круговорот.'],
      ['Куда направлена стрелка в пищевой цепи «водоросль → рачок»?',['От пищи к тому, кто её ест','От хищника к его пище','Всегда от большого организма к маленькому'],'Стрелка показывает, откуда к потребителю переходят вещество и энергия пищи.'],
      ['Консумент и конкурент — одно и то же?',['Нет: консумент питается готовыми веществами, конкурент соперничает за ресурс','Да: это одинаковые слова','Нет: конкурентом бывает только бактерия'],'Консумент — роль в питании. Конкурент — участник соперничества. Один организм может быть и тем, и другим.']
    ]
  };
  const stages=['Освещение','Препарат','Объектив','Поиск объекта','Резкость'];
  const stageLabels = ['Свет', 'Препарат', 'Объектив', 'Образец', 'Резкость'];
  const samples={
    onion:{name:'Кожица луковицы',tag:'Растительная клетка',topic:10,about:'Ряды вытянутых клеток похожи на кирпичики. Их границы образованы клеточными стенками. В этой кожице обычно нет зелёных хлоропластов.',features:[['wall','Клеточная стенка','Прочная наружная оболочка помогает клетке сохранять форму.'],['nucleus','Ядро','Содержит основную часть наследственной информации. На микрофотографии оно может выглядеть как более тёмное пятно; в препарате его видимость зависит от подготовки.'],['vacuole','Вакуоль','В зрелой растительной клетке крупная вакуоль содержит клеточный сок.']]},
    leaf:{name:'Клетки зелёного листа',tag:'Растительные клетки',topic:10,about:'Это лист элодеи. На общем плане видны ряды клеток, а на крупном — зелёные хлоропласты внутри них. В хлоропластах идёт фотосинтез.',features:[['wall','Клеточная стенка','Отделяет соседние клетки и поддерживает их форму.'],['chloroplast','Хлоропласты','Зелёные структуры, в которых происходит фотосинтез.'],['vacuole','Вакуоль','Содержит клеточный сок и занимает большую часть объёма многих зрелых растительных клеток.']]},
    animal:{name:'Животная клетка',tag:'Клетки эпителия щеки',topic:10,about:'На снимках клетки с внутренней стороны щеки человека. В крупном плане можно сравнить светлую цитоплазму и более тёмное ядро. Клеточной стенки и хлоропластов у них нет.',features:[['membrane','Мембрана','Мембрана отделяет клетку от среды. На снимке можно различить контур клетки, по которому проходит мембрана.'],['nucleus','Ядро','Хранит основную часть наследственной информации.'],['cytoplasm','Цитоплазма','Внутреннее содержимое клетки, кроме ядра; здесь находятся её структуры.']]},
    bacteria:{name:'Бактерии: формы клеток',type:'bacteria',tag:'Прокариоты',topic:14,about:'Можно сравнить шаровидные и палочковидные клетки. У бактерий нет оформленного ядра, но есть ДНК. По одной форме клетки нельзя определить, полезна бактерия или опасна.',features:[['round','Шаровидные клетки','Такие формы бактерий называют кокками. Круг — это форма целой клетки, а не её ядро.'],['rod','Палочковидные клетки','Эти бактериальные клетки вытянуты. Бактерии могут иметь и другие формы.'],['group','Группа клеток','Несколько клеток могут располагаться рядом. Каждая из показанных клеток — отдельный одноклеточный организм.']]},
    algae:{name:'Зелёная водоросль',type:'algae',tag:'Продуцент',topic:22,about:'Эта зелёная водоросль образует органические вещества на свету. Она служит примером продуцента. Её роль определяется способом питания, а не просто маленьким размером.',features:[['cell','Клетки водоросли','В модели показаны отдельные клетки зелёной водоросли.'],['green','Зелёные структуры','Содержат хлорофилл, участвующий в фотосинтезе.']]},
    consumer:{name:'Инфузория',type:'consumer',tag:'Консумент',topic:22,about:'Инфузория — одноклеточный организм, который может питаться бактериями. В этой связи она является консументом. Пищевую роль определяют по питанию, а не только по внешнему виду.',features:[['cell','Одна клетка — организм','Весь изображённый организм состоит из одной клетки.'],['cilia','Реснички','Многочисленные короткие выросты помогают инфузории двигаться.'],['food','Пищеварительные вакуоли','Внутри них переваривается захваченная пища. Их положение и цвет на схеме условны.']]},
    fungi:{name:'Нити гриба на растительных остатках',type:'fungi',tag:'Редуцент',topic:22,about:'Этот гриб использует вещества отмерших растительных остатков и участвует в их разложении. Он выполняет роль редуцента. Не все грибы питаются одинаково.',features:[['hypha','Гифы','Тонкие ветвящиеся нити, из которых состоит грибница.'],['branch','Ветвление','Ветвящиеся нити помогают грибу осваивать субстрат — материал, на котором он растёт.']]},
    competition:{name:'Две водоросли в одном водоёме',type:'competition',tag:'Общий ограниченный ресурс',topic:21,about:'Оба вида используют свет и минеральные вещества. Если этих ресурсов мало, возможна конкуренция. Одного наблюдения через микроскоп недостаточно, чтобы доказать её: нужны данные об условиях.',features:[['a','Вид А','Один вид водоросли использует свет и растворённые минеральные вещества.'],['b','Вид Б','Другой вид использует те же ресурсы. Отличительный оттенок в модели условный.']]}
  };
  const sampleIds={9:['onion'],10:['onion','leaf','animal'],14:['bacteria'],21:['competition'],22:['algae','consumer','fungi']};
  const specimenPhotos = {
    onion: [
      { file: 'onion-overview.webp', alt: 'Круглое поле зрения с рядами клеток кожицы лука', author: 'Juan Carlos Fonseca Mata', source: 'Onion_epidermis_(microscopic_image)_007533276M.jpg', license: 'CC BY-SA 4.0', licensePath: 'licenses/by-sa/4.0', cropped: true },
      { file: 'onion-closeup.webp', alt: 'Крупный план клеток кожицы лука с отчётливыми стенками', author: 'loganrickert', source: 'Onion_Epidermis_Cells_W.M._40x_-_076.jpg', license: 'CC BY 2.0', licensePath: 'licenses/by/2.0' }
    ],
    leaf: [
      { file: 'leaf-overview.webp', alt: 'Ряды клеток в листе элодеи', author: 'Kelvinsong', source: 'Elodea_chloroplasts_100×.png', license: 'CC BY-SA 3.0', licensePath: 'licenses/by-sa/3.0' },
      { file: 'leaf-closeup.webp', alt: 'Отдельные клетки листа элодеи с зелёными хлоропластами', author: 'Juan Carlos Fonseca Mata', source: 'Chloroplasts_-_Microscopic_view_of_Elodea_canadensis.jpg', license: 'CC BY-SA 4.0', licensePath: 'licenses/by-sa/4.0', cropped: true }
    ],
    animal: [
      { file: 'cheek-overview.webp', alt: 'Группа клеток эпителия щеки под микроскопом', author: 'MaryViennePascual', source: 'Human_cheek_cell.jpg', license: 'CC BY-SA 4.0', licensePath: 'licenses/by-sa/4.0' },
      { file: 'cheek-closeup.webp', alt: 'Одна клетка эпителия щеки: тёмное ядро внутри светлой клетки', author: 'Kyreb', source: 'Human_cheek_cells_from_science_class.jpg', license: 'CC0 1.0', licensePath: 'publicdomain/zero/1.0', cropped: true }
    ]
  };

  function credit(source, author, license, licensePath) {
    return `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(source)}" target="_blank" rel="noopener noreferrer">${author}</a> · <a href="https://creativecommons.org/${licensePath}/" target="_blank" rel="noopener noreferrer">${license}</a>`;
  }

  const instrumentStates = [
    'Микроскоп выключен',
    'Подсветка включена',
    'Препарат на столике',
    'Объектив выбран',
    'Образец в центре поля зрения',
    'Изображение резкое'
  ];

  const scopeModule = () => import('./scope-photo.mjs?v=3');
  const scopeMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function specimenPreview(id) {
    const photo = specimenPhotos[id]?.[0];
    return photo ? `<img src="images/${photo.file}" alt="">` : specimenSvg(id);
  }

  function instrument(step, specimen) {
    const figure = document.createElement('figure');
    figure.className = 'lab-instrument';
    figure.dataset.instrumentStage = step;
    figure.innerHTML = `<div class="lab-instrument-display">
      <div class="lab-instrument-body">
        <img class="lab-instrument-poster" src="images/microscope-photo.webp" alt="">
        <canvas aria-label="Световой микроскоп в процессе настройки"></canvas>
      </div>
      <div class="lab-instrument-preview" aria-hidden="true">
        <div class="lab-instrument-field">${specimenPreview(specimen)}</div>
        <span>В окуляре</span>
      </div>
    </div>
    <figcaption data-instrument-status role="status">${instrumentStates[step]}</figcaption>`;
    return figure;
  }

  function connectInstrument(figure) {
    let model;
    const canvas = figure.querySelector('canvas');
    const status = figure.querySelector('[data-instrument-status]');
    const removal = new MutationObserver(() => {
      if (figure.isConnected) return;
      removal.disconnect();
      model?.dispose();
    });
    removal.observe(document.body, { childList: true, subtree: true });

    scopeModule().then(async ({ mountScope }) => {
      if (!figure.isConnected) return;
      const start = Number(figure.dataset.instrumentStage);
      model = await mountScope(canvas, start, scopeMotion.matches);
      if (!model) return;
      if (!figure.isConnected) { model.dispose(); return; }
      figure.classList.add('lab-instrument-live');
      const current = Number(figure.dataset.instrumentStage);
      if (current !== start) model.go(current);
    }).catch(() => {
      figure.classList.add('lab-instrument-fallback');
    });

    return next => {
      figure.dataset.instrumentStage = next;
      status.textContent = instrumentStates[next];
      model?.go(next);
    };
  }

  function mountPhotoViewer(panel, photos) {
    const field = panel.querySelector('.lab-photo-view');
    const picture = field.querySelector('img');
    const slider = panel.querySelector('[data-photo-zoom]');
    const indicator = panel.querySelector('[data-photo-scale]');
    const less = panel.querySelector('[data-photo-less]');
    const more = panel.querySelector('[data-photo-more]');
    const reset = panel.querySelector('[data-photo-reset]');
    const credits = panel.querySelector('[data-photo-credits]');
    const tabs = [...panel.querySelectorAll('[data-photo]')];
    const maxZoom = Number(slider.max);
    let scale = 1, x = 0, y = 0, drag = null;

    function paint() {
      const roomX = field.clientWidth * (scale - 1) / 2;
      const roomY = field.clientHeight * (scale - 1) / 2;
      x = Math.max(-roomX, Math.min(roomX, x));
      y = Math.max(-roomY, Math.min(roomY, y));
      picture.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      slider.value = Math.round(scale * 100);
      indicator.value = Number(slider.value) + '%';
      less.disabled = scale === 1;
      more.disabled = Number(slider.value) === maxZoom;
    }

    function zoom(percent) {
      const next = Math.max(100, Math.min(maxZoom, percent)) / 100;
      x *= next / scale;
      y *= next / scale;
      scale = next;
      paint();
    }

    function center() { x = 0; y = 0; zoom(100); }

    function select(index) {
      const photo = photos[index];
      picture.src = 'images/' + photo.file;
      picture.alt = photo.alt;
      credits.innerHTML = credit(photo.source, photo.author, photo.license, photo.licensePath)
        + (photo.cropped ? ' · кадрирование и изменение размера' : ' · изменение размера');
      tabs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      center();
    }

    tabs.forEach((tab, index) => tab.addEventListener('click', () => select(index)));
    slider.addEventListener('input', () => zoom(Number(slider.value)));
    less.addEventListener('click', () => zoom(Number(slider.value) - 25));
    more.addEventListener('click', () => zoom(Number(slider.value) + 25));
    reset.addEventListener('click', center);
    picture.addEventListener('error', () => {
      panel.querySelector('[data-photo-error]').textContent = 'Снимок не загрузился. Переключи план или открой оригинал по ссылке под снимком.';
    });
    picture.addEventListener('load', () => { panel.querySelector('[data-photo-error]').textContent = ''; });

    field.addEventListener('pointerdown', event => {
      if (event.button !== 0 || !event.isPrimary || scale === 1) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      field.setPointerCapture(event.pointerId);
    });
    field.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId) return;
      x += event.clientX - drag.x;
      y += event.clientY - drag.y;
      drag.x = event.clientX;
      drag.y = event.clientY;
      paint();
    });
    field.addEventListener('lostpointercapture', () => { drag = null; });
    field.addEventListener('keydown', event => {
      const arrows = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, -30], ArrowDown: [0, 30] };
      if (!arrows[event.key] || scale === 1) return;
      event.preventDefault();
      x += arrows[event.key][0];
      y += arrows[event.key][1];
      paint();
    });
    select(0);
  }

  function photoPanel(sample) {
    return `<h3 class="lab-photo-heading">${esc(sample.name)}</h3>
      <div class="lab-eyepiece lab-photo-view" tabindex="0" role="group" aria-label="Поле зрения микроскопа" aria-describedby="lab-photo-help"><div class="lab-optics"><img draggable="false" alt=""></div></div>
      <div class="lab-photo-tabs" aria-label="Выбор микрофотографии"><button type="button" class="account-button" data-photo>Общий вид</button><button type="button" class="account-button" data-photo>Крупный план</button></div>
      <div class="lab-controls"><label>Увеличение<input type="range" min="100" max="400" value="100" step="5" data-photo-zoom></label></div>
      <div class="lab-photo-controls"><button class="account-button" type="button" data-photo-less aria-label="Уменьшить">−</button><output data-photo-scale>100%</output><button class="account-button" type="button" data-photo-more aria-label="Увеличить">+</button><button class="account-button" type="button" data-photo-reset>Сбросить</button></div>
      <p class="lab-photo-help" id="lab-photo-help">Приблизь снимок и передвинь его пальцем, мышью или клавишами со стрелками.</p>
      <details class="lab-model-note lab-photo-credits"><summary>Источник снимка</summary><p data-photo-credits></p></details><p data-photo-error role="status"></p>`;
  }

  function specimenSvg(id){
    const type=samples[id].type;let shapes='';
    if(type==='bacteria'){
      for(let i=0;i<32;i++){const x=38+(i*83)%420,y=32+(i*113)%436;shapes+=i%2?`<rect data-part="rod" x="${x}" y="${y}" width="34" height="13" rx="6" transform="rotate(${i*19} ${x} ${y})" fill="#8c62bb"/>`:`<circle data-part="round" cx="${x}" cy="${y}" r="9" fill="#da77a5"/>`;}
      shapes+='<g data-part="group" fill="#4975b8"><circle cx="220" cy="230" r="9"/><circle cx="238" cy="230" r="9"/><circle cx="256" cy="230" r="9"/><circle cx="274" cy="230" r="9"/></g>';
    }else if(type==='algae'||type==='competition'){
      for(let i=0;i<14;i++){const x=55+(i*97)%390,y=55+(i*121)%385;const part=type==='competition'?(i%2?'b':'a'):'cell';shapes+=`<ellipse data-part="${part}" cx="${x}" cy="${y}" rx="${i%2?23:32}" ry="32" fill="${type==='competition'&&i%2?'#89cdaa':'#a2d969'}" stroke="#458957" stroke-width="3"/>`;for(let j=0;j<4;j++)shapes+=`<ellipse data-part="${type==='competition'?part:'green'}" cx="${x-12+j*8}" cy="${y+(j%2?10:-10)}" rx="5" ry="11" fill="#378f43"/>`;}
    }else if(type==='consumer'){
      shapes='<ellipse data-part="cell" cx="250" cy="250" rx="105" ry="177" transform="rotate(27 250 250)" fill="#c6e4ec" stroke="#388997" stroke-width="5"/>';
      for(let i=0;i<44;i++){const a=i/44*Math.PI*2;shapes+=`<path data-part="cilia" d="M${250+111*Math.cos(a)} ${250+183*Math.sin(a)} l${18*Math.cos(a)} ${18*Math.sin(a)}" transform="rotate(27 250 250)" stroke="#4ca2ae" stroke-width="3"/>`;}
      for(const [x,y] of [[225,150],[280,235],[230,320],[285,335]])shapes+=`<circle data-part="food" cx="${x}" cy="${y}" r="18" fill="#efc790" stroke="#bb9357" stroke-width="3"/>`;
    }else if(type==='fungi'){
      shapes='<path data-part="hypha" d="M-10 420 Q190 250 300 100 T480 -20 M80 510 Q200 270 450 210 T530 90" fill="none" stroke="#ad7cad" stroke-width="13"/>';
      shapes+='<path data-part="branch" d="M162 295 Q100 180 25 145 M257 147 Q345 170 417 83 M304 251 Q355 327 465 352 M177 345 Q264 423 302 493" fill="none" stroke="#bd92b8" stroke-width="9"/>';
    }
    return `<svg class="lab-specimen" viewBox="0 0 500 500" role="img" aria-label="Учебная схема: ${esc(samples[id].name)}"><rect width="500" height="500" fill="#f8f4dd"/>${shapes}</svg>`;
  }
  function microscopeGame(topic,root,homework,onFinish,{startImmediately=false}={}){
    if(!questions[topic]){root.innerHTML='<p>Лаборатория есть в темах 9, 10, 14, 21 и 22.</p>';return;}
    const deck=questions[topic].map(([text,options,why])=>({text,why,options:shuffle(options.map((text,i)=>({text,correct:i===0})))}));
    let index=0,correct=0,missed=false,locked=false,passed=false,saved=false,chosen=sampleIds[topic][0];
    function progress() {
      return `<ol class="lab-steps" aria-label="Этапы настройки">${stageLabels.map((label, i) => `<li class="${i < index ? 'done' : i === index ? 'current' : ''}" ${i === index ? 'aria-current="step"' : ''}><span aria-hidden="true">${i < index ? '✓' : i+1}</span>${label}</li>`).join('')}</ol>`;
    }
    const scene = instrument(0, chosen);
    let advanceInstrument;
    function placeInstrument() {
      root.querySelector('.lab-machine-slot').replaceWith(scene);
      advanceInstrument ||= connectInstrument(scene);
    }
    function setup() {
      root.innerHTML = `<section class="microscope-lab"><h2>Виртуальный микроскоп</h2>
        <div class="lab-machine-slot"></div>
        <div class="lab-start-panel"><p>Ответь на пять вопросов. После каждого верного ответа микроскоп выполнит один этап настройки.</p>
        <button class="account-primary" data-lab-start type="button">Настроить микроскоп</button></div></section>`;
      placeInstrument();
      root.querySelector('[data-lab-start]').onclick = draw;
    }
    function draw(){
      if(index===5){observe();return;}
      const q=deck[index];
      root.innerHTML=`<section class="microscope-lab"><h2>Виртуальный микроскоп</h2>${progress()}<div class="lab-setup-grid"><div class="lab-machine-slot"></div><section class="lab-question"><p class="eyebrow">Этап ${index+1}: ${stages[index]}</p><h3>${esc(q.text)}</h3><div class="lab-options">${q.options.map((o,i)=>`<button type="button" data-lab-answer="${i}" ${locked?'disabled':''}>${esc(o.text)}</button>`).join('')}</div><div class="lab-feedback" role="status"></div><p class="form-hint">В результат ДЗ входят первые ответы на 5 вопросов. Исправления помогают завершить настройку.</p></section></div></section>`;
      placeInstrument();
      root.querySelectorAll('[data-lab-answer]').forEach(b=>b.onclick=()=>{
        if(locked)return;const ok=q.options[Number(b.dataset.labAnswer)].correct;
        if (ok) {
          locked = true;
          passed = true;
          if (!missed) correct++;
          root.querySelectorAll('[data-lab-answer]').forEach(answer => { answer.disabled = true; });
          b.classList.add('lab-answer-correct');

          advanceInstrument(index + 1);
          const step = root.querySelector('.lab-steps .current');
          step.classList.replace('current', 'done');
          step.removeAttribute('aria-current');
          step.querySelector('span').textContent = '✓';
        } else {
          missed = true;
          b.disabled = true;
          b.classList.add('lab-answer-wrong');
        }
        const box=root.querySelector('.lab-feedback');box.className='lab-feedback '+(ok?'feedback-correct':'feedback-wrong');
        box.innerHTML=`<strong>${ok?'✓ Этап пройден!':'× Попробуй ещё раз'}</strong><p>${esc(q.why)}</p>${ok?`<button type="button" class="account-primary" data-lab-next>${index===4?'Посмотреть в микроскоп':'Следующий этап'}</button>`:''}`;
        if (ok && window.matchMedia('(max-width: 760px)').matches) {
          scene.after(box);
          scene.scrollIntoView({ block: 'start' });
        }
        const next = box.querySelector('[data-lab-next]');
        if (next && !scopeMotion.matches) {
          next.disabled = true;
          window.setTimeout(() => { next.disabled = false; }, 1140);
        }
        next?.addEventListener('click', () => {
          if (!passed) return;
          passed = false;
          index++;
          locked = false;
          missed = false;
          draw();
        });
      });
    }
    function observe(){
      const sample=samples[chosen], bottom=root.querySelector('.lab-bottom');
      const photos = specimenPhotos[chosen];
      root.innerHTML=`<section class="microscope-lab lab-observation"><h2>Виртуальный микроскоп</h2>${progress()}<div class="lab-machine-slot"></div><div class="lab-unlocked"><div><p class="eyebrow">Все 5 этапов завершены</p><h2>Микромир открыт!</h2></div><span>${correct} / 5<br><small>с первой попытки</small></span></div><div class="lab-sample-tabs" aria-label="Выбор образца">${sampleIds[topic].map(id=>`<button type="button" data-lab-sample="${id}" aria-pressed="${id===chosen}">${esc(samples[id].name)}</button>`).join('')}</div><div class="lab-observation-grid"><section class="lab-view-panel">${photos ? photoPanel(sample) : `<div class="lab-eyepiece"><div class="lab-optics">${specimenSvg(chosen)}</div></div><p class="lab-model-note">Учебная модель · цвета и размеры условные</p><div class="lab-controls"><label>Резкость<input type="range" min="0" max="100" value="35" data-lab-focus><output data-focus-status>Настрой резкость</output></label><label>Освещение<input type="range" min="20" max="100" value="70" data-lab-light></label><label>Масштаб схемы<input type="range" min="100" max="180" value="100" data-lab-zoom><output data-zoom-status>100%</output></label></div>`}</section><section class="lab-notebook"><h3>${photos ? 'Что видно' : esc(sample.name)}</h3><p>${esc(sample.about)}</p><h4>Детали образца</h4><div class="lab-feature-buttons">${sample.features.map(([id,label],i)=>`<button type="button" data-lab-feature="${id}">${i+1}. ${esc(label)}</button>`).join('')}</div><div class="lab-detail" aria-live="polite">${photos ? 'Нажми на название детали, чтобы узнать, как её искать.' : 'Нажми на название детали — она подсветится на схеме.'}</div>${chosen==='bacteria'?'<p class="form-hint">ДНК и отсутствие ядерной оболочки нельзя различить на такой схеме форм бактерий. Об устройстве прокариот рассказывает текст темы.</p>':''}<a class="lab-topic-link" target="_blank" rel="noopener noreferrer" href="#lesson-${sample.topic}/terms">Словарик темы § ${sample.topic} ↗</a></section></div><div class="lab-bottom"><p class="game-save-status" role="status"></p><button class="account-button" type="button" data-lab-restart>Настроить заново</button></div></section>`;
      placeInstrument();
      const preview = scene.querySelector('.lab-instrument-field');
      if (preview.dataset.specimen !== chosen) {
        preview.innerHTML = specimenPreview(chosen);
        preview.dataset.specimen = chosen;
      }
      if (bottom) root.querySelector('.lab-bottom').replaceWith(bottom);
      const svg=root.querySelector('.lab-specimen'),optics=root.querySelector('.lab-optics');
      function adjust(){const focus=Number(root.querySelector('[data-lab-focus]').value),light=Number(root.querySelector('[data-lab-light]').value),zoom=Number(root.querySelector('[data-lab-zoom]').value);optics.style.filter=`blur(${Math.abs(focus-70)/9}px) brightness(${light/80+.15})`;svg.style.transform=`scale(${zoom/100})`;root.querySelector('[data-focus-status]').textContent=Math.abs(focus-70)<=4?'✓ Изображение чёткое':'Подбери резкость';root.querySelector('[data-zoom-status]').textContent=zoom+'%';}
      if (photos) mountPhotoViewer(root.querySelector('.lab-view-panel'), photos);
      else {
        root.querySelectorAll('.lab-controls input').forEach(input=>input.oninput=adjust);
        adjust();
      }
      root.querySelectorAll('[data-lab-feature]').forEach(button=>button.onclick=()=>{
        const [id,label,description]=sample.features.find(f=>f[0]===button.dataset.labFeature);
        root.querySelectorAll('[data-lab-feature]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
        svg?.querySelectorAll('[data-part]').forEach(part=>part.classList.toggle('lab-part-active',part.dataset.part===id));
        root.querySelector('.lab-detail').innerHTML=`<strong>${esc(label)}</strong><p>${esc(description)}</p>`;
      });
      root.querySelectorAll('[data-lab-sample]').forEach(button=>button.onclick=()=>{chosen=button.dataset.labSample;observe();});
      const restart = root.querySelector('[data-lab-restart]');
      if (restart) restart.onclick=()=>microscopeGame(topic,root,homework,onFinish);
      if(!saved){saved=true;onFinish?.({homeworkId:homework.id,game:'microscope',topicId:topic,score:correct*20,correct,wrong:5-correct});}

    }
    if (startImmediately) draw();
    else setup();
  }
  Object.assign(G,{microscopeGame,microscopeTopics:Object.keys(questions).map(Number)});
})();

'use strict';
const main=document.getElementById('main');
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline=s=>escapeHTML(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
function sections(l){return l.body.trim().split(/^## /m).filter(Boolean).map((part,i)=>{const lines=part.trim().split('\n');return {id:`section-${i+1}`,title:lines.shift(),lines};});}
function paragraphs(lines){let out='',i=0;while(i<lines.length){const line=lines[i].trim();if(!line){i++;continue;}if(line.startsWith('|')){const rows=[];while(i<lines.length&&lines[i].trim().startsWith('|')){const cells=lines[i++].trim().split('|').slice(1,-1).map(s=>s.trim());if(cells.every(c=>/^:?-+:?$/.test(c)))continue;rows.push(cells);}out+='<div class="table-wrap" tabindex="0" role="region" aria-label="Таблица сравнения"><table><thead><tr>'+rows[0].map(c=>`<th scope="col">${inline(c)}</th>`).join('')+'</tr></thead><tbody>'+rows.slice(1).map(row=>'<tr>'+row.map(c=>`<td>${inline(c)}</td>`).join('')+'</tr>').join('')+'</tbody></table></div>';continue;}out+=`<p>${inline(line)}</p>`;i++;}return out;}
function home() {
  document.title = 'Биология · Школьный портал';
  main.innerHTML = `<section class="home"><p class="eyebrow">Биология · 5 класс</p><h1>Живая природа</h1><p class="lead">От строения клетки до жизни целого леса. Читай параграфы, проверяй себя в играх и исследуй образцы под виртуальным микроскопом.</p><div class="home-links"><a class="account-primary" href="#topics">Все параграфы</a><a class="account-button" href="#lesson-10">Виртуальный микроскоп</a></div></section>
    <section class="biology-sections"><h2>Разделы курса</h2><ul>${CHAPTERS.map((chapter, i) => `<li><a href="#chapter-${i}">${escapeHTML(chapter.name)}</a></li>`).join('')}</ul></section>`;
}
const updatedLessonArtwork = {
  2: 'Папоротник, грибы и стрекоза у лесного водоёма',
  3: 'Рассада, хлеб и банка закваски в теплице'
};

function lessonArtwork(id) {
  if (id === 10) return 'images/plant-cell.webp';
  const file = `images/topics/${String(id).padStart(2, '0')}.webp`;
  return updatedLessonArtwork[id] ? `${file}?v=2` : file;
}

function catalog() {
  document.title = 'Темы · Биология, 5 класс';
  const chapters = CHAPTERS.map((chapter, i) => {
    const topics = LESSONS.filter(lesson => lesson.chapter === i).map(lesson => {
      const isCellLesson = lesson.id === 10;
      const image = lessonArtwork(lesson.id);
      return `<a class="topic-card illustrated-topic" href="#lesson-${lesson.id}">
        <img src="${image}" ${isCellLesson ? 'class="topic-cell-cover" width="1200" height="800"' : 'width="480" height="292"'} alt="" loading="${lesson.id <= 2 ? 'eager' : 'lazy'}" decoding="async">
        <span class="illustrated-topic-title"><span class="illustrated-topic-number">§ ${lesson.id}</span><strong>${escapeHTML(lesson.title)}</strong></span>
      </a>`;
    }).join('');
    return `<section class="chapter-block" id="chapter-${i}">
      <div class="chapter-heading">${i ? `<small>${escapeHTML(chapter.label)}</small>` : ''}<h2>${escapeHTML(chapter.name)}</h2></div>
      <div class="illustrated-topics">${topics}</div>
    </section>`;
  }).join('');
  main.innerHTML = `<a class="page-back" href="#">← На главную</a>
    <header class="page-head catalog-banner"><h1>Живая природа</h1></header>
    <div class="catalog">
      <nav class="chapter-nav" aria-label="Разделы курса"><h2 class="nav-title">Оглавление</h2>${CHAPTERS.map((chapter, i) => `<a href="#chapter-${i}"><small>${escapeHTML(chapter.label)} · ${escapeHTML(chapter.range)}</small>${escapeHTML(chapter.name)}</a>`).join('')}</nav>
      <div>
        ${chapters}
        <div class="book-note"><strong>Об учебных материалах</strong><p>Порядок тем и указанные страницы соответствуют учебнику «Биология. 5 класс. Базовый уровень», под редакцией В. В. Пасечника, серия «Линия жизни», 2023. На сайте размещены самостоятельные объяснения тем, а не текст учебника. Номера страниц помогают найти соответствующий параграф в книге.</p><p><a href="https://media.prosv.ru/content/item/12845/" target="_blank" rel="noopener noreferrer">Информация об учебнике у издателя</a></p></div>
      </div>
    </div>`;
}
function plantCellDiagram() {
  const structures = [
    { name: 'Клеточная стенка', detail: 'Придаёт клетке форму и защищает её.', x: 20, y: 81 },
    { name: 'Мембрана', detail: 'Тонкий слой сразу под клеточной стенкой.', x: 50, y: 73 },
    { name: 'Цитоплазма', detail: 'Светлый слой, в котором находятся структуры клетки.', x: 27, y: 32 },
    { name: 'Вакуоль', detail: 'Большая полость с клеточным соком.', x: 60, y: 43 },
    { name: 'Ядро', detail: 'Хранит наследственную информацию.', x: 24, y: 45 },
    { name: 'Хлоропласт', detail: 'Зелёная структура, где идёт фотосинтез.', x: 68, y: 12 }
  ];
  return `<figure class="plant-cutaway">
    <div class="plant-cutaway-layout">
      <div class="plant-cutaway-model">
        <img src="${lessonArtwork(10)}" width="1200" height="800" loading="lazy"
             alt="Разрез растительной клетки. Строение показано шестью пронумерованными метками.">
        ${structures.map(({x, y}, i) => `<span class="plant-cutaway-pin" style="--pin-x:${x}%;--pin-y:${y}%" aria-hidden="true">${i + 1}</span>`).join('')}
      </div>
      <ol class="plant-cutaway-key">
        ${structures.map(({name, detail}, i) => `<li><span class="plant-cutaway-number" aria-hidden="true">${i + 1}</span><div><strong>${name}</strong><p>${detail}</p></div></li>`).join('')}
      </ol>
    </div>
    <figcaption>Растительная клетка в разрезе. Цвета и размеры частей условны.</figcaption>
  </figure>`;
}

function diagram(id){if(id===10)return plantCellDiagram();
if(id===22)return `<figure class="diagram"><div class="flow" aria-label="Пищевая цепь: трава служит пищей кузнечику, кузнечик лягушке, лягушка ужу"><b>Трава</b><span>→</span><b>Кузнечик</b><span>→</span><b>Лягушка</b><span>→</span><b>Уж</b></div><figcaption>Стрелка направлена от пищи к потребителю. Это одна возможная цепь внутри гораздо более сложной пищевой сети.</figcaption></figure>`;
if(id===6)return `<figure class="diagram"><div class="flow"><b>Вопрос</b><span>→</span><b>Гипотеза</b><span>→</span><b>Опыт и контроль</b><span>→</span><b>Результаты</b><span>→</span><b>Вывод</b></div><figcaption>Порядок исследования. Если результат не поддерживает гипотезу, проверяют метод и уточняют объяснение, а не меняют полученные числа.</figcaption></figure>`;return '';}
function showLesson(id) {
  const lesson = LESSONS.find(item => item.id === id);
  if (!lesson) { catalog(); return; }
  document.title = `§ ${id}. ${lesson.title} · Биология`;

  const parts = sections(lesson);
  const toc = [...parts, { id: 'summary', title: 'Главное' }, { id: 'terms', title: 'Словарь темы' }]
    .map(part => `<a href="#lesson-${id}/${part.id}">${escapeHTML(part.title)}</a>`).join('');
  const chapter = CHAPTERS[lesson.chapter];
  const minutes = Math.max(4, Math.ceil((lesson.body + ' ' + lesson.lead).split(/\s+/).length / 100));
  const artwork = id === 10
    ? `<figure class="lesson-artwork plant-cell-illustration">
         <img src="${lessonArtwork(id)}" width="1200" height="800" alt="Модель одной растительной клетки в разрезе">
         <figcaption>Растительная клетка в разрезе. В центре — крупная вакуоль, сбоку — ядро. Зелёные овалы — хлоропласты.</figcaption>
         <button type="button" class="account-primary lesson-lab-link" hidden>Открыть микроскоп</button>
         <p class="lesson-lab-error" role="status"></p>
       </figure>`
    : `<figure class="lesson-artwork"><img src="${lessonArtwork(id)}" width="480" height="292" alt="${escapeHTML(updatedLessonArtwork[id] || '')}"></figure>`;
  const panels = parts.map((part, i) => {
    const figure = ((id === 10 && i === 3) || (id === 22 && i === 2) || (id === 6 && i === 3)) ? diagram(id) : '';
    return `<section class="lesson-section" id="${part.id}">
      <h2>${escapeHTML(part.title)}</h2>
      ${paragraphs(part.lines)}${figure}
    </section>`;
  });

  main.innerHTML = `<a class="page-back" href="#chapter-${lesson.chapter}">← К оглавлению</a>
    <div class="lesson-layout">
      <aside class="lesson-side">
        <h2 class="side-label">В параграфе</h2>
        <nav class="toc" aria-label="Оглавление параграфа">${toc}</nav>
        <p class="side-meta">Стр. ${lesson.page} в учебнике<br>Около ${minutes} мин на чтение</p>
      </aside>
      <article class="lesson-content">
        <div class="lesson-meta"><span>§ ${id}</span><span>${escapeHTML(chapter.label)}</span></div>
        <h1>${escapeHTML(lesson.title)}</h1>
        <p class="lesson-intro">${inline(lesson.lead)}</p>
        <div class="lesson-text-panel">
          <details class="mobile-toc">
            <summary>В параграфе</summary>
            <nav class="toc" aria-label="Оглавление параграфа">${toc}</nav>
          </details>
          <div class="lesson-opening prose">${panels[0] || ''}${artwork}</div>
          <section class="summary lesson-key-points" id="summary">
            <h2>Главное</h2>
            <ul>${lesson.summary.map(item => `<li>${inline(item)}</li>`).join('')}</ul>
          </section>
          <div class="prose lesson-reading">${panels.slice(1).join('')}</div>
          <section class="terms lesson-glossary" id="terms">
            <h2>Словарь темы</h2>
            <dl>${lesson.terms.map(([term, definition]) => `<div><dt>${inline(term)}</dt><dd>${inline(definition)}</dd></div>`).join('')}</dl>
          </section>
          <nav class="lesson-next" aria-label="Переход между темами">
            ${id > 1 ? `<a href="#lesson-${id-1}"><small>Предыдущая тема · § ${id-1}</small>${escapeHTML(LESSONS[id-2].title)}</a>` : '<a href="#topics">Все темы 5 класса</a>'}
            ${id < LESSONS.length ? `<a href="#lesson-${id+1}"><small>Следующая тема · § ${id+1}</small>${escapeHTML(LESSONS[id].title)}</a>` : '<a href="#topics">Вернуться к темам</a>'}
          </nav>
        </div>
      </article>
    </div>`;
}

let paragraphContents = [];
let currentSection;
let scrollFrame;

function selectParagraphSection(id) {
  if (id === currentSection) return;
  currentSection = id;
  for (const { section, links } of paragraphContents) {
    for (const link of links) {
      if (section.id === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
}

function syncParagraphSection() {
  cancelAnimationFrame(scrollFrame);
  if (!paragraphContents.length) return;
  scrollFrame = requestAnimationFrame(() => {
    const readingLine = Math.min(175, window.innerHeight * .25);
    let visible = paragraphContents[0].section;
    for (const { section } of paragraphContents) {
      if (section.getBoundingClientRect().top > readingLine) break;
      visible = section;
    }
    selectParagraphSection(visible.id);
  });
}

let currentView = '';
function render() {
  const hash = location.hash.slice(1);
  const match = hash.match(/^lesson-(\d+)(?:\/(section-\d+|terms|summary))?$/);
  const isChapter = /^chapter-[0-5]$/.test(hash);
  const view = match ? 'lesson-' + match[1] : hash === 'topics' || isChapter ? 'topics' : 'home';
  const anchor = match?.[2] || (isChapter ? hash : '');
  if (view !== currentView) {
    if (match) showLesson(Number(match[1]));
    else if (view === 'topics') catalog();
    else home();
    currentView = view;
    currentSection = undefined;
    paragraphContents = [...main.querySelectorAll('.lesson-text-panel section[id]')].map(section => ({
      section,
      links: main.querySelectorAll(`.toc a[href="#${view}/${section.id}"]`)
    }));
    if (document.activeElement !== document.body) main.focus({ preventScroll: true });
  }
  for (const link of main.querySelectorAll('.chapter-nav a')) {
    const active = Boolean(anchor && link.hash === '#' + hash);
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  if (match) selectParagraphSection(anchor || paragraphContents[0]?.section.id);
  if (anchor) requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ block: 'start' }));
  else window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', render);
window.addEventListener('scroll', syncParagraphSection, { passive: true });
window.addEventListener('resize', syncParagraphSection);
render();

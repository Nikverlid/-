/* Presentation only. Course data, routes, quizzes, and persisted progress stay in their course scripts. */
(() => {
  const root = document.querySelector('.editorial-course');
  if (!root) return;
  const item = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  function courseHome() {
    const home = root.querySelector(':scope > .hero');
    if (!home || home.dataset.editorial) return;
    home.dataset.editorial = '1';
    const copy = home.firstElementChild;
    const title = copy.querySelector('h1');
    const actions = copy.querySelector('.row');
    copy.querySelectorAll(':scope > p').forEach(p => {
      if (p.matches('.meter')) {
        const match = p.textContent.match(/(\d+) из (\d+)/);
        if (match) p.textContent = 'Пройдено: ' + match[1] + ' из ' + match[2];
        else p.remove();
      } else p.remove();
    });
    if (actions) for (const a of actions.querySelectorAll('a')) {
      if (/^#(?:topics|chapter-1)$/.test(a.getAttribute('href'))) a.remove();
      else if (/Все прежние практикумы/.test(a.textContent)) a.textContent = 'Лаборатории';
      else if (/Все лаборатории/.test(a.textContent)) a.textContent = 'Лаборатории';
      else if (/Продолжить/.test(a.textContent)) a.classList.add('primary');
    }
    const toolbar = root.querySelector('.toolbar'), search = toolbar?.querySelector('input[type="search"]');
    if (toolbar && search) {
      if (!root.querySelector('#topics > h2')) {
        const h = item('h2','Оглавление','editorial-toc-title');
        toolbar.before(h);
      }
      const chapterLinks = [...toolbar.querySelectorAll('.row a[href^="#section-"]')];
      const chapters = [...root.querySelectorAll('.chapter[id]')];
      if (chapterLinks.length || chapters.length > 1) {
        const jump = item('select',null,'editorial-jump');
        jump.setAttribute('aria-label','Перейти к разделу');
        const placeholder = new Option('К разделу…','',true,true);
        jump.append(placeholder);
        if (chapterLinks.length) {
          chapterLinks.forEach(a => jump.append(new Option(a.textContent,a.hash)));
          const previous = chapterLinks[0].parentElement;
          if (previous.children.length === chapterLinks.length) previous.remove(); else chapterLinks.forEach(a=>a.remove());
        } else chapters.forEach(c=>jump.append(new Option(c.querySelector('h2').textContent,'#'+c.id)));
        search.after(jump);
        jump.addEventListener('change',()=>{
          if (!jump.value) return;
          const target = document.getElementById(jump.value.slice(1));
          if (target) { target.scrollIntoView({block:'start'}); const heading=target.querySelector('h2'); if (heading) {heading.tabIndex=-1;heading.focus({preventScroll:true});} }
          else location.hash=jump.value;
          jump.value='';
        });
      }
    }
    if (title && actions && !actions.children.length) actions.remove();
  }
  function lessonLayout() {
    const article = root.querySelector('.layout > .paper');
    if (!article || article.dataset.editorial) return;
    article.dataset.editorial = '1';
    const copy = article.querySelector('.lesson-copy'), cover = article.querySelector('.lesson-cover');
    if (!copy || !cover) return;
    const original = copy.querySelector('h2');
    if (original && original.textContent.trim() === 'Разбираем тему') original.textContent = 'Теория';
    const practice = copy.querySelector('.mission'), quizField = copy.querySelector('.quiz,[id="quiz-go"]');
    if (!practice || !quizField) return;
    const quiz = [...copy.querySelectorAll('h2,h3')].find(x=>/проверь себя|самопроверка/i.test(x.textContent)) || quizField;
    const nav = item('nav',null,'editorial-lesson-nav'); nav.setAttribute('aria-label','На этой странице');
    for (const [label,target] of [['Теория',copy],['Практикум',practice],['Проверка',quiz]]) {
      const button = item('button',label);
      button.type='button';
      button.addEventListener('click',()=>{
        target.scrollIntoView({block:'start'});
        const focus = target.matches('h2,h3,button') ? target : target.querySelector('h2,h3') || target;
        if (!focus.matches('button')) focus.tabIndex=-1;
        focus.focus({preventScroll:true});
      });
      nav.append(button);
    }
    cover.after(nav);
  }
  new MutationObserver(()=>{courseHome();lessonLayout()}).observe(root,{childList:true});
  courseHome();lessonLayout();
})();

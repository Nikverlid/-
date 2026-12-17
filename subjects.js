(() => {
  const button = document.getElementById('subjectToggle');
  const menu = document.getElementById('subjectMenu');
  const active = button.dataset.subject;
  const nestedBiology = active === 'biology' || active === 'biology-classes';
  const endpoint = 'https://mgoncxhbyqufswuouuja.supabase.co/functions/v1/school-api';

  function savedToken() {
    try { return localStorage.getItem('schoolToken') || sessionStorage.getItem('schoolToken') || ''; }
    catch { return ''; }
  }

  async function request(action, data = {}, token = savedToken(), signal) {
    const response = await fetch(endpoint, {
      method: 'POST', signal,
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: 'Bearer ' + token }) },
      body: JSON.stringify({ action, ...data })
    });
    const result = await response.json();
    if (!response.ok || result.error) throw new Error(result.error || 'Сервис временно недоступен');
    return result;
  }

  function available(user) {
    if (user.role === 'admin') return ['literature', 'biology', 'physics9', 'history9', 'geography9', 'russian9', 'algebra9', 'geometry9', 'statistics9', 'social9', 'biology9', 'english9', 'chemistry9'];
    if (user.role === 'teacher') return user.subject === 'biology' ? ['biology'] : ['literature'];
    if (/^5[АБ]$/.test(user.class)) return ['biology'];
    if (/^9[АБ]$/.test(user.class)) return ['literature', 'physics9', 'history9', 'geography9', 'russian9', 'algebra9', 'geometry9', 'statistics9', 'social9', 'biology9', 'english9', 'chemistry9'];
    if (/^[78][АБ]$/.test(user.class)) return ['literature'];
    return [];
  }

  function setOpen(open) {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }

  function render(user) {
    menu.style.maxHeight = 'min(68vh, 30rem)';
    menu.style.overflowY = 'auto';
    menu.style.overscrollBehavior = 'contain';
    const labels = { literature: 'Литература', biology: 'Биология', physics9: 'Физика', history9: 'История', geography9: 'География', russian9: 'Русский язык', algebra9: 'Алгебра', geometry9: 'Геометрия', statistics9: 'Вероятность и статистика', social9: 'Обществознание', biology9: 'Биология', english9: 'Английский язык', chemistry9: 'Химия' };
    const paths = { literature: nestedBiology ? '../' : './', biology: nestedBiology ? './' : './biology/', physics9: nestedBiology ? '../grade9/course.html' : './grade9/course.html', history9: nestedBiology ? '../grade9/history.html' : './grade9/history.html', geography9: nestedBiology ? '../grade9/geography.html' : './grade9/geography.html', russian9: nestedBiology ? '../grade9/russian.html' : './grade9/russian.html', algebra9: nestedBiology ? '../grade9/algebra.html' : './grade9/algebra.html', geometry9: nestedBiology ? '../grade9/geometry.html' : './grade9/geometry.html', statistics9: nestedBiology ? '../grade9/statistics.html' : './grade9/statistics.html', social9: nestedBiology ? '../grade9/social.html' : './grade9/social.html', biology9: nestedBiology ? '../grade9/biology.html' : './grade9/biology.html', english9: nestedBiology ? '../grade9/english.html' : './grade9/english.html', chemistry9: nestedBiology ? '../grade9/chemistry.html' : './grade9/chemistry.html' };
    const subjects = available(user);
    const hasBiologyChoice = subjects.includes('biology') && subjects.includes('biology9');
    const links = subjects.filter(subject => !hasBiologyChoice || subject !== 'biology9').map(subject => {
      const link = document.createElement('a');
      const choosingBiology = hasBiologyChoice && subject === 'biology';
      link.href = choosingBiology ? (nestedBiology ? '../biology/classes.html' : './biology/classes.html') : paths[subject];
      link.textContent = labels[subject];
      if ((!choosingBiology && subject === active) || (choosingBiology && active === 'biology-classes')) link.setAttribute('aria-current', 'page');
      else if (choosingBiology && (active === 'biology' || active === 'biology9')) link.setAttribute('aria-current', 'location');
      return link;
    });
    if (subjects.includes('physics9')) {
      const catalog = document.createElement('a');
      catalog.href = nestedBiology ? '../grade9/subjects.html' : './grade9/subjects.html';
      catalog.textContent = 'Все предметы';
      if (active === 'grade9') catalog.setAttribute('aria-current', 'page');
      links.unshift(catalog);
    }
    if (!links.length) {
      const message = document.createElement('p');
      message.textContent = 'Для ' + user.class + ' пока нет опубликованных предметов.';
      links.push(message);
    }
    menu.replaceChildren(...links);
    button.disabled = false;
  }

  button.addEventListener('click', () => setOpen(menu.hidden));
  document.addEventListener('click', event => {
    if (!event.target.closest('.subject-switcher')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      button.focus();
    }
  });

  window.SchoolPortal = { available, render, request, savedToken };
})();

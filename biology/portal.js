(() => {
  const portal = window.SchoolPortal;
  const controls = document.getElementById('bioControls');
  const status = document.getElementById('portalStatus');
  const modal = document.createElement('dialog');
  modal.className = 'account-dialog';
  modal.setAttribute('aria-labelledby', 'bioDashboardTitle');
  document.body.append(modal);

  const esc = escapeHTML;
  const gameNames = { truth: 'Правда или ложь', crossword: 'Кроссворд', own: 'Своя игра', wheel: 'Колесо фортуны', microscope: 'Микроскоп' };
  const names = Object.entries(gameNames);
  const title = topic => LESSONS.find(lesson => lesson.id === topic)?.title || '';
  const api = (action, data) => portal.request('bio_' + action, data);
  let user, dash, selectedClass;
  let activeGameScreen = null;

  function leaveGameFullscreen() {
    const screen = activeGameScreen;
    screen?.classList.remove('game-expanded');
    document.body.classList.remove('has-expanded-game');
    const button = screen?.querySelector('[data-fullscreen]');
    if (button) {
      button.textContent = 'На весь экран';
      button.setAttribute('aria-pressed', 'false');
    }
    if (screen && document.fullscreenElement === screen) document.exitFullscreen?.().catch(() => {});
  }

  async function refresh() {
    dash = await api('dashboard');
    return dash;
  }

  function showDashboardError(message) {
    modal.innerHTML = '<div class="account-shell"><h2 id="bioDashboardTitle">Биология</h2><p class="account-error" role="status"></p><button class="account-button" data-close>Закрыть</button></div>';
    modal.querySelector('[role="status"]').textContent = message;
  }

  const gameLabel = h => esc(gameNames[h.game]);
  const lessonLabel = h => '§ ' + h.topic + ' · ' + esc(title(h.topic));

  function resultsTable() {
    const rows = dash.results.filter(r => r.score != null && (user.role === 'student' || r.class === selectedClass));
    if (!rows.length) return '<p>Завершённых попыток пока нет.</p>';
    return `<div class="table-wrap account-results"><table><thead><tr>${user.role === 'student' ? '' : '<th scope="col">Ученик</th>'}<th scope="col">Задание</th><th scope="col">Результат</th></tr></thead><tbody>${rows.map(r => `<tr>${user.role === 'student' ? '' : `<td>${esc(r.student_name)}</td>`}<td>${lessonLabel(r)}<br>${gameLabel(r)}</td><td>${Number(r.score)}%</td></tr>`).join('')}</tbody></table></div>`;
  }

  function studentDashboard() {
    const cards = dash.homework.filter(h => h.active).map(h => {
      const runs = dash.results.filter(r => r.homework_id === h.id);
      const pending = runs.some(r => r.score === null);
      const remaining = Math.max(0, h.attempts - runs.length);
      const label = pending ? 'Продолжить' : 'Открыть тему';
      return `<article class="assignment-row"><div><strong>${lessonLabel(h)}</strong><span>${gameLabel(h)}</span></div><span>${pending ? 'Попытка начата' : remaining ? 'Осталось попыток: ' + remaining : 'Попытки завершены'}</span>${pending || remaining ? `<a href="#lesson-${h.topic}" data-close>${label}</a>` : ''}</article>`;
    });
    return `<div class="assignment-list">${cards.join('') || '<p>Сейчас нет открытых заданий.</p>'}</div><section class="bio-results"><h3>Мои результаты</h3>${resultsTable()}</section>`;
  }

  function teacherDashboard() {
    if (!dash.classes.length) return '<p>Для этого аккаунта пока не назначены классы.</p>';
    if (!dash.classes.includes(selectedClass)) selectedClass = dash.classes[0];
    const cards = dash.homework.filter(h => h.active && h.class === selectedClass).map(h => `<article class="assignment-row"><div><strong>${lessonLabel(h)}</strong><span>${gameLabel(h)}</span></div><span>Попыток: ${h.attempts}</span><button type="button" class="text-action" data-close-assignment="${esc(h.id)}">Закрыть доступ</button></article>`);
    const teacherForm = user.role === 'admin' ? `<details class="dash-card bio-results"><summary>Добавить учителя биологии</summary><form id="bioTeacherForm" class="account-form"><label>Имя и фамилия<input name="name" required minlength="4" maxlength="100"></label><label>Пароль для входа<input name="password" type="password" required minlength="12" maxlength="128" autocomplete="new-password"></label><fieldset><legend>Классы</legend><div class="bio-class-options"><label><input type="checkbox" name="classes" value="5А"> 5А</label><label><input type="checkbox" name="classes" value="5Б"> 5Б</label></div></fieldset><button type="submit" class="account-primary">Создать аккаунт</button><p role="status"></p></form></details>` : '';
    return `<div class="staff-tabs"><label>Класс<select id="bioClass">${dash.classes.map(c => `<option ${c === selectedClass ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label></div>
      <section class="dash-card"><h3>Назначить игру</h3><form id="bioAssignForm" class="account-form">
      <label>Тема<select name="topic">${LESSONS.map(l => `<option value="${l.id}">§ ${l.id} · ${esc(l.title)}</option>`).join('')}</select></label>
      <label>Игра<select name="game">${names.map(([key, name]) => `<option value="${key}">${name}</option>`).join('')}</select></label>
      <label>Количество попыток<input name="attempts" type="number" min="1" max="100" value="1" required></label>
      <button type="submit" class="account-primary">Назначить</button></form></section>
      <section class="bio-results"><h3>Открытые задания · ${esc(selectedClass)}</h3><div class="assignment-list">${cards.join('') || '<p>Открытых заданий пока нет.</p>'}</div></section>
      <section class="bio-results"><h3>Результаты · ${esc(selectedClass)}</h3>${resultsTable()}</section>
      ${teacherForm}`;
  }

  async function update(button, operation, label) {
    const feedback = button.closest('form')?.querySelector('[role="status"]') || modal.querySelector('.account-feedback');
    button.disabled = true;
    feedback.textContent = '';
    try {
      await operation();
      await refresh();
      if (modal.open) drawDashboard(label);
      renderGameGate();
    } catch (error) {
      feedback.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  }

  function drawDashboard(message = '') {
    const student = user.role === 'student';
    modal.innerHTML = `<div class="account-shell dashboard-shell"><div class="dash-heading"><h2 id="bioDashboardTitle">${student ? 'Домашние задания' : 'Кабинет по биологии'}</h2><button class="account-button" data-close>Закрыть</button></div><p class="account-feedback" role="status">${esc(message)}</p>${student ? studentDashboard() : teacherDashboard()}</div>`;
    modal.querySelector('#bioClass')?.addEventListener('change', event => {
      selectedClass = event.target.value;
      drawDashboard();
    });
    const assign = modal.querySelector('#bioAssignForm');
    if (assign) {
      const { topic, game } = assign.elements;
      const syncGame = () => {
        const microscope = game.querySelector('[value="microscope"]');
        microscope.disabled = !window.BIOLOGY_GAMES.microscopeTopics.includes(Number(topic.value));
        if (microscope.disabled && game.value === 'microscope') game.value = 'truth';
      };
      topic.addEventListener('change', syncGame);
      syncGame();
      assign.addEventListener('submit', event => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(assign));
        const payload = { class: selectedClass, topic: Number(data.topic), game: data.game, attempts: Number(data.attempts) };
        update(event.submitter, () => api('assign', payload), 'Задание назначено.');
      });
    }
    modal.querySelectorAll('[data-close-assignment]').forEach(button => button.addEventListener('click', () => {
      update(button, () => api('close', { id: button.dataset.closeAssignment }), 'Доступ к заданию закрыт.');
    }));
    const teacher = modal.querySelector('#bioTeacherForm');
    teacher?.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(teacher);
      const payload = { name: data.get('name'), password: data.get('password'), classes: data.getAll('classes') };
      update(event.submitter, () => portal.request('create_biology_teacher', payload), 'Аккаунт учителя биологии создан.');
    });
  }

  async function openDashboard() {
    if (modal.open) return;
    showDashboardError('Загружаем задания и результаты…');
    modal.showModal();
    try {
      await refresh();
      if (modal.open) drawDashboard();
    } catch (error) {
      if (modal.open) showDashboardError(error.message);
    }
  }

  function signIn() {
    location.replace('../?subject=biology' + location.hash);
  }

  async function enter() {
    if (!portal.savedToken()) { signIn(); return; }
    try {
      user = (await portal.request('profile')).user;
      if (!portal.available(user).includes('biology')) { location.replace('../'); return; }
      portal.render(user);
      controls.innerHTML = `<span class="account-name">${esc(user.name)}${user.class ? ' · ' + esc(user.class) : ''}</span><button class="account-button" data-open-dashboard>${user.role === 'student' ? 'ДЗ и результаты' : 'Кабинет'}</button><button class="account-button account-quiet" data-logout>Выйти</button>`;
      status.hidden = true;
      document.documentElement.classList.remove('portal-verifying');
      await refresh();
      renderGameGate();
    } catch (error) {
      if (/Войдите в аккаунт/.test(error.message)) { signIn(); return; }
      if (!user) {
        status.textContent = error.message + ' ';
        const retry = document.createElement('button');
        retry.textContent = 'Повторить';
        retry.className = 'account-button';
        retry.onclick = () => location.reload();
        status.append(retry);
      } else {
        renderGameGate();
      }
    }
  }

  modal.addEventListener('click', event => {
    if (event.target.closest('[data-close]')) modal.close();
  });
  document.addEventListener('click', async event => {
    if (event.target.closest('[data-open-dashboard]')) openDashboard();
    const exit = event.target.closest('[data-logout]');
    if (!exit || exit.disabled) return;
    exit.disabled = true;
    try { await portal.request('logout'); }
    finally {
      try { localStorage.removeItem('schoolToken'); } catch {}
      try { sessionStorage.removeItem('schoolToken'); } catch {}
      location.replace('../');
    }
  });
  window.addEventListener('hashchange', renderGameGate);
  window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) leaveGameFullscreen(); });
  window.addEventListener('keydown', event => { if (event.key === 'Escape' && !document.fullscreenElement) leaveGameFullscreen(); });
  enter();

  function renderGameGate() {
    const match = location.hash.match(/^#lesson-(\d+)/);
    const content = document.querySelector('.lesson-content');
    if(activeGameScreen&&!activeGameScreen.isConnected){leaveGameFullscreen();activeGameScreen=null;}
    if (!match || !content) return;
    const topic = Number(match[1]);
    const staff = user && user.role !== 'student';
    if (!user) return;
    const assigned = staff ? [] : (dash?.homework || []).filter(h => h.active && h.topic === topic && h.class === user.class);
    const playable = h => {
      const attempts = dash.results.filter(r => r.homework_id === h.id);
      return attempts.some(r => r.score === null) || attempts.length < h.attempts;
    };
    const layout=content.closest('.lesson-layout');
    const text=content.querySelector('.lesson-text-panel');
    let hub=content.querySelector('.lesson-activities');
    // Anchor navigation should preserve the text and ongoing games.
    const identity=`${user.id}:${staff}:${assigned.filter(playable).map(h=>h.id).join(',')}`;
    if(hub?.dataset.identity===identity){
      if(/\/(section-\d+|terms|summary)$/.test(location.hash))hub.showText();
      return;
    }
    if(hub){leaveGameFullscreen();activeGameScreen=null;hub.remove();}
    hub=document.createElement('section');
    hub.className='lesson-activities';hub.dataset.identity=identity;
    const games=[['truth','Правда или ложь','20 утверждений','✓ / ×'],['crossword','Кроссворд','10 слов в каждом варианте','▦'],['own','Своя игра','Табло вопросов и очки','100'],['wheel','Колесо фортуны',staff?'Выбор участника и вопросы':'Барабан, буквы и слова','◉']];
    if(window.BIOLOGY_GAMES.microscopeTopics.includes(topic))games.push(['microscope','Микроскоп','5 вопросов → исследование образца','🔬']);
    const practice = window.BiologyPractice?.get(topic);
    if (practice) games.unshift(['practice', practice.title, practice.description, '✦']);
    const canPlay=game=>game==='practice'||staff||assigned.some(h=>h.game===game&&playable(h));
    hub.innerHTML=`<div class="lesson-choice"><p class="eyebrow">Выбери занятие</p><div class="activity-grid"><button class="activity-tile activity-text" type="button" data-activity="text"><span class="activity-symbol" aria-hidden="true">Аа</span><strong>Текст темы</strong><small>Объяснение, термины и главное</small><b>Открыть →</b></button>${games.map(([key,name,desc,icon])=>`<button class="activity-tile" type="button" data-activity="${key}" ${canPlay(key)?'':'disabled'}><span class="activity-symbol" aria-hidden="true">${icon}</span><strong>${name}</strong><small>${desc}</small><b>${canPlay(key)?(key==='practice'||staff?'Запустить →':'Выполнить ДЗ →'):(assigned.some(h=>h.game===key)?'Попытки завершены':'Закрыто · ждём ДЗ')}</b></button>`).join('')}</div><p class="form-hint">${staff?'Все игры открыты для урока: «Своя игра» — для команд, колесо — с сохранёнными списками участников.':(practice?'Текст темы и практикум открыты всегда. Остальные игры открывает учитель через домашнее задание.':'Текст темы открыт всегда. Игры открывает учитель, назначая домашнее задание.')}</p><p class="account-error game-start-error" role="status"></p></div><button class="account-button activity-back" type="button" hidden>← К выбору занятия</button><div class="activity-play" hidden></div>`;
    content.querySelector('.lesson-intro').after(hub);
    const microscopeLink = text.querySelector('.lesson-lab-link');
    if (microscopeLink) {
      microscopeLink.hidden = !canPlay('microscope');
      microscopeLink.onclick = () => hub.querySelector('[data-activity="microscope"]:enabled')?.click();
    }
    const choice=hub.querySelector('.lesson-choice'),play=hub.querySelector('.activity-play'),back=hub.querySelector('.activity-back');
    function menu() {
      if (hub.dataset.refreshOnExit === 'true') {
        hub.remove();
        leaveGameFullscreen();
        activeGameScreen = null;
        renderGameGate();
        return;
      }
      leaveGameFullscreen();activeGameScreen=null;
      choice.hidden=false;back.hidden=true;play.hidden=true;play.replaceChildren();text.hidden=true;layout.classList.add('is-activity');
    }
    hub.showText=()=>{leaveGameFullscreen();activeGameScreen=null;choice.hidden=true;back.hidden=false;play.hidden=true;play.replaceChildren();text.hidden=false;layout.classList.remove('is-activity');};
    back.onclick=()=>{menu();hub.querySelector('[data-activity="text"]').focus();};
    hub.querySelector('[data-activity="text"]').onclick=hub.showText;
    async function launchActivity(button, briefed = false) {
      const game = button.dataset.activity;
      if (!canPlay(game)) return;
      const fromReading = !text.hidden;
      const name = games.find(item => item[0] === game)[1];
      const briefing = window.BiologyBriefings?.get(game, topic);
      if (briefing && !briefed) {
        const opener = fromReading ? microscopeLink : button;
        const restore = () => fromReading ? hub.showText() : menu();
        choice.hidden = true;
        back.hidden = true;
        text.hidden = true;
        play.hidden = false;
        layout.classList.add('is-activity');
        window.BiologyBriefings.show(play, {
          game, topic, title: game === 'microscope' ? 'Виртуальный микроскоп' : name, briefing,
          homework: !staff && game === 'microscope',
          onStart() {
            if (!hub.isConnected) return;
            restore();
            launchActivity(button, true);
          },
          onBack() {
            restore();
            opener?.focus();
          }
        });
        return;
      }
      const error = fromReading ? text.querySelector('.lesson-lab-error') : choice.querySelector('.game-start-error');
      if (error) error.textContent = '';
      let attempt;
      const assignment = assigned.find(h => h.game === game && playable(h));
      const buttons = [...choice.querySelectorAll('button:not(:disabled)')];
      buttons.forEach(control => { control.disabled = true; });
      try {
        if (!staff && game !== 'practice') attempt = await api('start', { id: assignment.id });
        if (!hub.isConnected || (fromReading ? text.hidden : choice.hidden)) return;
      } catch (failure) {
        if (error) error.textContent = failure.message;
        return;
      } finally {
        buttons.forEach(control => { control.disabled = false; });
      }
      choice.hidden=true;back.hidden=false;text.hidden=true;play.hidden=false;layout.classList.add('is-activity');
      const homework = staff
        ? { id: null, classroom: true, rosterApi: api, classes: dash?.classes || [] }
        : { ...assignment, playerName: user.name };
      back.hidden=true;
      play.innerHTML=`<div class="game-screen" data-game="${game}"><header class="game-toolbar"><strong>${esc(name)}</strong><div><button class="account-button" type="button" data-fullscreen aria-pressed="false">На весь экран</button><button class="account-button" type="button" data-game-exit>← К выбору</button></div></header><div class="game-screen-body" tabindex="-1"></div></div>`;
      const screen=play.querySelector('.game-screen'),gameRoot=play.querySelector('.game-screen-body');activeGameScreen=screen;
      screen.querySelector('[data-game-exit]').onclick=()=>{menu();content.querySelector('[data-activity="text"]')?.focus();};
      const fullscreen = screen.querySelector('[data-fullscreen]');
      async function expandGame() {
        screen.classList.add('game-expanded');
        document.body.classList.add('has-expanded-game');
        fullscreen.textContent = 'Свернуть';
        fullscreen.setAttribute('aria-pressed', 'true');
        gameRoot.focus({preventScroll:true});
        try {
          await screen.requestFullscreen?.({navigationUI:'hide'});
        } catch {
          // The expanded layout also works when the browser denies fullscreen.
        }
      }
      fullscreen.onclick = () => {
        if (screen.classList.contains('game-expanded')) leaveGameFullscreen();
        else expandGame();
      };
      const finish = async result => {
        const feedback = play.querySelector('.game-save-status');
        if (staff) {
          if (feedback) feedback.textContent = 'Режим урока. Результат виден на экране.';
          return;
        }
        const restart = gameRoot.querySelector('[data-game-restart], [data-restart], [data-lab-restart]');
        const backToActivities = document.createElement('button');
        backToActivities.type = 'button';
        backToActivities.className = 'account-button';
        backToActivities.textContent = 'К выбору занятия';
        backToActivities.addEventListener('click', () => screen.querySelector('[data-game-exit]').click());
        if (restart) queueMicrotask(() => restart.replaceWith(backToActivities));

        async function saveResult() {
          if (!feedback) return;
          feedback.textContent = 'Сохраняем результат…';
          try {
            const saved = await api('finish', { id: attempt.id, correct: result.correct, wrong: result.wrong });
            feedback.textContent = 'Результат сохранён: ' + saved.score + '%.';
            await refresh().catch(() => {});
            hub.dataset.refreshOnExit = 'true';
          } catch (error) {
            await refresh().catch(() => {});
            const saved = dash?.results.find(r => r.id === attempt.id && r.score !== null);
            if (saved) {
              feedback.textContent = 'Результат сохранён: ' + saved.score + '%.';
              hub.dataset.refreshOnExit = 'true';
              return;
            }
            feedback.textContent = 'Не удалось сохранить результат: ' + error.message + ' ';
            const retry = document.createElement('button');
            retry.type = 'button';
            retry.className = 'account-button';
            retry.textContent = 'Повторить';
            retry.addEventListener('click', saveResult);
            feedback.append(retry);
          }
        }
        await saveResult();
      };
      if (game === 'practice') {
        window.BiologyPractice.mount(topic, gameRoot);
        if (briefed) expandGame();
        else {
          gameRoot.focus({preventScroll:true});
          gameRoot.scrollIntoView({block:'start'});
        }
        return;
      }
      const methods={truth:'statementGame',crossword:'crosswordGame',own:'ownGame',wheel:'wheelGame',microscope:'microscopeGame'};
      window.BIOLOGY_GAMES[methods[game]](topic, gameRoot, homework, finish, {startImmediately: briefed});
      if (briefed) expandGame();
      else fullscreen.focus({preventScroll:true});
    }
    hub.querySelectorAll('[data-activity]:not([data-activity="text"])').forEach(button => {
      button.addEventListener('click', () => launchActivity(button));
    });
    if (topic === 10 || /\/(section-\d+|terms|summary)$/.test(location.hash)) hub.showText();
    else menu();
  }

})();

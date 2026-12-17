(() => {
  const portal = window.SchoolPortal;
  if (!portal?.savedToken()) return;
  portal.request('profile').then(({user}) => {
    if (!user?.role) return;
    portal.render(user);
    const allowed = portal.available(user);
    let shown = 0;
    document.querySelectorAll('[data-course]').forEach(card => {
      card.hidden = !allowed.includes(card.dataset.course);
      if (!card.hidden) shown++;
    });
    if (!shown) {
      document.querySelector('.class-options').hidden = true;
      const feedback = document.querySelector('.empty');
      feedback.hidden = false;
      feedback.textContent = 'Для этого аккаунта пока нет доступного курса биологии.';
    }
  }).catch(() => {
    // Public course links still work when a saved login has expired or is unavailable.
  });
})();

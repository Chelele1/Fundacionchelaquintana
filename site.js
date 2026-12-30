(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  button?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
  const current = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('#site-nav a').forEach(a => {
    if(a.getAttribute('href') === current) {
      a.setAttribute('aria-current','page');
      const details=a.closest('details');
      if(details) details.querySelector('summary')?.setAttribute('aria-label','Teaching, current section');
    }
  });
  const dialog = document.querySelector('.lightbox');
  if(dialog && typeof dialog.showModal === 'function') {
    const picture = dialog.querySelector('img');
    document.querySelectorAll('a.zoom').forEach(a => a.addEventListener('click', e => {
      if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); picture.src = a.href;
      picture.alt = a.querySelector('img')?.alt || 'Foundation photograph';
      dialog.showModal();
    }));
    dialog.querySelector('button')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { picture.removeAttribute('src'); });
  }
})();

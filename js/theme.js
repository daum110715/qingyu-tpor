(function(){
  const btn  = document.getElementById('theme-btn');
  const html = document.documentElement;

  const getStorage = (key) => {
    try { return localStorage.getItem(key); } catch(e) { return null; }
  };
  const setStorage = (key, val) => {
    try { localStorage.setItem(key, val); } catch(e) {}
  };

  if (getStorage('theme') !== 'dark') html.classList.add('light');

  let switching = false;
  btn && btn.addEventListener('click', (e) => {
    if (switching) return;
    switching = true;

    // Record click position for the circular animation origin
    const x = e.clientX ?? (btn.getBoundingClientRect().left + btn.offsetWidth  / 2);
    const y = e.clientY ?? (btn.getBoundingClientRect().top  + btn.offsetHeight / 2);
    html.style.setProperty('--click-x', x + 'px');
    html.style.setProperty('--click-y', y + 'px');

    const update = () => {
      html.classList.toggle('light');
      setStorage('theme', html.classList.contains('light') ? 'light' : 'dark');
    };

    if (document.startViewTransition) {
      // Kill CSS transitions so they don't fight with the view-transition snapshot
      html.classList.add('disable-transitions');
      const vt = document.startViewTransition(update);
      vt.ready.then(() => html.classList.remove('disable-transitions'))
              .catch(() => html.classList.remove('disable-transitions'));
      vt.finished.finally(() => { switching = false; });
    } else {
      // Fallback: instant switch for browsers without View Transitions API
      update();
      switching = false;
    }
  });
})();

(function(){
  const html = document.documentElement;
  const btns = document.querySelectorAll('.fs-btn');

  const getStorage = (key) => {
    try { return localStorage.getItem(key); } catch(e) { return null; }
  };
  const setStorage = (key, val) => {
    try { localStorage.setItem(key, val); } catch(e) {}
  };

  function apply(size) {
    html.classList.remove('fs-small', 'fs-medium', 'fs-large');
    if (size !== 'small') html.classList.add('fs-' + size);
    btns.forEach(b => b.classList.toggle('active', b.dataset.size === size));
    setStorage('font-size', size);
  }

  function defaultSize() {
    return window.matchMedia('(orientation: landscape) and (max-width: 900px)').matches
      ? 'medium' : 'small';
  }

  apply(getStorage('font-size') || defaultSize());
  btns.forEach(b => b.addEventListener('click', () => apply(b.dataset.size)));
})();

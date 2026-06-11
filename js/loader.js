(function(){
  const el   = document.getElementById('loader');
  const fill = document.getElementById('loader-fill');
  const pct  = document.getElementById('loader-pct');
  if (!el) return;

  let p = 0;
  let loaded = false;
  window.addEventListener('load', () => { loaded = true; });

  // 3s safety timeout: force finish even if load event never fires
  setTimeout(() => { loaded = true; }, 3000);

  const finish = () => {
    p = 100;
    clearInterval(t);
    fill.style.width = '100%';
    pct.textContent = '100%';
    setTimeout(() => {
      el.classList.add('out');
      if (typeof window.__onLoaderDone === 'function') {
        window.__onLoaderDone();
      } else {
        document.querySelector('.hero')?.classList.add('hero-ready');
      }
    }, 260);
  };

  const t = setInterval(() => {
    // slow down as it gets closer to 100 unless the window is loaded
    const step = loaded ? Math.random() * 20 + 10 : Math.random() * 10 + 2;
    p += step;

    if (p >= 100) {
      if (!loaded) {
        p = 99; // hang at 99% until loaded or timeout
        return;
      }
      finish();
    } else {
      fill.style.width = p + '%';
      pct.textContent = Math.floor(p) + '%';
    }
  }, 55);
})();

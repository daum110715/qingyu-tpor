(function(){
  const btn   = document.getElementById('theme-btn');
  const flash = document.getElementById('flash');
  const html  = document.documentElement;

  const getStorage = (key) => {
    try { return localStorage.getItem(key); } catch(e) { return null; }
  };
  const setStorage = (key, val) => {
    try { localStorage.setItem(key, val); } catch(e) {}
  };

  if (getStorage('theme') !== 'dark') html.classList.add('light');

  let switching = false;
  btn && btn.addEventListener('click', () => {
    if (switching) return;
    switching = true;
    flash.classList.add('on');
    setTimeout(() => {
      html.classList.toggle('light');
      setStorage('theme', html.classList.contains('light') ? 'light' : 'dark');
    }, 75);
    setTimeout(() => {
      flash.classList.remove('on');
      switching = false;
    }, 280);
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

  apply(getStorage('font-size') || 'small');
  btns.forEach(b => b.addEventListener('click', () => apply(b.dataset.size)));
})();

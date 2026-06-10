(function () {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9997;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // site palette + soft extras
  const COLORS = [
    '#e03030', '#c01818',           // red
    '#e8a020', '#b07010',           // amber
    '#eae5d8', '#ffffff',           // cream / white
    '#ff8080', '#ffd080',           // light red / light amber
  ];

  const N = 180;
  const pieces = Array.from({ length: N }, (_, i) => ({
    x:     Math.random() * innerWidth,
    y:     -Math.random() * innerHeight * 0.6 - 10,
    w:     Math.random() * 11 + 5,
    h:     Math.random() * 5  + 3,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    vx:    (Math.random() - 0.5) * 3.5,
    vy:    Math.random() * 3.5 + 2,
    angle: Math.random() * Math.PI * 2,
    spin:  (Math.random() - 0.5) * 0.18,
    wob:   Math.random() * Math.PI * 2,
    wobS:  Math.random() * 0.06 + 0.02,
    shape: i % 4 === 0 ? 'circle' : 'rect',   // 1-in-4 is a dot
  }));

  const DURATION = 6000;
  let t0 = null;

  function frame(ts) {
    if (!t0) t0 = ts;
    const elapsed = ts - t0;
    const progress = Math.min(elapsed / DURATION, 1);
    // fade out in last 25 %
    const alpha = progress > 0.75 ? 1 - (progress - 0.75) / 0.25 : 1;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(p => {
      p.wob   += p.wobS;
      p.x     += p.vx + Math.sin(p.wob) * 1.8;
      p.y     += p.vy;
      p.angle += p.spin;
      if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle   = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.h / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    });

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      canvas.remove();
    }
  }

  requestAnimationFrame(frame);
})();

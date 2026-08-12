/* ============================================================
   BACKGROUND.JS
   Animated star field + aurora blobs on a full-screen canvas.
   Stars repel from cursor. Blobs respond to mouse position.

   TO CUSTOMISE:
   - Change star count with STAR_COUNT
   - Change blob colours in the blobs array (r,g,b)
   - Disable constellation lines by setting LINE_DIST = 0
   ============================================================ */

(function bgCanvas() {
  const STAR_COUNT = 160;
  const LINE_DIST  = 90;   /* px — set to 0 to hide constellation lines */

  const cvs = document.getElementById('bg-canvas');
  const ctx = cvs.getContext('2d');
  let W, H, stars = [];

  function resize() {
    W = cvs.width  = window.innerWidth;
    H = cvs.height = window.innerHeight;
    init();
  }

  function init() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.4 + .15,
        vx: (Math.random() - .5) * .1, vy: (Math.random() - .5) * .1,
        phase: Math.random() * Math.PI * 2,
        acc: Math.random() * .025 + .012,
        col: Math.random() < .7 ? [212, 255, 30] : [167, 139, 250]
      });
    }
  }

  resize();
  window.addEventListener('resize', resize);

  /* Aurora blobs — add/remove objects to change blobs */
  const blobs = [
    { x: .7, y: .1, r: .5,  c: [124, 58, 237], s: 1 },
    { x: .1, y: .8, r: .45, c: [212, 255, 30],  s: 1.2 },
    { x: .5, y: .5, r: .35, c: [6, 182, 212],   s: .9 },
  ];

  let t = 0, mmx = .5, mmy = .5;
  document.addEventListener('mousemove', e => {
    mmx = e.clientX / window.innerWidth;
    mmy = e.clientY / window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, W, H);
    t += .004;

    /* Aurora */
    blobs.forEach((b, i) => {
      const bx = (b.x + Math.sin(t * b.s + i) * .12 + (mmx - .5) * .06) * W;
      const by = (b.y + Math.cos(t * b.s * 1.3 + i) * .1  + (mmy - .5) * .05) * H;
      const br = b.r * Math.min(W, H);
      const g  = ctx.createRadialGradient(bx, by, 0, bx, by, br);
      const [r, gr, bl] = b.c;
      g.addColorStop(0, `rgba(${r},${gr},${bl},.15)`);
      g.addColorStop(1, `rgba(${r},${gr},${bl},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
    });

    /* Stars */
    stars.forEach(s => {
      s.phase += s.acc;
      s.x += s.vx; s.y += s.vy;
      if (s.x < 0) s.x = W; if (s.x > W) s.x = 0;
      if (s.y < 0) s.y = H; if (s.y > H) s.y = 0;
      const op = .15 + .25 * Math.sin(s.phase);
      const [r, g, b] = s.col;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${op})`; ctx.fill();
    });

    /* Constellation lines */
    if (LINE_DIST > 0) {
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const d = Math.hypot(stars[i].x - stars[j].x, stars[i].y - stars[j].y);
          if (d < LINE_DIST) {
            ctx.beginPath();
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(stars[j].x, stars[j].y);
            ctx.strokeStyle = `rgba(124,58,237,${.1 * (1 - d / LINE_DIST)})`;
            ctx.lineWidth = .4; ctx.stroke();
          }
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();

  /* Star repel from cursor */
  document.addEventListener('mousemove', e => {
    stars.forEach(s => {
      const d = Math.hypot(s.x - e.clientX, s.y - e.clientY);
      if (d < 100) {
        const f = (100 - d) / 100 * .4;
        s.vx += (s.x - e.clientX) / d * f;
        s.vy += (s.y - e.clientY) / d * f;
        const sp = Math.hypot(s.vx, s.vy);
        if (sp > .7) { s.vx = s.vx / sp * .7; s.vy = s.vy / sp * .7; }
      }
    });
  });
})();

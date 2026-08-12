/* ============================================================
   PRELOADER.JS
   "Pavan Kalyan / portfolio" intro screen.
   Venetian-blind exit (panels slide up staggered).

   TO CUSTOMISE:
   - Change PANEL_COUNT for more/fewer strips
   - Change STAGGER_MS to speed up / slow down the stagger
   - Change the name in HTML: sections/preloader.html
   ============================================================ */

(function preloader() {
  const PANEL_COUNT = 7;                              // vertical strips
  const STAGGER_MS  = 55;                             // ms between strips
  const SLIDE_EASE  = 'cubic-bezier(0.76,0,0.24,1)'; // sharp decel
  const SPRING      = 'cubic-bezier(.16,1,.3,1)';     // elastic out

  const fill    = document.getElementById('pre-fill');
  const numEl   = document.getElementById('pre-num');
  const person  = document.getElementById('pre-person');
  const bigInner= document.getElementById('pre-big-inner');
  const bigHi   = document.getElementById('pre-big-hi');
  const bottom  = document.getElementById('pre-bottom');
  const pre     = document.getElementById('preloader');
  const cont    = document.getElementById('panels-container');

  /* Build venetian panels dynamically */
  const panels = [];
  for (let i = 0; i < PANEL_COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'panel';
    p.style.background = '#0a0a0a'; /* match preloader bg */
    cont.appendChild(p);
    panels.push(p);
  }

  /* Step 1 — Name slides in (80ms) */
  setTimeout(() => {
    person.style.transition = `opacity .65s ${SPRING}, transform .65s ${SPRING}`;
    person.style.opacity    = '1';
    person.style.transform  = 'translateY(0)';
  }, 80);

  /* Step 2 — "portfolio" text clips up (220ms) */
  setTimeout(() => {
    bigInner.style.transition = `transform .9s ${SPRING}`;
    bigInner.style.transform  = 'translateY(0)';
  }, 220);

  /* Step 3 — Accent highlight sweeps left→right (520ms) */
  setTimeout(() => {
    bigHi.classList.add('reveal');
  }, 520);

  /* Step 4 — Bottom bar fades in (620ms) */
  setTimeout(() => {
    bottom.style.transition = 'opacity .5s ease';
    bottom.style.opacity    = '1';
  }, 620);

  /* Step 5 — Counter 0 → 100 */
  let p = 0;
  const iv = setInterval(() => {
    p += Math.random() * 10 + 2.5;
    if (p >= 100) { p = 100; clearInterval(iv); triggerExit(); }
    fill.style.width  = p + '%';
    numEl.textContent = Math.floor(p) + '%';
  }, 55);

  /* Venetian exit */
  function triggerExit() {
    setTimeout(() => {
      /* Fade out content */
      [person, bigInner, bigHi, bottom].forEach(el => {
        el.style.transition = 'opacity .18s ease';
        el.style.opacity    = '0';
      });

      /* Slide each strip upward with stagger */
      panels.forEach((panel, i) => {
        panel.style.transition =
          `transform 0.72s ${SLIDE_EASE} ${i * STAGGER_MS}ms`;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          panel.style.transform = 'translateY(-100%)';
        }));
      });

      /* Clean up after last panel finishes */
      const total = STAGGER_MS * (PANEL_COUNT - 1) + 720 + 140;
      setTimeout(() => {
        pre.style.display  = 'none';
        cont.style.display = 'none';
        document.body.classList.remove('loading');
      }, total);
    }, 300);
  }
})();

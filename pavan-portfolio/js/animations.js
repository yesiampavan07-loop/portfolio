/* ============================================================
   ANIMATIONS.JS
   - Hero name character-by-character build
   - Scroll reveal (IntersectionObserver)
   - Section title word-reveal
   - Physical 3D card tilt
   - Magnetic buttons
   - Skill pill ripple click effect
   - Typewriter email on scroll-in
   - Eyebrow text scramble
   - Smooth wheel scroll (lerp)
   ============================================================ */

/* ── 1. Hero name — char by char ── */
(function buildHeroName() {
  const words = [
    { text: 'Pavan',   cls: '' },
    { text: 'Kalyan',  cls: 'outline-word' },
    { text: 'Sabbani', cls: 'accent-word' },
  ];
  const el   = document.getElementById('heroName');
  const ease = 'cubic-bezier(.16,1,.3,1)';
  let delay  = 320;

  words.forEach((w, wi) => {
    const wrap = document.createElement('span');
    wrap.className = 'char-wrap' + (w.cls ? ' ' + w.cls : '');
    [...w.text].forEach(ch => {
      const c = document.createElement('span');
      c.className = 'char'; c.textContent = ch;
      c.style.transition      = `transform .75s ${ease}, opacity .5s`;
      c.style.transitionDelay = delay + 'ms';
      wrap.appendChild(c);
      delay += 38;
    });
    el.appendChild(wrap);
    if (wi < words.length - 1) {
      const sp = document.createElement('span');
      sp.className = 'space'; el.appendChild(sp);
    }
    if (wi === 0) delay += 40;
  });

  setTimeout(() => {
    document.querySelectorAll('#heroName .char').forEach(c => {
      c.style.transform = 'translateY(0) skewY(0deg)';
      c.style.opacity   = '1';
    });
  }, 1200);
})();

/* ── 2. Scroll reveal ── */
const ioReveal = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const delay = parseFloat(e.target.style.transitionDelay || '0') * 1000;
      setTimeout(() => e.target.classList.add('in'), delay);
      ioReveal.unobserve(e.target);
    }
  });
}, { threshold: .08, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.rv,.rv-x,.rv-s,.exp-item,.proj-item,.cert-card')
  .forEach(el => ioReveal.observe(el));

/* ── 3. Section title word-reveal ── */
const ioTitle = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); ioTitle.unobserve(e.target); }
  });
}, { threshold: .15 });
document.querySelectorAll('.stitle').forEach(el => ioTitle.observe(el));

/* ── 4. Physical 3D card tilt ── */
document.querySelectorAll('.tcard').forEach(card => {
  const shine = card.querySelector('.tshine');
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const xp = (e.clientX - r.left) / r.width;
    const yp = (e.clientY - r.top)  / r.height;
    card.style.transform = `perspective(1000px) rotateX(${(yp-.5)*-10}deg) rotateY(${(xp-.5)*10}deg) translateZ(6px)`;
    card.style.transition = 'transform .08s ease';
    if (shine) {
      shine.style.background = `radial-gradient(circle at ${xp*100}% ${yp*100}%, rgba(212,255,30,.09), transparent 55%)`;
      shine.style.opacity = '1';
    }
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform  = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    card.style.transition = 'transform .7s cubic-bezier(.16,1,.3,1)';
    if (shine) shine.style.opacity = '0';
  });
});

/* ── 5. Magnetic buttons ── */
document.querySelectorAll('.btn-main,.btn-ghost,.n-hire,.cf-btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    btn.style.transform  = `translate(${(e.clientX-r.left-r.width/2)*.42}px,${(e.clientY-r.top-r.height/2)*.42}px)`;
    btn.style.transition = 'transform .1s ease';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform  = '';
    btn.style.transition = 'transform .7s cubic-bezier(.16,1,.3,1),box-shadow .4s';
  });
});

/* ── 6. Skill pill ripple ── */
const rippleCSS = document.createElement('style');
rippleCSS.textContent = '@keyframes ripple{to{transform:scale(3.5);opacity:0}}';
document.head.appendChild(rippleCSS);

document.querySelectorAll('.sk-pill').forEach(pill => {
  pill.addEventListener('click', e => {
    const r   = pill.getBoundingClientRect();
    const rip = document.createElement('span');
    rip.style.cssText = `position:absolute;border-radius:50%;pointer-events:none;
      background:rgba(212,255,30,.25);width:50px;height:50px;
      transform:scale(0);animation:ripple .55s ease-out forwards;
      left:${e.clientX-r.left-25}px;top:${e.clientY-r.top-25}px;`;
    pill.style.position = 'relative'; pill.style.overflow = 'hidden';
    pill.appendChild(rip);
    setTimeout(() => rip.remove(), 560);
  });
});

/* ── 7. Typewriter email ── */
const bigEmail = document.getElementById('bigEmail');
if (bigEmail) {
  const full = bigEmail.textContent;
  bigEmail.textContent = '';
  const ioEmail = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        let i = 0;
        const iv = setInterval(() => {
          bigEmail.textContent = full.slice(0, ++i);
          if (i >= full.length) clearInterval(iv);
        }, 30);
        ioEmail.unobserve(bigEmail);
      }
    });
  }, { threshold: .6 });
  ioEmail.observe(bigEmail);
}

/* ── 8. Eyebrow text scramble ── */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
function scramble(el, final, dur = 600) {
  let frame = 0; const total = Math.ceil(dur / 16);
  const iv = setInterval(() => {
    frame++;
    el.textContent = final.split('').map((ch, i) => {
      if (ch === ' ') return ' ';
      if (frame / total > i / final.length) return ch;
      return CHARS[Math.floor(Math.random() * CHARS.length)];
    }).join('');
    if (frame >= total) { el.textContent = final; clearInterval(iv); }
  }, 16);
}
const ioEyebrow = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { scramble(e.target, e.target.textContent, 700); ioEyebrow.unobserve(e.target); }
  });
}, { threshold: .5 });
document.querySelectorAll('.eyebrow').forEach(el => ioEyebrow.observe(el));

/* ── 9. Smooth scroll (lerp) ── */
let scrollCurrent = window.scrollY, scrollTarget = window.scrollY, scrollRunning = false;
function smoothStep() {
  const diff = scrollTarget - scrollCurrent;
  if (Math.abs(diff) < .6) { window.scrollTo(0, scrollCurrent = scrollTarget); scrollRunning = false; return; }
  window.scrollTo(0, scrollCurrent += diff * .1);
  requestAnimationFrame(smoothStep);
}
document.addEventListener('wheel', e => {
  e.preventDefault();
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollTarget = Math.max(0, Math.min(max, scrollTarget + e.deltaY * 1.1));
  if (!scrollRunning) { scrollRunning = true; smoothStep(); }
}, { passive: false });

/* ── 10. Footer spotlight ── */
const footer = document.querySelector('footer');
if (footer) {
  footer.addEventListener('mousemove', e => {
    const r = footer.getBoundingClientRect();
    footer.style.backgroundImage = `radial-gradient(circle at ${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%, rgba(212,255,30,.04) 0%, transparent 60%)`;
  });
  footer.addEventListener('mouseleave', () => { footer.style.backgroundImage = ''; });
}

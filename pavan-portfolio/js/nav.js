/* ============================================================
   NAV.JS
   - Scroll progress bar
   - Navbar solid on scroll
   - Active nav link tracking
   - Mobile hamburger menu
   - Page wipe transition on anchor clicks
   ============================================================ */

const nav       = document.getElementById('nav');
const progFill  = document.getElementById('scroll-prog-fill');
const navLinks  = document.querySelectorAll('.n-pills a');
const sections  = document.querySelectorAll('section[id]');
const wipe      = document.getElementById('wipe');

/* ── Scroll events ── */
window.addEventListener('scroll', () => {
  const sy      = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  progFill.style.width = (sy / maxScroll * 100) + '%';
  nav.classList.toggle('scrolled', sy > 60);

  let active = '';
  sections.forEach(s => { if (sy >= s.offsetTop - 220) active = s.id; });
  navLinks.forEach(a => { a.classList.toggle('active', a.getAttribute('href') === '#' + active); });
}, { passive: true });

/* ── Page wipe on anchor clicks ── */
function runWipe(cb) {
  wipe.style.transition  = 'transform .55s cubic-bezier(.76,0,.24,1)';
  wipe.style.transformOrigin = 'bottom';
  wipe.style.transform   = 'scaleY(1)';
  setTimeout(() => {
    cb();
    wipe.style.transformOrigin = 'top';
    setTimeout(() => { wipe.style.transform = 'scaleY(0)'; }, 20);
  }, 560);
}
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    runWipe(() => target.scrollIntoView({ behavior: 'instant' }));
  });
});

/* ── Mobile hamburger ── */
const burger = document.getElementById('burger');
const mmenu  = document.getElementById('mmenu');
let open = false;

function toggleMenu() {
  open = !open;
  burger.classList.toggle('open', open);
  mmenu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
burger.addEventListener('click', toggleMenu);
mmenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => { if (open) toggleMenu(); });
});

/* ============================================================
   CURSOR.JS
   Two-layer custom cursor with 5 states.

   States (CSS classes on <body>):
     cur-hover  → hovering a button/card    → dot becomes rounded square
     cur-text   → hovering a text input     → dot becomes text caret
     cur-link   → hovering a project arrow  → dot expands + "VIEW" label
   ============================================================ */

const CUR  = document.getElementById('cursor');
const CFOL = document.getElementById('cursor-follower');
const CLAB = document.getElementById('cur-label');

let mx = window.innerWidth / 2,  my = window.innerHeight / 2;
let fx = mx,                      fy = my;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function animCursor() {
  CUR.style.transform  = `translate(${mx}px,${my}px)`;
  fx += (mx - fx) * .1;
  fy += (my - fy) * .1;
  CFOL.style.transform = `translate(${fx}px,${fy}px)`;
  CLAB.style.transform = `translate(${mx}px,${my}px)`;
  requestAnimationFrame(animCursor);
})();

/* Hover state */
const hoverSel = 'a,button,.sk-pill,.proj-item,.cert-card,.chip,.c-item,.exp-tag,.pa,.exp-item';
document.querySelectorAll(hoverSel).forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cur-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cur-hover', 'cur-link'));
});

/* Text state */
document.querySelectorAll('input,textarea').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cur-text'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cur-text'));
});

/* Link / VIEW state */
document.querySelectorAll('.proj-arr,.proj-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    document.body.classList.add('cur-link');
    CLAB.textContent = 'VIEW';
  });
  el.addEventListener('mouseleave', () => document.body.classList.remove('cur-link'));
});

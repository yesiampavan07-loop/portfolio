# Pavan Kalyan — Portfolio

A dark, animated developer portfolio. No build tools, no dependencies —
just open `index.html` in a browser and it works.

## How to run

**Option A — just open it**
Double-click `index.html`. Done.

**Option B — local server (recommended for development)**
```bash
# Python
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy (free)

Drag the whole folder onto **[netlify.com/drop](https://app.netlify.com/drop)**
— it goes live instantly. Or push to GitHub and connect Vercel / GitHub Pages.

---

## Folder structure

```
pavan-portfolio/
├── index.html            ← the page (edit content here)
│
├── css/
│   ├── variables.css     ← COLOURS & fonts — start here to reskin
│   ├── base.css          ← body reset, film-grain overlay
│   ├── preloader.css     ← intro "portfolio" loading screen
│   ├── cursor.css        ← custom cursor styles
│   ├── nav.css           ← navbar + mobile menu + page wipe
│   ├── background.css    ← star canvas + grid
│   ├── aurora.css        ← WebGL aurora backdrop (hero)
│   ├── animations.css    ← reveal classes, tilt, keyframes
│   └── sections.css      ← all section layouts (hero…footer)
│
├── js/
│   ├── preloader.js      ← intro screen + venetian-blind exit
│   ├── cursor.js         ← custom cursor logic
│   ├── background.js     ← star field + aurora blobs
│   ├── aurora.js         ← WebGL aurora shader (hero backdrop)
│   ├── nav.js            ← scroll spy, mobile menu, page wipe
│   └── animations.js     ← hero name, scroll reveal, tilt, magnetic btns
│
├── sections/             ← reference copies of each HTML section
│   ├── hero.html             (edit the real ones inside index.html)
│   ├── about.html
│   ├── experience.html
│   ├── projects.html
│   ├── certifications.html
│   ├── contact.html
│   └── footer.html
│
└── assets/               ← put images / resume PDF here
```

> **Note:** `index.html` contains the live HTML. The files in `sections/`
> are labelled copies so you can find and read each block quickly. When
> you edit, edit the block inside `index.html`.

---

## Common edits

### Change the accent colour
`css/variables.css` → change `--accent: #d4ff1e;` to any colour.
Everything (buttons, cursor, highlights) updates automatically.

### Change the loading-screen name
`index.html` → find `<div class="pre-person"...>` → edit the two spans.

### Change the big hero name
`js/animations.js` → top of file, edit the `words` array:
```js
const words = [
  { text: 'Pavan',   cls: '' },
  { text: 'Kalyan',  cls: 'outline-word' },
  { text: 'Sabbani', cls: 'accent-word' },
];
```

### Add / edit a project
`index.html` → find `<!-- PROJECTS -->` → copy one `.proj-item` block
and change the text, tech tags, and links.

### Add / edit a certification
`index.html` → find `<!-- CERTIFICATIONS -->` → copy one `.cert-card`.

### Change how many venetian panels the intro uses
`js/preloader.js` → change `PANEL_COUNT` (try 5–10).

### Turn off the film grain
`css/base.css` → delete the `body::before { … }` rule.

### Turn off constellation lines in the background
`js/background.js` → set `LINE_DIST = 0`.

### Change the aurora colours (hero backdrop)
`js/aurora.js` → top of file, edit the `COLORS` array:
```js
const COLORS = ['#7cff67', '#B497CF', '#5227FF']; // green → lilac → violet
```
Also tweak `SPEED`, `BLEND`, and `AMPLITUDE` there.
To remove the aurora entirely: delete the `<div id="aurora-container">`
line and the two aurora `<link>` / `<script>` tags from `index.html`.

---

## Update your links

Search-and-replace these across `index.html` if they change:
- GitHub: `https://github.com/yesiampavan07-loop`
- LinkedIn: `https://linkedin.com`  ← replace with your real profile URL
- Email: `pavankalyansabbani@gmail.com`
- CareerOS AI: `https://careeros-ai-amcb.onrender.com`

---

Built for Pavan Kalyan Sabbani · Full Stack & AI Engineer

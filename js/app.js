/* ==========================================================================
   OUR STORY ❤️  —  app.js   (orchestrator, loaded last)
   Applies the theme, runs the chapter flow, handles the ending.
   ========================================================================== */
(function () {

  /* ---------- theme: push THEME from data.js into CSS variables ---------- */
  function applyTheme() {
    const r = document.documentElement.style;
    const c = THEME.colors, f = THEME.fonts;
    r.setProperty('--bg', c.background);
    r.setProperty('--paper', c.paper);
    r.setProperty('--paper-dark', c.paperDark);
    r.setProperty('--rose', c.rose);
    r.setProperty('--rose-dark', c.roseDark);
    r.setProperty('--gold', c.gold);
    r.setProperty('--text', c.text);
    r.setProperty('--subtitle', c.subtitle);
    r.setProperty('--border', c.border);
    r.setProperty('--success', c.success);
    r.setProperty('--shadow', c.shadow);
    r.setProperty('--font-heading', f.heading);
    r.setProperty('--font-body', f.body);
    r.setProperty('--font-letter', f.letter);
  }

  /* ---------- days-together badge ---------- */
  function updateBadge() {
    const badge = document.getElementById('badge');
    const start = new Date(APP.startDate + 'T00:00:00');
    const days = Math.max(0, Math.floor((Date.now() - start) / 86400000));
    badge.textContent = days + ' days together 💗';
  }

  /* ---------- confetti ---------- */
  function confetti(count = 40) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = [THEME.colors.rose, THEME.colors.roseDark, THEME.colors.gold, '#fff0f5', '#ffe1ec'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      p.style.animation = `confettiFall ${2 + Math.random() * 1.6}s linear forwards`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 4200);
    }
  }

  /* ---------- private phone ping (ntfy.sh, no accounts) ---------- */
  async function sendNotify(statusEl) {
    if (!NOTIFY || !NOTIFY.enabled) return;
    try {
      await fetch(`https://ntfy.sh/${NOTIFY.topic}`, { method: 'POST', body: NOTIFY.message });
      if (statusEl) statusEl.textContent = 'Now go put your phone down and look at her 💗';
    } catch (e) {
      if (statusEl) statusEl.textContent = 'She\u2019ll tell you herself 💗';
    }
  }

  /* ---------- letter split (source stays in data.js) ---------- */
  const twoIdx = LETTER.findIndex(l => l.trim().toLowerCase().startsWith('two months'));
  const psIdx  = LETTER.findIndex(l => l.trim().toLowerCase().startsWith('p.s'));
  let letterLines = twoIdx >= 0 ? LETTER.slice(0, twoIdx) : LETTER.slice();
  while (letterLines.length && letterLines[letterLines.length - 1] === '') letterLines.pop();
  const finalLines = (twoIdx >= 0 ? LETTER.slice(twoIdx, psIdx >= 0 ? psIdx : LETTER.length)
                                  : ['Two months down.', 'Every day after this…', "I'll keep choosing you."])
                     .filter(l => l.trim() !== '');
  const psLine = psIdx >= 0 ? LETTER[psIdx] : 'P.S. I love you ❤️';

  /* ---------- navigation ---------- */
  const ORDER = [
    'screen-cover', 'screen-beginning', 'screen-silly', 'screen-quiz',
    'screen-memories', 'screen-kisses', 'screen-letter', 'screen-next'
  ];

  function buildProgress() {
    const bar = document.getElementById('progress');
    bar.innerHTML = '';
    ORDER.forEach(() => {
      const pip = document.createElement('span');
      pip.className = 'pip';
      bar.appendChild(pip);
    });
  }

  function setProgress(index) {
    const pips = document.querySelectorAll('#progress .pip');
    pips.forEach((pip, i) => {
      pip.classList.toggle('done', i < index);
      pip.classList.toggle('current', i === index);
    });
  }

  function goTo(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById(id);
    el.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setProgress(ORDER.indexOf(id));
    enter(id, el);
  }

  /* ---------- per-screen entrance hooks ---------- */
  function enter(id, el) {
    switch (id) {
      case 'screen-silly':
        SitupGame.init(el, () => HeartCatch.init(el, () => goTo('screen-quiz')));
        break;
      case 'screen-quiz':
        Quiz.init(el, () => goTo('screen-memories'));
        break;
      case 'screen-memories':
        MemoryMachine.init(el, () => goTo('screen-kisses'));
        break;
      case 'screen-kisses':
        KissCounter.init(el, () => goTo('screen-letter'));
        break;
      case 'screen-letter':
        Letter.init(el, letterLines, () => goTo('screen-next'));
        break;
      case 'screen-next':
        buildNext(el);
        break;
    }
  }

  /* ---------- static screens: cover + beginning ---------- */
  function buildCover() {
    const el = document.getElementById('screen-cover');
    el.innerHTML = `
      <div class="eyebrow">A little book for you</div>
      <h1>${APP.title}</h1>
      <div class="cover-meta">
        ${APP.subtitle}
        <span class="months">${APP.months}</span>
      </div>
      <div class="cover-by">by <b>${APP.author}</b></div>
      <button class="seal" id="openBtn">
        <span class="disc">📖</span>
        Open our story ❤️
      </button>
    `;
    el.querySelector('#openBtn').addEventListener('click', () => goTo('screen-beginning'));
  }

  function buildBeginning() {
    const el = document.getElementById('screen-beginning');
    el.innerHTML = `
      <div class="eyebrow"><span class="num">Chapter One</span> · The Beginning</div>
      <h1>Happy Two Months, <em>my love</em> ❤️</h1>
      <div class="card">
        <p class="quote">
          We've fought.<br>
          We've laughed.<br>
          We've annoyed each other.<br>
          Somehow… <strong>I've only fallen harder for you.</strong>
        </p>
      </div>
      <button class="btn" id="beginNext">Continue our story ❤️</button>
    `;
    el.querySelector('#beginNext').addEventListener('click', () => goTo('screen-silly'));
  }

  /* ---------- final "next page" screen ---------- */
  function buildNext(el) {
    el.innerHTML = `
      <div class="eyebrow"><span class="num">Final Chapter</span> · The Next Page</div>
      <div class="final-lines">
        ${finalLines.map((l, i) =>
          `<p class="${i === finalLines.length - 1 ? 'accent' : ''}">${l}</p>`).join('')}
      </div>
      <button class="btn" id="nextReveal">Ready for our next memory?</button>
      <div id="revealSlot"></div>
    `;

    const revealBtn = el.querySelector('#nextReveal');
    const slot = el.querySelector('#revealSlot');

    revealBtn.addEventListener('click', () => {
      revealBtn.style.display = 'none';
      slot.innerHTML = `
        <div class="reveal-card">
          <div class="pin">📍</div>
          <div class="place">${APP.nextDate.place}</div>
          <div class="place-sub">${APP.nextDate.title}</div>
          <a class="map-link" href="${APP.nextDate.map}" target="_blank" rel="noopener">Open the map →</a>
          <div class="notify-status" id="notifyStatus"></div>
        </div>
      `;
      confetti(70);
      sendNotify(el.querySelector('#notifyStatus'));

      // P.S. drifts in a few seconds later
      const ps = document.getElementById('ps');
      ps.textContent = psLine;
      setTimeout(() => ps.classList.add('show'), 2600);
    });
  }

  /* ---------- boot ---------- */
  applyTheme();
  Hearts.init(16);
  buildProgress();
  setProgress(0);
  updateBadge();
  setInterval(updateBadge, 60000);
  buildCover();
  buildBeginning();

  // expose helpers the chapter modules call
  window.App = { goTo, confetti };
})();

/* ==========================================================================
   OUR STORY ❤️  —  whackHeart.js   (Chapter Two, part 2)
   5 seconds. Tap as many hearts as you can.
   window.HeartCatch.init(screenEl, onDone)
   ========================================================================== */
(function () {
  const DURATION = 5000;   // ms
  const SPAWN = 480;       // ms between spawns
  const LIFETIME = 750;    // ms each heart stays

  function init(screenEl, onDone) {
    screenEl.innerHTML = `
      <div class="eyebrow"><span class="num">Chapter Two</span> · Heart Catch</div>
      <h1>Quick — catch some hearts 💗</h1>
      <p class="sub">Five seconds. Tap as many as you can.</p>
      <div class="timer-bar"><div class="timer-fill" id="hcTimer"></div></div>
      <div class="catch-area" id="hcArea"></div>
      <div class="score" id="hcScore"></div>
      <button class="btn" id="hcStart">Start</button>
      <button class="btn ghost small" id="hcNext" style="display:none;">Turn the page ❤️</button>
    `;

    const area = screenEl.querySelector('#hcArea');
    const timer = screenEl.querySelector('#hcTimer');
    const scoreEl = screenEl.querySelector('#hcScore');
    const startBtn = screenEl.querySelector('#hcStart');
    const nextBtn = screenEl.querySelector('#hcNext');
    let score = 0, spawnId, endId;

    function spawn() {
      const h = document.createElement('div');
      h.className = 'pop-heart';
      h.textContent = '💗';
      h.style.left = Math.random() * (area.clientWidth - 36) + 'px';
      h.style.top = Math.random() * (area.clientHeight - 36) + 'px';
      const grab = () => { score++; h.remove(); };
      h.addEventListener('click', grab);
      h.addEventListener('touchstart', e => { e.preventDefault(); grab(); }, { passive: false });
      area.appendChild(h);
      setTimeout(() => h.remove(), LIFETIME);
    }

    function end() {
      clearInterval(spawnId);
      area.innerHTML = '';
      scoreEl.textContent = `You caught ${score} hearts 💗`;
      const line = document.createElement('p');
      line.className = 'sub';
      line.style.marginTop = '6px';
      line.textContent = 'I think you\u2019ve already caught mine.';
      scoreEl.after(line);
      if (window.App) window.App.confetti(20);
      nextBtn.style.display = 'inline-block';
    }

    startBtn.addEventListener('click', () => {
      score = 0;
      scoreEl.textContent = '';
      startBtn.style.display = 'none';
      timer.style.transition = `width ${DURATION}ms linear`;
      requestAnimationFrame(() => { timer.style.width = '0%'; });
      spawnId = setInterval(spawn, SPAWN);
      endId = setTimeout(end, DURATION);
    });

    nextBtn.addEventListener('click', () => onDone && onDone());
  }

  window.HeartCatch = { init };
})();

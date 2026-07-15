/* ==========================================================================
   OUR STORY ❤️  —  kissCounter.js   (Chapter Five)
   Every tap adds a heart and unlocks a little thing I love about you.
   window.KissCounter.init(screenEl, onNext)
   ========================================================================== */
(function () {
  function init(screenEl, onNext) {
    screenEl.innerHTML = `
      <div class="eyebrow"><span class="num">Chapter Five</span> · Little Moments I Love</div>
      <h1>Keep tapping. Every one unlocks something.</h1>
      <button class="kiss-tap" id="kissTap" aria-label="Add a kiss">💋</button>
      <div class="kiss-count" id="kissCount">0</div>
      <div class="kiss-msg" id="kissMsg">Tap the heart 💗</div>
      <button class="btn ghost small" id="kissNext" style="display:none;">Turn the page ❤️</button>
    `;

    const tap = screenEl.querySelector('#kissTap');
    const countEl = screenEl.querySelector('#kissCount');
    const msgEl = screenEl.querySelector('#kissMsg');
    const nextBtn = screenEl.querySelector('#kissNext');
    let count = 0;

    function fly() {
      const f = document.createElement('span');
      f.className = 'flyheart';
      f.textContent = ['❤️', '💗', '💖', '💕'][count % 4];
      const rect = tap.getBoundingClientRect();
      f.style.left = rect.left + rect.width / 2 - 11 + 'px';
      f.style.top = rect.top + 'px';
      f.style.position = 'fixed';
      f.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
      f.style.animation = 'flyUp .9s ease-out forwards';
      document.body.appendChild(f);
      setTimeout(() => f.remove(), 900);
    }

    function hit() {
      count++;
      countEl.textContent = count;
      msgEl.textContent = KISSES[(count - 1) % KISSES.length];
      fly();
      if (count === 3) nextBtn.style.display = 'inline-block';
    }

    tap.addEventListener('click', hit);
    nextBtn.addEventListener('click', () => onNext && onNext());
  }

  window.KissCounter = { init };
})();

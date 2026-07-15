/* ==========================================================================
   OUR STORY ❤️  —  situpGame.js   (Chapter Two, part 1)
   The wrong numbers dodge the cursor. Only "2" lets itself be caught.
   window.SitupGame.init(screenEl, onWin)
   ========================================================================== */
(function () {
  const CORRECT = '2';
  const TAUNTS = ['nice try 😏', 'nope, guess again', 'not that one 👀', 'keep dreaming 😌'];
  const WRONG_MSG = {
    '20': 'Ha — you know me better than that 😏',
    '5':  'Lower... you always talk me down 👀'
  };

  function init(screenEl, onWin) {
    screenEl.innerHTML = `
      <div class="eyebrow"><span class="num">Chapter Two</span> · Our Silly Moments</div>
      <h1>How many situps do you <em>really</em> think I'll do?</h1>
      <div class="game-area" id="situpArea">
        <button class="option" data-val="20">20</button>
        <button class="option" data-val="5">5</button>
        <button class="option" data-val="2">2</button>
      </div>
      <div class="feedback" id="situpFeedback">Go on, try to catch the right one 😄</div>
    `;

    const area = screenEl.querySelector('#situpArea');
    const feedback = screenEl.querySelector('#situpFeedback');
    const options = Array.from(area.querySelectorAll('.option'));
    let done = false;

    const randomPos = () => {
      const w = area.clientWidth, h = area.clientHeight;
      return { x: Math.random() * (w - 96), y: Math.random() * (h - 86) };
    };

    // scatter to start
    options.forEach(btn => {
      const p = randomPos();
      btn.style.left = p.x + 'px';
      btn.style.top = p.y + 'px';
    });

    function taunt(btn) {
      const t = document.createElement('div');
      t.className = 'taunt';
      t.textContent = TAUNTS[Math.floor(Math.random() * TAUNTS.length)];
      t.style.left = btn.style.left;
      t.style.top = (parseFloat(btn.style.top) - 26) + 'px';
      area.appendChild(t);
      requestAnimationFrame(() => t.classList.add('show'));
      setTimeout(() => t.remove(), 900);
    }

    function flee(mx, my) {
      if (done) return;
      options.forEach(btn => {
        if (btn.dataset.val === CORRECT) return; // the honest answer never runs
        const bx = parseFloat(btn.style.left) + 48;
        const by = parseFloat(btn.style.top) + 43;
        if (Math.hypot(mx - bx, my - by) < 90) {
          btn.classList.add('dodge');
          const p = randomPos();
          btn.style.left = p.x + 'px';
          btn.style.top = p.y + 'px';
          if (Math.random() < 0.35) taunt(btn);
        }
      });
    }

    area.addEventListener('mousemove', e => {
      const r = area.getBoundingClientRect();
      flee(e.clientX - r.left, e.clientY - r.top);
    });
    area.addEventListener('touchmove', e => {
      const r = area.getBoundingClientRect();
      const t = e.touches[0];
      flee(t.clientX - r.left, t.clientY - r.top);
    }, { passive: true });

    options.forEach(btn => {
      // on touch, a wrong box jumps away instead of registering a tap
      btn.addEventListener('touchstart', e => {
        if (done || btn.dataset.val === CORRECT) return;
        e.preventDefault();
        btn.classList.add('dodge');
        const p = randomPos();
        btn.style.left = p.x + 'px';
        btn.style.top = p.y + 'px';
        taunt(btn);
      }, { passive: false });

      btn.addEventListener('click', () => {
        if (done) return;
        if (btn.dataset.val === CORRECT) {
          done = true;
          btn.classList.add('correct');
          feedback.textContent = 'You always catch me. ❤️';
          feedback.classList.add('good');
          if (window.App) window.App.confetti(28);
          setTimeout(() => onWin && onWin(), 1400);
        } else {
          btn.classList.remove('wrong');
          void btn.offsetWidth; // restart animation
          btn.classList.add('wrong');
          feedback.classList.remove('good');
          feedback.textContent = WRONG_MSG[btn.dataset.val] || 'Not quite 😏';
          setTimeout(() => btn.classList.remove('wrong'), 420);
        }
      });
    });
  }

  window.SitupGame = { init };
})();

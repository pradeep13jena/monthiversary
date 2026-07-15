/* ==========================================================================
   OUR STORY ❤️  —  letter.js   (Chapter Six)
   Everything slows down. Lines are typed out in a handwritten font.
   window.Letter.init(screenEl, lines, onNext)
   ========================================================================== */
(function () {
  const CHAR = 32;        // ms per character
  const AFTER_LINE = 460; // pause after a finished line
  const AFTER_GAP = 320;  // pause on a blank line

  const BIG = new Set([
    'Look how beautiful our little story already is.',
    'I am so in love with you.',
    "You're the heart of mine."
  ]);
  const WHISPER = new Set(['(eyes full of water)']);

  function init(screenEl, lines, onNext) {
    document.body.classList.add('reading');
    screenEl.innerHTML = `
      <div class="letter-wrap">
        <div class="letter-eyebrow">Chapter Six · What I Never Say Enough</div>
        <div id="letterBody"></div>
        <button class="btn ghost small" id="letterNext" style="display:none;">One more page ❤️</button>
        <div class="sub" id="letterHint" style="margin-top:22px;font-size:13px;opacity:.7;">tap anywhere to read faster</div>
      </div>
    `;

    const body = screenEl.querySelector('#letterBody');
    const nextBtn = screenEl.querySelector('#letterNext');
    const hint = screenEl.querySelector('#letterHint');
    let idx = 0;
    let skip = false;

    // tapping fast-forwards the rest
    const onTap = () => { skip = true; };
    screenEl.addEventListener('click', onTap);

    function finish() {
      screenEl.removeEventListener('click', onTap);
      hint.style.display = 'none';
      nextBtn.style.display = 'inline-block';
    }

    function classFor(text) {
      if (BIG.has(text)) return 'letter-line big';
      if (WHISPER.has(text)) return 'letter-line whisper';
      return 'letter-line';
    }

    function nextLine() {
      if (idx >= lines.length) { finish(); return; }
      const text = lines[idx++];

      if (text === '') {
        const gap = document.createElement('div');
        gap.className = 'letter-line gap in';
        body.appendChild(gap);
        setTimeout(nextLine, skip ? 0 : AFTER_GAP);
        return;
      }

      const line = document.createElement('div');
      line.className = classFor(text) + ' in';
      body.appendChild(line);

      if (skip) {                     // fast-forward: drop the whole line in
        line.textContent = text;
        setTimeout(nextLine, 0);
        return;
      }

      const caret = document.createElement('span');
      caret.className = 'caret';
      line.appendChild(caret);

      let c = 0;
      const type = () => {
        if (skip) {                   // user tapped mid-line
          line.textContent = text;
          setTimeout(nextLine, 0);
          return;
        }
        if (c < text.length) {
          caret.insertAdjacentText('beforebegin', text[c++]);
          setTimeout(type, CHAR);
        } else {
          caret.remove();
          setTimeout(nextLine, BIG.has(text) ? AFTER_LINE + 500 : AFTER_LINE);
        }
      };
      type();
    }

    nextBtn.addEventListener('click', () => {
      document.body.classList.remove('reading');
      onNext && onNext();
    });

    setTimeout(nextLine, 700);
  }

  window.Letter = { init };
})();

/* ==========================================================================
   OUR STORY ❤️  —  memoryMachine.js   (Chapter Four)
   Every tap reveals a random memory as a polaroid. Meant to be revisited.
   window.MemoryMachine.init(screenEl, onNext)
   ========================================================================== */
(function () {
  function init(screenEl, onNext) {
    screenEl.innerHTML = `
      <div class="eyebrow"><span class="num">Chapter Four</span> · Our Little Memories</div>
      <h1>The little things I never want to forget</h1>
      <div id="mmStage"></div>
      <div class="mm-row">
        <button class="btn" id="mmMore">✨ Another Memory</button>
        <button class="btn ghost small" id="mmNext" style="display:none;">Turn the page ❤️</button>
      </div>
    `;

    const stage = screenEl.querySelector('#mmStage');
    const moreBtn = screenEl.querySelector('#mmMore');
    const nextBtn = screenEl.querySelector('#mmNext');
    let last = -1;

    function pick() {
      if (MEMORIES.length < 2) return MEMORIES[0];
      let n;
      do { n = Math.floor(Math.random() * MEMORIES.length); } while (n === last);
      last = n;
      return MEMORIES[n];
    }

    function show() {
      const m = pick();
      const tilt = (Math.random() * 4 - 2).toFixed(2);
      stage.innerHTML = `
        <div class="polaroid" style="transform:rotate(${tilt}deg)">
          <div class="pic">${m.icon}</div>
          <div class="cap-title">${m.title}</div>
          <div class="cap-text">${m.text}</div>
        </div>
      `;
      if (nextBtn.style.display === 'none') {
        nextBtn.style.display = 'inline-block';
        moreBtn.textContent = '✨ Another Memory';
      }
    }

    moreBtn.addEventListener('click', show);
    nextBtn.addEventListener('click', () => onNext && onNext());

    show(); // first memory on arrival
  }

  window.MemoryMachine = { init };
})();

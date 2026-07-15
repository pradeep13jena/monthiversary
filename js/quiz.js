/* ==========================================================================
   OUR STORY ❤️  —  quiz.js   (Chapter Three)
   Reads QUIZ from data.js.
   - answer:null + special:true  → any option is accepted
   - shakeWrong:true             → wrong options shake and refuse to be picked
   window.Quiz.init(screenEl, onComplete)
   ========================================================================== */
(function () {
  function init(screenEl, onComplete) {
    let i = 0;

    function render() {
      const q = QUIZ[i];
      screenEl.innerHTML = `
        <div class="eyebrow"><span class="num">Chapter Three</span> · Do You Remember?</div>
        <div class="quiz-count">Question ${i + 1} of ${QUIZ.length}</div>
        <h1>${q.question}</h1>
        <div class="quiz-options" id="quizOpts"></div>
        <div class="quiz-reveal" id="quizReveal"></div>
      `;

      const wrap = screenEl.querySelector('#quizOpts');
      const reveal = screenEl.querySelector('#quizReveal');
      let locked = false;

      q.options.forEach((label, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-opt';
        btn.textContent = label;

        btn.addEventListener('click', () => {
          if (locked) return;

          const isRight = q.special || q.answer === null || idx === q.answer;

          if (!isRight) {
            // wrong pick — shake and (if shakeWrong) simply refuse
            btn.classList.remove('nope');
            void btn.offsetWidth;
            btn.classList.add('nope');
            if (!q.shakeWrong) {
              reveal.textContent = 'Mmm… try again 😏';
            }
            setTimeout(() => btn.classList.remove('nope'), 420);
            return;
          }

          // correct
          locked = true;
          btn.classList.add('correct');
          reveal.textContent = q.success;
          if (window.App) window.App.confetti(18);

          setTimeout(() => {
            i++;
            if (i < QUIZ.length) render();
            else onComplete && onComplete();
          }, 1900);
        });

        wrap.appendChild(btn);
      });
    }

    render();
  }

  window.Quiz = { init };
})();

/* ==========================================================================
   OUR STORY ❤️  —  hearts.js
   Ambient floating hearts. window.Hearts.init(count)
   ========================================================================== */
(function () {
  const CHARS = ['💗', '💕', '💖', '🤍'];

  function init(count = 16) {
    const container = document.getElementById('hearts');
    if (!container) return;
    container.innerHTML = '';

    for (let i = 0; i < count; i++) {
      const h = document.createElement('div');
      h.className = 'heart';
      h.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
      h.style.left = Math.random() * 100 + 'vw';
      h.style.fontSize = 16 + Math.random() * 18 + 'px';
      h.style.animation = `float ${9 + Math.random() * 9}s linear ${Math.random() * 11}s infinite`;
      container.appendChild(h);
    }
  }

  window.Hearts = { init };
})();

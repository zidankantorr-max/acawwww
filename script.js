// Floating hearts
  const hbg = document.getElementById('hbg');
  const em = ['💗','💕','🌸','💖','✨','💓','🌷','💞','🎀'];
  for (let i = 0; i < 28; i++) {
    const el = document.createElement('div');
    el.className = 'hf';
    el.textContent = em[Math.floor(Math.random() * em.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (0.7 + Math.random() * 1.3) + 'rem';
    el.style.animationDuration = (9 + Math.random() * 13) + 's';
    el.style.animationDelay = (Math.random() * 10) + 's';
    hbg.appendChild(el);
  }

  function launchHearts() {
    const burst = document.getElementById('burst');
    const emojis = ['💖','💗','🌸','✨','💕','💝','🌷','⭐','🎀','💞'];
    for (let i = 0; i < 40; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'burst-h';
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.left = (15 + Math.random() * 70) + 'vw';
        el.style.top = (20 + Math.random() * 50) + 'vh';
        el.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
        el.style.animationDelay = (Math.random() * 0.4) + 's';
        burst.appendChild(el);
        setTimeout(() => el.remove(), 1600);
      }, i * 35);
    }
  }
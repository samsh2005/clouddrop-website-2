document.addEventListener('DOMContentLoaded', () => {
  const starContainer = document.getElementById('stars');
  if (!starContainer) return;

  // static stars
  for (let i = 0; i < 120; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.top = Math.random() * 100 + '%';
    s.style.left = Math.random() * 100 + '%';
    starContainer.appendChild(s);
  }

  // shooting stars
  function createShootingStar() {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.top = Math.random() * window.innerHeight + 'px';
    s.style.left = Math.random() * window.innerWidth + 'px';
    s.style.width = '2px';
    s.style.height = '2px';
    s.style.animation = 'shooting 1s linear forwards';
    s.style.background = '#7ee0f7';
    starContainer.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
  setInterval(createShootingStar, 3500);

  if (window.AOS) AOS.init({ duration: 800, once: true });
});

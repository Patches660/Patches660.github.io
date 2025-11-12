(function () {
  const root = document.documentElement;
  const qs = (s, r = document) => r.querySelector(s);
  const qsa = (s, r = document) => Array.from(r.querySelectorAll(s));

  function storedTheme() { return localStorage.getItem('theme'); }
  function prefersDark() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; }
  function setDark(on) { on ? root.classList.add('dark') : root.classList.remove('dark'); }
  function applyInitialTheme() {
    const t = storedTheme();
    if (t === 'dark' || t === 'light') setDark(t === 'dark'); else setDark(prefersDark());
  }
  function toggleTheme() {
    const willBeDark = !root.classList.contains('dark');
    setDark(willBeDark);
    localStorage.setItem('theme', willBeDark ? 'dark' : 'light');
  }

  function initThemeToggle() {
    const btn = qs('#themeToggle');
    if (!btn) return;
    btn.addEventListener('click', toggleTheme);
  }

  function initMenu() {
    const toggle = qs('#menuToggle');
    const menu = qs('#mobileMenu');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', () => menu.classList.toggle('hidden'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.classList.add('hidden'); });
  }

  function initReveal() {
    const els = qsa('.reveal');
    if (!('IntersectionObserver' in window) || els.length === 0) { els.forEach(el => el.classList.add('is-visible')); return; }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); } });
    }, { threshold: 0.15 });
    els.forEach(el => obs.observe(el));
  }

  function initTilt() {
    const maxDeg = 8;
    const els = qsa('.tilt');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    els.forEach(el => {
      const reset = () => { el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'; };
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const rx = ((y / r.height) - 0.5) * -2 * maxDeg;
        const ry = ((x / r.width) - 0.5) * 2 * maxDeg;
        el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      el.addEventListener('mouseleave', reset);
      el.addEventListener('touchend', reset, { passive: true });
    });
  }

  function confettiBurst(count = 120) {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const colors = ['#22d3ee', '#06b6d4', '#a78bfa', '#f472b6', '#f59e0b', '#34d399', '#fca5a5'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'confetti';
      const size = Math.random() * 6 + 6;
      el.style.width = size + 'px';
      el.style.height = (size * 1.4) + 'px';
      el.style.left = (Math.random() * 100) + 'vw';
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.animationDuration = (Math.random() * 1.8 + 1.8).toFixed(2) + 's';
      el.style.transform = `translateY(-20px) rotate(${(Math.random() * 360).toFixed(0)}deg)`;
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }
  }

  function showHackerOverlay() {
    const ov = document.createElement('div');
    ov.className = 'hacker-overlay';
    const t = document.createElement('div');
    t.className = 'hacker-text';
    t.textContent = 'ACCESS GRANTED _';
    ov.appendChild(t);
    document.body.appendChild(ov);
    const close = () => { ov.classList.add('fade-out'); setTimeout(() => ov.remove(), 800); window.removeEventListener('keydown', esc); };
    const esc = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', esc);
    setTimeout(close, 2200);
  }

  function initSurprise() {
    const btn = qs('#surpriseBtn');
    if (!btn) return;
    btn.addEventListener('click', () => { confettiBurst(140); showHackerOverlay(); });
  }

  function setYear() {
    const y = qs('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  applyInitialTheme();
  initThemeToggle();
  initMenu();
  initReveal();
  initTilt();
  initSurprise();
  setYear();
})();


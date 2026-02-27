/* ===================================================
   SubasTap — script.js
   =================================================== */

/* ── 1. PARTÍCULAS FLOTANTES ── */
(function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 24;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size = Math.random() * 6 + 2;      // 2–8 px
    const left = Math.random() * 100;         // %
    const delay = Math.random() * 14;           // s
    const dur = Math.random() * 8 + 9;        // 9–17 s
    const isGold = Math.random() > 0.35;

    Object.assign(p.style, {
      width: size + 'px',
      height: size + 'px',
      left: left + '%',
      bottom: '-10px',
      background: isGold ? '#F9BC30' : 'rgba(255,255,255,0.55)',
      animationDelay: delay + 's',
      animationDuration: dur + 's',
    });

    container.appendChild(p);
  }
})();


/* ── 2. BARRA DE PROGRESO — animada al cargar ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const fill = document.getElementById('progressFill');
    const label = document.getElementById('progressLabel');
    const target = 72; // porcentaje de avance

    if (!fill || !label) return;

    // Animar número también
    let current = 0;
    const step = target / 80;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      label.textContent = Math.round(current) + '%';
      fill.style.width = current + '%';
      if (current >= target) clearInterval(interval);
    }, 25);

  }, 600);
});


/* ── 3. FORMULARIO DE NOTIFICACIÓN ── */
function handleSubmit(e) {
  e.preventDefault();

  const btn = document.getElementById('notifyBtn');
  const btnText = document.getElementById('btnText');
  const form = document.getElementById('notifyForm');
  const success = document.getElementById('notifySuccess');
  const input = document.getElementById('emailInput');

  // Validación rápida
  if (!input.value.includes('@')) {
    input.focus();
    input.style.borderColor = '#f87171';
    setTimeout(() => { input.style.borderColor = ''; }, 2000);
    return;
  }

  // Estado de carga
  btn.disabled = true;
  btnText.textContent = 'Enviando…';
  btn.style.opacity = '0.75';

  // Simular petición
  setTimeout(() => {
    form.style.display = 'none';
    success.style.display = 'block';
    spawnConfetti();
  }, 1100);
}

function spawnConfetti() {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 10 + 4;
    Object.assign(p.style, {
      width: size + 'px',
      height: size + 'px',
      left: Math.random() * 100 + '%',
      bottom: '15%',
      background: Math.random() > 0.5 ? '#F9BC30' : '#FFFFFF',
      borderRadius: Math.random() > 0.5 ? '50%' : '2px',
      animationDuration: (Math.random() * 3 + 2.5) + 's',
      animationDelay: (Math.random() * 0.8) + 's',
    });
    container.appendChild(p);
    setTimeout(() => p.remove(), 5500);
  }
}


/* ── 4. INTERSECTION OBSERVER — Animaciones de entrada ── */
(function initReveal() {
  // Agregar clase .reveal a elementos que queremos animar
  const targets = [
    '.hero-badge',
    '.hero-desc',
    '.progress-wrap',
    '.notify-box',
    '.section-tag',
    '.section-title',
    '.section-desc',
    '.feat-card',
    '.cs-title',
    '.cs-desc',
    '.cs-social',
  ];

  targets.forEach((sel, groupIdx) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      // Stagger para grids
      const delay = (i * 0.1);
      el.style.transitionDelay = delay + 's';
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();


/* ── 5. TOPBAR — Ocultar al hacer scroll hacia abajo ── */
(function initTopbarBehavior() {
  const topbar = document.querySelector('.topbar');
  if (!topbar) return;

  let lastY = window.scrollY;
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        if (currentY > lastY && currentY > 80) {
          topbar.style.transform = 'translateY(-100%)';
        } else {
          topbar.style.transform = 'translateY(0)';
        }
        lastY = currentY;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  topbar.style.transition = 'transform 0.35s cubic-bezier(0.4,0,0.2,1)';
})();

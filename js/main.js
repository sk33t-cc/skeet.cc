// ===================== REVEAL =====================
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) e.target.classList.add('visible');
  }
}, { threshold: 0.12 });
reveals.forEach(el => io.observe(el));

// ===================== CURSOR GLOW (маленький) =====================
const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
document.body.appendChild(cursorGlow);

let mouseX = innerWidth / 2;
let mouseY = innerHeight / 2;
let rafPending = false;

function updateCursorGlow() {
  cursorGlow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  rafPending = false;
}

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(updateCursorGlow);
  }
}, { passive: true });

// ===================== PARALLAX GLOWS =====================
const glow1 = document.querySelector('.bg-glow-1');
const glow2 = document.querySelector('.bg-glow-2');
let glowRaf = false;
let gx = 0, gy = 0;

function updateGlows() {
  if (glow1) glow1.style.transform = `translate3d(${gx}px, ${gy}px, 0) scale(1.05)`;
  if (glow2) glow2.style.transform = `translate3d(${-gx}px, ${-gy}px, 0) scale(1.05)`;
  glowRaf = false;
}

window.addEventListener('mousemove', (e) => {
  gx = (e.clientX / innerWidth - 0.5) * 30;
  gy = (e.clientY / innerHeight - 0.5) * 30;
  if (!glowRaf) {
    glowRaf = true;
    requestAnimationFrame(updateGlows);
  }
}, { passive: true });

// ===================== SCROLL PROGRESS =====================
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

let scrollRaf = false;
function updateProgress() {
  const h = document.documentElement;
  const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
  progressBar.style.width = (scrolled * 100) + '%';
  scrollRaf = false;
}
window.addEventListener('scroll', () => {
  if (!scrollRaf) {
    scrollRaf = true;
    requestAnimationFrame(updateProgress);
  }
}, { passive: true });

// ===================== 3D TILT (карточки, модули, FAQ, кнопка) =====================
const tiltEls = document.querySelectorAll(
  '.feature-card, .step-card, .module-card, .faq-item, #downloadBtn'
);

const MAX_TILT = 18;
const LIFT = 10;

tiltEls.forEach(el => {
  let raf = null;

  el.addEventListener('mousemove', (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const rx = py * -MAX_TILT;
      const ry = px * MAX_TILT;
      el.style.transform =
        `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-${LIFT}px) scale(1.03)`;
      raf = null;
    });
  }, { passive: true });

  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
  });
});

// ===================== РАЗЛЁТ ПРИ НАВЕДЕНИИ (соседние карточки чуть отходят) =====================
const grids = document.querySelectorAll('.feature-grid, .step-grid, .module-grid, .faq-list');

grids.forEach(grid => {
  const items = [...grid.children];
  grid.addEventListener('mouseover', (e) => {
    const hovered = e.target.closest('.feature-card, .step-card, .module-card, .faq-item');
    if (!hovered) return;
    items.forEach(item => {
      if (item === hovered) return;
      const hr = hovered.getBoundingClientRect();
      const ir = item.getBoundingClientRect();
      const dx = (ir.left + ir.width / 2) - (hr.left + hr.width / 2);
      const dy = (ir.top + ir.height / 2) - (hr.top + hr.height / 2);
      const len = Math.hypot(dx, dy) || 1;
      const push = 10;
      item.style.transform = `translate(${(dx / len) * push}px, ${(dy / len) * push}px)`;
    });
  });

  grid.addEventListener('mouseleave', () => {
    items.forEach(item => {
      item.style.transform = '';
    });
  });
});

// ===================== FLOATING LOGO (без курсора) =====================
// Логотип и wordmark плавают сами по себе — CSS-анимации, JS не нужен.

// ===================== АНИМАЦИЯ СТАТОВ =====================
const stats = document.querySelectorAll('.hero-stats .stat span');
stats.forEach(span => {
  const raw = span.textContent.trim();
  const m = raw.match(/^(\d+)(.*)$/);
  if (!m) return;
  const target = parseInt(m[1], 10);
  const suffix = m[2];
  let cur = 0;
  const step = Math.max(1, Math.ceil(target / 35));
  const id = setInterval(() => {
    cur += step;
    if (cur >= target) {
      cur = target;
      clearInterval(id);
    }
    span.textContent = cur + suffix;
  }, 28);
});

// ===================== CLICK SPARKS =====================
window.addEventListener('click', (e) => {
  for (let i = 0; i < 6; i++) {
    const s = document.createElement('span');
    s.className = 'click-spark';
    s.style.left = e.clientX + 'px';
    s.style.top = e.clientY + 'px';
    const a = Math.random() * Math.PI * 2;
    const d = 30 + Math.random() * 30;
    s.style.setProperty('--dx', Math.cos(a) * d + 'px');
    s.style.setProperty('--dy', Math.sin(a) * d + 'px');
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 550);
  }
}, { passive: true });

// ===================== SLIDER =====================
const slider = document.getElementById('compareSlider');
const overlay = document.getElementById('compareOverlay');
const handle = document.getElementById('compareHandle');
let dragging = false;

function setPosition(pct) {
  pct = Math.max(0, Math.min(100, pct));
  overlay.style.width = pct + '%';
  handle.style.left = pct + '%';
  handle.setAttribute('aria-valuenow', Math.round(pct));
}

function moveByClientX(x) {
  const r = slider.getBoundingClientRect();
  setPosition(((x - r.left) / r.width) * 100);
}

handle.addEventListener('mousedown', (e) => {
  e.preventDefault();
  dragging = true;
  handle.classList.add('dragging');
  document.body.style.cursor = 'ew-resize';
});

window.addEventListener('mousemove', (e) => {
  if (dragging) moveByClientX(e.clientX);
}, { passive: true });

window.addEventListener('mouseup', () => {
  dragging = false;
  handle.classList.remove('dragging');
  document.body.style.cursor = '';
});

handle.addEventListener('touchstart', () => {
  dragging = true;
  handle.classList.add('dragging');
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  if (dragging) moveByClientX(e.touches[0].clientX);
}, { passive: true });

window.addEventListener('touchend', () => {
  dragging = false;
  handle.classList.remove('dragging');
});

// ===================== DOWNLOAD BUTTON =====================
document.getElementById('downloadBtn').addEventListener('click', () => {
  alert('Download will be available soon.');
});

// ===================== COSMIC PARTICLES =====================
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
const STAR_COUNT = 90; // уменьшено для оптимизации
let stars = [];

function resizeCanvas() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

for (let i = 0; i < STAR_COUNT; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    z: Math.random() * 0.8 + 0.2,
    r: Math.random() * 1.4 + 0.3,
    vx: (Math.random() - 0.5) * 0.2,
    vy: (Math.random() - 0.5) * 0.2,
    alpha: Math.random() * 0.5 + 0.2,
    twinkle: Math.random() * Math.PI * 2
  });
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const s of stars) {
    s.twinkle += 0.02;
    const tw = 0.6 + Math.sin(s.twinkle) * 0.4;

    // лёгкое притяжение к курсору
    const dx = mouseX - s.x;
    const dy = mouseY - s.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 180) {
      s.x += (dx / dist) * 0.12 * (1 - dist / 180);
      s.y += (dy / dist) * 0.12 * (1 - dist / 180);
    }

    s.x += s.vx * s.z;
    s.y += s.vy * s.z;

    if (s.x < 0) s.x = canvas.width;
    if (s.x > canvas.width) s.x = 0;
    if (s.y < 0) s.y = canvas.height;
    if (s.y > canvas.height) s.y = 0;

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r * s.z, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(210, 180, 255, ${s.alpha * tw})`;
    ctx.fill();
  }

  requestAnimationFrame(animateStars);
}
animateStars();

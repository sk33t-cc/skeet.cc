// ===================== SCROLL TO TOP =====================
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.addEventListener('load', () => {
  window.scrollTo(0, 0);
});

// ===================== PRELOADER =====================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  setTimeout(() => preloader.classList.add('hide'), 1200);
});

// ===================== CURSOR GLOW =====================
const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
document.body.appendChild(cursorGlow);

let mouseX = innerWidth / 2;
let mouseY = innerHeight / 2;
let glowRaf = false;

function updateCursorGlow() {
  cursorGlow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  glowRaf = false;
}

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (!glowRaf) {
    glowRaf = true;
    requestAnimationFrame(updateCursorGlow);
  }
}, { passive: true });

// ===================== PARALLAX GLOWS =====================
const glow1 = document.querySelector('.bg-glow-1');
const glow2 = document.querySelector('.bg-glow-2');
let pRaf = false;
let gx = 0, gy = 0;

function updateGlows() {
  if (glow1) glow1.style.transform = `translate3d(${gx}px, ${gy}px, 0) scale(1.05)`;
  if (glow2) glow2.style.transform = `translate3d(${-gx}px, ${-gy}px, 0) scale(1.05)`;
  pRaf = false;
}

window.addEventListener('mousemove', (e) => {
  gx = (e.clientX / innerWidth - 0.5) * 30;
  gy = (e.clientY / innerHeight - 0.5) * 30;
  if (!pRaf) {
    pRaf = true;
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

// ===================== 3D TILT (плавный) =====================
const tiltEls = document.querySelectorAll(
  '.feature-card, .step-card, .module-card, .faq-item, #downloadBtn'
);

const MAX_TILT = 14;
const LIFT = 8;

tiltEls.forEach(el => {
  let targetRx = 0, targetRy = 0;
  let curRx = 0, curRy = 0;
  let hovering = false;
  let rafId = null;

  function loop() {
    curRx += (targetRx - curRx) * 0.12;
    curRy += (targetRy - curRy) * 0.12;

    if (hovering) {
      el.style.transform =
        `perspective(700px) rotateX(${curRx}deg) rotateY(${curRy}deg) translateY(-${LIFT}px) scale(1.02)`;
    } else {
      el.style.transform =
        `perspective(700px) rotateX(${curRx}deg) rotateY(${curRy}deg) translateY(0) scale(1)`;
      if (Math.abs(curRx) < 0.05 && Math.abs(curRy) < 0.05) {
        el.style.transform = '';
        rafId = null;
        return;
      }
    }
    rafId = requestAnimationFrame(loop);
  }

  el.addEventListener('mouseenter', () => {
    hovering = true;
    if (!rafId) rafId = requestAnimationFrame(loop);
  });

  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    targetRx = py * -MAX_TILT;
    targetRy = px * MAX_TILT;
  }, { passive: true });

  el.addEventListener('mouseleave', () => {
    hovering = false;
    targetRx = 0;
    targetRy = 0;
  });
});

// ===================== STATS =====================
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

// ===================== DOWNLOAD =====================
document.getElementById('downloadBtn').addEventListener('click', () => {
  alert('Download will be available soon.');
});

// ===================== COPY DISCORD =====================
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('no clipboard');
      }
    } catch (err) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err2) {}
      ta.remove();
    }
    btn.classList.add('copied');
    setTimeout(() => btn.classList.remove('copied'), 1500);
  });
});

// ===================== PARTICLES =====================
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
const STAR_COUNT = 90;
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

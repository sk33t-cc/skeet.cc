// ===== Reveal on scroll =====
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
reveals.forEach(el => io.observe(el));

// ===== Параллакс свечений =====
const glow1 = document.querySelector('.bg-glow-1');
const glow2 = document.querySelector('.bg-glow-2');
window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 40;
  const y = (e.clientY / window.innerHeight - 0.5) * 40;
  if (glow1) glow1.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
  if (glow2) glow2.style.transform = `translate(${-x}px, ${-y}px) scale(1.05)`;
});

// ===== Уменьшенный глоу за курсором =====
const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
document.body.appendChild(cursorGlow);
window.addEventListener('mousemove', (e) => {
  cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

// ===== Прогресс скролла =====
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
  progressBar.style.width = (scrolled * 100) + '%';
});

// ===== Поочерёдное появление карточек =====
document.querySelectorAll('.step-card, .feature-card, .module-card, .faq-item').forEach((el, i) => {
  el.style.transitionDelay = (i % 6) * 60 + 'ms';
});

// ===== Сильный 3D-наклон карточек и кнопок =====
document.querySelectorAll('.feature-card, .step-card, .module-card, .faq-item').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 14;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== 3D-наклон кнопки =====
const glassBtn = document.getElementById('downloadBtn');
if (glassBtn) {
  glassBtn.addEventListener('mousemove', (e) => {
    const r = glassBtn.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -16;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 16;
    glassBtn.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px) scale(1.03)`;
  });
  glassBtn.addEventListener('mouseleave', () => {
    glassBtn.style.transform = '';
  });
}

// ===== Плавающие лого и wordmark в "космосе" =====
const brand = document.querySelector('.hero-brand');
const emblem = document.querySelector('.hero-emblem');
const wordmark = document.querySelector('.hero-wordmark');
window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  if (brand) brand.style.transform = `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg)`;
  if (emblem) emblem.style.transform = `translate3d(${x * 10}px, ${y * 8}px, 0) rotate(${x * 4}deg)`;
  if (wordmark) wordmark.style.transform = `translate3d(${-x * 12}px, ${-y * 6}px, 0) rotateY(${-x * 6}deg)`;
});

// ===== Анимация цифр в статах =====
const stats = document.querySelectorAll('.hero-stats .stat span');
stats.forEach(span => {
  const raw = span.textContent.trim();
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return;
  const target = parseInt(match[1], 10);
  const suffix = match[2];
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    span.textContent = current + suffix;
  }, 25);
});

// ===== Искры при клике =====
window.addEventListener('click', (e) => {
  for (let i = 0; i < 8; i++) {
    const spark = document.createElement('span');
    spark.className = 'click-spark';
    spark.style.left = e.clientX + 'px';
    spark.style.top = e.clientY + 'px';
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 40;
    spark.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    spark.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 600);
  }
});

// ===== Слайдер =====
const slider = document.getElementById('compareSlider');
const overlay = document.getElementById('compareOverlay');
const handle = document.getElementById('compareHandle');
let dragging = false;

function setPosition(percent) {
  percent = Math.max(0, Math.min(100, percent));
  overlay.style.width = percent + '%';
  handle.style.left = percent + '%';
  handle.setAttribute('aria-valuenow', Math.round(percent));
}

function moveByClientX(clientX) {
  const rect = slider.getBoundingClientRect();
  const x = clientX - rect.left;
  setPosition((x / rect.width) * 100);
}

handle.addEventListener('mousedown', (e) => {
  e.preventDefault();
  dragging = true;
  handle.classList.add('dragging');
  document.body.style.cursor = 'ew-resize';
});

window.addEventListener('mousemove', (e) => {
  if (dragging) moveByClientX(e.clientX);
});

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

// ===== Кнопка =====
document.getElementById('downloadBtn').addEventListener('click', () => {
  alert('Download will be available soon.');
});

// ===== Космические частицы + звёздный шлейф =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

for (let i = 0; i < 160; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    z: Math.random() * 0.8 + 0.2,
    r: Math.random() * 1.6 + 0.3,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    alpha: Math.random() * 0.6 + 0.2,
    twinkle: Math.random() * Math.PI * 2
  });
}

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // туманность
  const g = ctx.createRadialGradient(
    canvas.width * 0.5, canvas.height * 0.35, 0,
    canvas.width * 0.5, canvas.height * 0.35, Math.max(canvas.width, canvas.height) * 0.7
  );
  g.addColorStop(0, 'rgba(120, 60, 200, 0.10)');
  g.addColorStop(0.5, 'rgba(180, 60, 140, 0.05)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // звёзды
  stars.forEach(s => {
    s.twinkle += 0.02;
    const tw = 0.6 + Math.sin(s.twinkle) * 0.4;

    // лёгкое притяжение к курсору
    const dx = mouseX - s.x;
    const dy = mouseY - s.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 220) {
      s.x += (dx / dist) * 0.15 * (1 - dist / 220);
      s.y += (dy / dist) * 0.15 * (1 - dist / 220);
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
  });

  requestAnimationFrame(animateStars);
}
animateStars();

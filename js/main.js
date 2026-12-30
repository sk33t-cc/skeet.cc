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

// ===== Свечение за курсором =====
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

// ===== 3D-наклон карточек =====
document.querySelectorAll('.feature-card, .step-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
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

// ===== Частицы =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

for (let i = 0; i < 70; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    alpha: Math.random() * 0.5 + 0.2
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(192,132,252,${p.alpha})`;
    ctx.fill();
  });
  requestAnimationFrame(animate);
}
animate();

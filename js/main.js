// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => io.observe(el));

// Параллакс свечений
const glow1 = document.querySelector('.bg-glow-1');
const glow2 = document.querySelector('.bg-glow-2');
window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 40;
  const y = (e.clientY / window.innerHeight - 0.5) * 40;
  if (glow1) glow1.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
  if (glow2) glow2.style.transform = `translate(${-x}px, ${-y}px) scale(1.05)`;
});

// Слайдер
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
  const percent = (x / rect.width) * 100;
  setPosition(percent);
}

// Только ручка запускает перетаскивание
handle.addEventListener('mousedown', (e) => {
  e.preventDefault();
  dragging = true;
  handle.classList.add('dragging');
  document.body.style.cursor = 'ew-resize';
});

window.addEventListener('mousemove', (e) => {
  if (!dragging) return;
  moveByClientX(e.clientX);
});

window.addEventListener('mouseup', () => {
  dragging = false;
  handle.classList.remove('dragging');
  document.body.style.cursor = '';
});

// Touch
handle.addEventListener('touchstart', (e) => {
  dragging = true;
  handle.classList.add('dragging');
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  if (!dragging) return;
  moveByClientX(e.touches[0].clientX);
}, { passive: true });

window.addEventListener('touchend', () => {
  dragging = false;
  handle.classList.remove('dragging');
});

// Кнопка скачивания (заглушка)
document.getElementById('downloadBtn').addEventListener('click', () => {
  alert('Download will be available soon.');
});

// Частицы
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

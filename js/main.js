// Слайдер
const slider = document.getElementById('compareSlider');
const overlay = document.getElementById('compareOverlay');
const handle = document.getElementById('compareHandle');
let dragging = false;

function setPosition(clientX) {
  const rect = slider.getBoundingClientRect();
  let x = clientX - rect.left;
  x = Math.max(0, Math.min(x, rect.width));
  const percent = (x / rect.width) * 100;
  overlay.style.width = percent + '%';
  handle.style.left = percent + '%';
}

slider.addEventListener('mousedown', (e) => {
  dragging = true;
  setPosition(e.clientX);
});
window.addEventListener('mousemove', (e) => {
  if (!dragging) return;
  setPosition(e.clientX);
});
window.addEventListener('mouseup', () => dragging = false);

slider.addEventListener('touchstart', (e) => {
  dragging = true;
  setPosition(e.touches[0].clientX);
}, { passive: true });
window.addEventListener('touchmove', (e) => {
  if (!dragging) return;
  setPosition(e.touches[0].clientX);
}, { passive: true });
window.addEventListener('touchend', () => dragging = false);

// Кнопка скачивания (пока заглушка)
document.getElementById('downloadBtn').addEventListener('click', () => {
  alert('Download will be available soon.');
});

// Частицы на canvas
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

for (let i = 0; i < 60; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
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

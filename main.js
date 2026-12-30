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

window.addEventListener('mouseup', () => {
  dragging = false;
});

// Тач-устройства
slider.addEventListener('touchstart', (e) => {
  dragging = true;
  setPosition(e.touches[0].clientX);
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  if (!dragging) return;
  setPosition(e.touches[0].clientX);
}, { passive: true });

window.addEventListener('touchend', () => {
  dragging = false;
});
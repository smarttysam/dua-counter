const countEl = document.getElementById('count');
let count = 0;

function render() {
  countEl.textContent = count;
  countEl.classList.toggle('negative', count < 0);
  countEl.classList.toggle('compact', Math.abs(count) >= 10000);

  // Restart the pop animation, even during rapid taps
  countEl.classList.remove('pop');
  void countEl.offsetWidth; // forces a reflow
  countEl.classList.add('pop');
}

function change(step) {
  count += step;
  render();
}

document.getElementById('plus').addEventListener('click', () => change(1));
document.getElementById('minus').addEventListener('click', () => change(-1));
document.getElementById('reset').addEventListener('click', () => {
  if (count === 0) return;
  count = 0;
  render();
});

// Lets iOS show :active press states
document.addEventListener('touchstart', () => {}, { passive: true });
// Extra guard against iOS pinch-zoom
document.addEventListener('gesturestart', (e) => e.preventDefault());

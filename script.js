const countDisplay = document.getElementById('count');
const incBtn = document.getElementById('incBtn');
const decBtn = document.getElementById('decBtn');
const resetBtn = document.getElementById('resetBtn');

let count = 0;

incBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});

decBtn.addEventListener('click', () => {
    count--;
    updateDisplay();
});

resetBtn.addEventListener('click', () => {
    if (count === 0) return;          // no pointless pop on 0
    count = 0;
    updateDisplay();
});

function updateDisplay() {
    const text = String(count);
    countDisplay.textContent = text;

    countDisplay.classList.toggle('negative', count < 0);
    countDisplay.classList.toggle('compact', text.length > 4);

    // Reflow trick so the pop restarts on rapid taps
    countDisplay.classList.remove('pop');
    void countDisplay.offsetWidth;
    countDisplay.classList.add('pop');
}

// iOS ignores :active unless a touchstart listener exists somewhere
document.addEventListener('touchstart', () => {}, { passive: true });

// Block iOS pinch-zoom (double-tap zoom is already handled by touch-action)
document.addEventListener('gesturestart', (e) => e.preventDefault());
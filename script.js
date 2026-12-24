// Grab elements
const countDisplay = document.getElementById('count');
const incBtn = document.getElementById('incBtn');
const decBtn = document.getElementById('decBtn');
const resetBtn = document.getElementById('resetBtn');

let count = 0;

// Increment
incBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});

// Decrement
decBtn.addEventListener('click', () => {
    count--;
    updateDisplay();
});

// Reset
resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});

function updateDisplay() {
    // 1. Update text
    countDisplay.textContent = count;
    
    // 2. Handle negative color change
    if (count < 0) {
        countDisplay.classList.add('negative');
    } else {
        countDisplay.classList.remove('negative');
    }

    // 3. Trigger the pop animation
    countDisplay.classList.remove('pop');
    void countDisplay.offsetWidth; // Force reflow
    countDisplay.classList.add('pop');
}
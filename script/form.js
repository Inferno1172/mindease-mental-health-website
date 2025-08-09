// Character Counter
const details = document.getElementById('details');
const charCounter = document.getElementById('charCounter');
details.addEventListener('input', () => {
    charCounter.textContent = `${details.value.length} / 500`;
});

// Range Slider Value
// Range Slider Value + Gentle Tip
const stressSlider = document.getElementById('stress');
const stressValue = document.getElementById('stressValue');
const stressTip = document.getElementById('stressTip');

stressSlider.addEventListener('input', () => {
    stressValue.textContent = stressSlider.value;

    if (stressSlider.value > 7) {
        stressTip.style.display = 'block';
    } else {
        stressTip.style.display = 'none';
    }
});


// Bootstrap Custom Validation
(() => {
    'use strict';
    const form = document.getElementById('mentalHealthForm');
    form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }
        form.classList.add('was-validated');
    }, false);
})();

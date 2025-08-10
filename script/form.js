/* ===================================
   FORM FUNCTIONALITY
   JavaScript for mental health assessment forms
   =================================== */

/* ===================================
   CHARACTER COUNTER
   =================================== */

// Get form elements for character counting
const details = document.getElementById('details');
const charCounter = document.getElementById('charCounter');

// Update character counter as user types
details.addEventListener('input', () => {
    charCounter.textContent = `${details.value.length} / 500`;
});

/* ===================================
   RANGE SLIDER WITH TIPS
   =================================== */

// Get range slider elements
const stressSlider = document.getElementById('stress');
const stressValue = document.getElementById('stressValue');
const stressTip = document.getElementById('stressTip');

// Update range value and show/hide helpful tip
stressSlider.addEventListener('input', () => {
    // Update displayed value
    stressValue.textContent = stressSlider.value;

    // Show gentle tip for high stress levels
    if (stressSlider.value > 7) {
        stressTip.style.display = 'block';
    } else {
        stressTip.style.display = 'none';
    }
});

/* ===================================
   BOOTSTRAP FORM VALIDATION
   =================================== */

// Bootstrap custom validation implementation
(() => {
    'use strict';
    
    // Get the form element
    const form = document.getElementById('mentalHealthForm');
    
    // Add form submission validation
    form.addEventListener('submit', event => {
        // Check form validity
        if (!form.checkValidity()) {
            // Prevent submission if invalid
            event.preventDefault();
            event.stopPropagation();
        }
        
        // Add validation styling classes
        form.classList.add('was-validated');
    }, false);
})();
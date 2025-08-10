/* ===================================
   SCROLL COUNTER CLASS
   Animates numbers when scrolled into view
   =================================== */

/**
 * ScrollCounter - Animates numbers when scrolled into view
 * Usage: new ScrollCounter(element, targetValue, duration, suffix)
 */
class ScrollCounter {
    /* ===================================
       CONSTRUCTOR
       =================================== */
    
    /**
     * Initialize the scroll counter
     * @param {HTMLElement} element - Element containing the number to animate
     * @param {number} targetValue - Final number value to count to
     * @param {number} duration - Animation duration in milliseconds (default: 2000)
     * @param {string} suffix - Text to append to the number (default: empty)
     */
    constructor(element, targetValue, duration = 2000, suffix = '') {
        this.element = element;
        this.targetValue = targetValue;
        this.duration = duration;
        this.suffix = suffix;
        this.hasAnimated = false;
        this.currentValue = 0;
        
        // Set up intersection observer for scroll detection
        this.setupIntersectionObserver();
    }

    /* ===================================
       INTERSECTION OBSERVER SETUP
       =================================== */

    /**
     * Set up intersection observer to detect when element comes into view
     */
    setupIntersectionObserver() {
        // Observer configuration
        const options = {
            threshold: 0.6, // Trigger when 60% of the element is visible
            rootMargin: '0px 0px -100px 0px' // Start animation slightly before fully visible
        };

        // Create observer instance
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Start animation when element enters viewport and hasn't animated yet
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animateCounter();
                    this.hasAnimated = true;
                }
            });
        }, options);

        // Observe the mission section instead of just the counter element for better timing
        const missionSection = document.querySelector('.mission-section');
        if (missionSection) {
            this.observer.observe(missionSection);
        }
    }

    /* ===================================
       ANIMATION METHODS
       =================================== */

    /**
     * Animate the counter from 0 to target value
     */
    animateCounter() {
        const startTime = performance.now();
        const startValue = 0;

        /**
         * Animation frame function
         * @param {number} currentTime - Current timestamp from requestAnimationFrame
         */
        const animate = (currentTime) => {
            // Calculate animation progress
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / this.duration, 1);
            
            // Use easeOutQuart for smooth deceleration
            const easedProgress = 1 - Math.pow(1 - progress, 4);
            
            // Calculate current value based on eased progress
            this.currentValue = Math.round(startValue + (this.targetValue - startValue) * easedProgress);
            
            // Update the element text with suffix
            this.element.textContent = this.currentValue + this.suffix;

            // Add subtle scale effect during animation
            const scale = 1 + Math.sin(progress * Math.PI) * 0.03;
            this.element.style.transform = `scale(${scale})`;

            // Continue animation or finish
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Reset scale and ensure final value is correct
                this.element.style.transform = 'scale(1)';
                this.element.textContent = this.targetValue + this.suffix;
            }
        };

        // Start the animation
        requestAnimationFrame(animate);
    }

    /* ===================================
       UTILITY METHODS
       =================================== */

    /**
     * Reset animation (useful for testing or re-triggering)
     */
    reset() {
        this.hasAnimated = false;
        this.currentValue = 0;
        this.element.textContent = '0' + this.suffix;
        this.element.style.transform = 'scale(1)';
    }
}

/* ===================================
   INITIALIZATION
   =================================== */

/**
 * Initialize counters when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    // Find all stat numbers that should be animated
    const statNumbers = document.querySelectorAll('.mission-stats .stat-number');
    
    // Set up counter for each stat element
    statNumbers.forEach(statElement => {
        const text = statElement.textContent.trim();
        
        // Check if this is the 780K counter
        if (text === '780K') {
            // Split the number and suffix
            const numberPart = 780;
            const suffix = 'K';
            
            // Initialize the counter with 2.5 second duration
            new ScrollCounter(statElement, numberPart, 2500, suffix);
        }
    });
});

/* ===================================
   ALTERNATIVE INITIALIZATION
   =================================== */

/**
 * Alternative initialization function if you need more control
 * Call this function after your page content is loaded
 */
function initMissionCounters() {
    // More specific targeting if needed
    const userCountElement = document.querySelector('.mission-stats .stat-item:last-child .stat-number');
    
    if (userCountElement && userCountElement.textContent.includes('780K')) {
        new ScrollCounter(userCountElement, 780, 2500, 'K');
    }
}

/* ===================================
   MODULE EXPORTS
   =================================== */

// Export for module usage (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ScrollCounter, initMissionCounters };
}
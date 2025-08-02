/**
 * ScrollCounter - Animates numbers when scrolled into view
 * Usage: new ScrollCounter(element, targetValue, duration, suffix)
 */
class ScrollCounter {
    constructor(element, targetValue, duration = 2000, suffix = '') {
        this.element = element;
        this.targetValue = targetValue;
        this.duration = duration;
        this.suffix = suffix;
        this.hasAnimated = false;
        this.currentValue = 0;
        
        this.setupIntersectionObserver();
    }

    setupIntersectionObserver() {
        const options = {
            threshold: 0.6, // Trigger when 60% of the element is visible
            rootMargin: '0px 0px -100px 0px' // Start animation slightly before fully visible
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animateCounter();
                    this.hasAnimated = true;
                }
            });
        }, options);

        // Observe the mission section instead of just the counter element
        const missionSection = document.querySelector('.mission-section');
        if (missionSection) {
            this.observer.observe(missionSection);
        }
    }

    animateCounter() {
        const startTime = performance.now();
        const startValue = 0;

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / this.duration, 1);
            
            // Use easeOutQuart for smooth deceleration
            const easedProgress = 1 - Math.pow(1 - progress, 4);
            
            this.currentValue = Math.round(startValue + (this.targetValue - startValue) * easedProgress);
            
            // Update the element text with suffix
            this.element.textContent = this.currentValue + this.suffix;

            // Add subtle scale effect during animation
            const scale = 1 + Math.sin(progress * Math.PI) * 0.03;
            this.element.style.transform = `scale(${scale})`;

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Reset scale and ensure final value is correct
                this.element.style.transform = 'scale(1)';
                this.element.textContent = this.targetValue + this.suffix;
            }
        };

        requestAnimationFrame(animate);
    }

    // Method to reset animation (useful for testing)
    reset() {
        this.hasAnimated = false;
        this.currentValue = 0;
        this.element.textContent = '0' + this.suffix;
        this.element.style.transform = 'scale(1)';
    }
}

/**
 * Initialize counters when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    // Find all stat numbers that should be animated
    const statNumbers = document.querySelectorAll('.mission-stats .stat-number');
    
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

// Export for module usage (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ScrollCounter, initMissionCounters };
}
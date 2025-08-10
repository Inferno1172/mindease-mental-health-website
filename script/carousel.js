/* ===================================
   CAROUSEL FUNCTIONALITY
   JavaScript for carousel navigation and animations
   =================================== */

/* ===================================
   SMOOTH SCROLLING FOR CAROUSEL BUTTONS
   =================================== */

// Add smooth scrolling behavior to all carousel buttons
document.querySelectorAll('.carousel-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Prevent default link behavior
        e.preventDefault();
        
        // Get the target section ID from href attribute
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        // Scroll to target section if it exists
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ===================================
   SCROLL TO TOP FUNCTIONALITY
   =================================== */

// Get the scroll to top button element
const scrollToTopBtn = document.getElementById('scrollToTop');

// Show/hide scroll to top button based on scroll position
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        // Show button when scrolled down 300px
        scrollToTopBtn.classList.add('show');
    } else {
        // Hide button when near top of page
        scrollToTopBtn.classList.remove('show');
    }
});

// Smooth scroll to top when button is clicked
scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* ===================================
   CARD ANIMATION ON SCROLL
   =================================== */

// Intersection Observer options for card animations
const observerOptions = {
    threshold: 0.1, // Trigger when 10% of element is visible
    rootMargin: '0px 0px -50px 0px' // Start animation 50px before element enters viewport
};

// Create intersection observer for animating cards
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate card when it enters viewport
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Set up all cards for animation and observe them
document.querySelectorAll('.card-custom').forEach(card => {
    // Initial state - hidden and moved down
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    // Start observing the card
    observer.observe(card);
});

/* ===================================
   AUTO-ADVANCE CAROUSEL
   =================================== */

// Initialize Bootstrap carousel with auto-advance
const carousel = new bootstrap.Carousel(document.getElementById('mentalHealthCarousel'), {
    interval: 8000, // Change slide every 8 seconds
    wrap: true      // Loop back to first slide after last
});
/* ===================================
   FEATURES SECTION FUNCTIONALITY
   Dynamic feature card rendering and animations
   =================================== */

/* ===================================
   FEATURE CARD DATA
   =================================== */

// Feature card data with better descriptions
const featureCardData = [
    {
        title: "Reliable Insights",
        content: "Get evidence-based guidance and well-researched tools to help you make informed decisions about your mental wellness journey.",
        image: "https://cdn-icons-png.flaticon.com/512/3588/3588592.png"
    },
    {
        title: "Grow with Confidence", 
        content: "Build emotional resilience and develop coping strategies that empower you to face life's challenges with strength and clarity.",
        image: "https://cdn-icons-png.flaticon.com/512/2303/2303716.png"
    },
    {
        title: "Feel Better Daily",
        content: "Discover personalized daily practices and mindfulness techniques that promote lasting positive changes in your mental well-being.",
        image: "https://cdn-icons-png.flaticon.com/512/2954/2954893.png"
    },
    {
        title: "Dependable Support",
        content: "Access compassionate, professional support whenever you need it, with resources available around the clock for your peace of mind.",
        image: "https://cdn-icons-png.flaticon.com/512/2057/2057748.png"
    }
];

/* ===================================
   CARD RENDERING FUNCTIONS
   =================================== */

/**
 * Render all feature cards dynamically
 */
function renderFeatureCards() {
    // Get the container element
    const container = document.getElementById('feature-card-container');
    if (!container) return;
    
    // Generate HTML for all feature cards
    container.innerHTML = featureCardData.map(card => `
        <div class="col-md-6 col-lg-3">
            <div class="feature-card">
                <div class="feature-icon-box d-flex align-items-center justify-content-center">
                    <img src="${card.image}" alt="${card.title} icon" loading="lazy">
                </div>
                <h5>${card.title}</h5>
                <p>${card.content}</p>
            </div>
        </div>
    `).join('');
}

/* ===================================
   SCROLL ANIMATIONS
   =================================== */

/**
 * Add scroll-triggered animations to feature cards
 */
function addScrollAnimations() {
    // Intersection Observer configuration
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Start animation 50px before element enters viewport
    };

    // Create intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate card when it enters viewport
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Set up each card for animation and observe it
    document.querySelectorAll('.feature-card').forEach(card => {
        // Set initial hidden state
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Start observing the card
        observer.observe(card);
    });
}

/* ===================================
   SMOOTH SCROLLING
   =================================== */

/**
 * Add smooth scrolling for internal anchor links
 */
function initSmoothScrolling() {
    // Add smooth scrolling for any internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Find target element
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                // Smooth scroll to target
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ===================================
   INITIALIZATION
   =================================== */

/**
 * Initialize features section functionality
 */
document.addEventListener('DOMContentLoaded', () => {
    // Render feature cards from data
    renderFeatureCards();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Add slight delay for animations to ensure DOM is ready
    setTimeout(() => {
        addScrollAnimations();
    }, 100);
});
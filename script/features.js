// Enhanced card data with better descriptions
const enhancedCardData = [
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
    image: "https://cdn-icons-png.flaticon.com/512/2936/2936760.png"
  },
  {
    title: "Dependable Support",
    content: "Access compassionate, professional support whenever you need it, with resources available around the clock for your peace of mind.",
    image: "https://cdn-icons-png.flaticon.com/512/3588/3588520.png"
  }
];

function renderEnhancedCards() {
  const container = document.getElementById('enhanced-card-container');
  if (!container) return;
  
  container.innerHTML = enhancedCardData.map(card => `
    <div class="col-md-6 col-lg-3">
      <div class="enhanced-card">
        <div class="enhanced-icon-box">
          <img src="${card.image}" alt="${card.title} icon" loading="lazy">
        </div>
        <h5>${card.title}</h5>
        <p>${card.content}</p>
      </div>
    </div>
  `).join('');
}

// Add scroll animations
function addScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe cards for animation
  document.querySelectorAll('.enhanced-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  renderEnhancedCards();
  
  // Add slight delay for animations
  setTimeout(() => {
    addScrollAnimations();
  }, 100);
});

// Add smooth scrolling for any internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
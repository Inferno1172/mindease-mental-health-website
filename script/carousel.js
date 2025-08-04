// Enhanced Mental Health Carousel JavaScript

const mentalHealthTips = [
  {
    id: "meditation",
    title: "Try Meditation & Mindfulness",
    img: "https://source.unsplash.com/600x300/?meditation,peaceful",
    description: "Discover the power of mindfulness and meditation for mental clarity and stress reduction.",
    content:
      "Meditation helps reduce stress, anxiety, and improves your focus. Start with just 5 minutes a day and gradually increase the duration. Regular meditation practice can lower cortisol levels, improve emotional regulation, and increase self-awareness. Try apps like Headspace or Calm for guided sessions, or simply focus on your breathing in a quiet space.",
  },
  {
    id: "sleep",
    title: "Prioritize Quality Sleep",
    img: "https://source.unsplash.com/600x300/?sleep,bedroom",
    description: "Learn why quality sleep is fundamental to mental health and well-being.",
    content:
      "Good sleep is essential for mental health. Aim for 7-8 hours per night and maintain a consistent sleep schedule. Create a relaxing bedtime routine, avoid screens before bed, and keep your bedroom cool and dark. Poor sleep can contribute to anxiety and depression, while quality rest helps your brain process emotions and consolidate memories.",
  },
  {
    id: "exercise",
    title: "Exercise Regularly",
    img: "https://source.unsplash.com/600x300/?exercise,fitness",
    description: "Understand how physical activity naturally boosts mood and mental health.",
    content:
      "Physical activity releases endorphins and boosts mood naturally. Even a 20-minute walk can make a significant difference in how you feel. Exercise reduces symptoms of depression and anxiety, improves self-esteem, and enhances cognitive function. Find activities you enjoy - whether it's dancing, swimming, hiking, or playing sports.",
  },
  {
    id: "social",
    title: "Build Social Connections",
    img: "https://source.unsplash.com/600x300/?friends,social",
    description: "Explore the importance of meaningful relationships for mental wellness.",
    content:
      "Strong social connections are vital for mental health. Loneliness can be as harmful as smoking for your health. Make time for friends and family, join clubs or groups with shared interests, volunteer in your community, or consider support groups. Quality matters more than quantity - focus on building deep, meaningful relationships.",
  },
  {
    id: "stress",
    title: "Manage Stress Effectively",
    img: "https://source.unsplash.com/600x300/?relaxation,calm",
    description: "Learn practical techniques to manage daily stress and build resilience.",
    content:
      "Chronic stress can seriously impact both mental and physical health. Learn effective stress management techniques like deep breathing exercises, progressive muscle relaxation, journaling, or time management strategies. Identify your stress triggers and develop healthy coping mechanisms. Remember, some stress is normal - the goal is to prevent it from becoming overwhelming.",
  },
]

// DOM elements
const carouselInner = document.getElementById("carouselInner")
const articlesContainer = document.getElementById("articlesContainer")
const carouselIndicators = document.getElementById("carouselIndicators")

// Import Bootstrap
const bootstrap = window.bootstrap

// Function to create carousel indicators
function createIndicators() {
  mentalHealthTips.forEach((tip, index) => {
    const indicator = document.createElement("button")
    indicator.type = "button"
    indicator.setAttribute("data-bs-target", "#mentalHealthCarousel")
    indicator.setAttribute("data-bs-slide-to", index.toString())
    indicator.setAttribute("aria-label", `Slide ${index + 1}`)

    if (index === 0) {
      indicator.classList.add("active")
      indicator.setAttribute("aria-current", "true")
    }

    carouselIndicators.appendChild(indicator)
  })
}

// Function to handle smooth scrolling with highlight effect
function scrollToArticle(articleId) {
  const article = document.getElementById(articleId)
  if (article) {
    // Add highlight effect
    article.classList.add("article-highlight")

    // Smooth scroll to article
    article.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })

    // Remove highlight effect after animation
    setTimeout(() => {
      article.classList.remove("article-highlight")
    }, 2000)
  }
}

// Function to handle image loading
function handleImageLoad(img) {
  img.onload = function () {
    this.classList.add("loaded")
  }

  img.onerror = function () {
    this.alt = "Image could not be loaded"
    this.style.opacity = "0.5"
    this.classList.add("loaded")
  }
}

// Create carousel items and articles
function initializeCarousel() {
  mentalHealthTips.forEach((tip, index) => {
    // Create Carousel Item
    const item = document.createElement("div")
    item.className = `carousel-item ${index === 0 ? "active" : ""}`
    item.innerHTML = `
      <div class="carousel-content">
        <img src="${tip.img}" class="d-block mx-auto" alt="${tip.title}">
        <h3 class="carousel-title">${tip.title}</h3>
        <p class="carousel-description">${tip.description}</p>
        <button class="btn btn-primary btn-lg" onclick="scrollToArticle('${tip.id}')">
          Learn More
        </button>
      </div>
    `
    carouselInner.appendChild(item)

    // Handle image loading for carousel
    const carouselImg = item.querySelector("img")
    handleImageLoad(carouselImg)

    // Create Mini Article Section
    const article = document.createElement("div")
    article.className = "mini-article"
    article.id = tip.id
    article.innerHTML = `
      <h4>${tip.title}</h4>
      <p>${tip.content}</p>
    `
    articlesContainer.appendChild(article)
  })
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Create carousel indicators
  createIndicators()

  // Initialize carousel items and articles
  initializeCarousel()

  // Initialize Bootstrap carousel with custom settings
  const carousel = document.getElementById("mentalHealthCarousel")
  if (carousel) {
    const bsCarousel = new bootstrap.Carousel(carousel, {
      interval: 6000, // Auto-advance every 6 seconds
      wrap: true,
      pause: "hover",
    })

    // Pause carousel when user interacts with it
    carousel.addEventListener("slide.bs.carousel", () => {
      bsCarousel.pause()

      // Resume after 8 seconds of no interaction
      setTimeout(() => {
        bsCarousel.cycle()
      }, 8000)
    })
  }

  // Add smooth scrolling to any anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
})

// Keyboard navigation for carousel
document.addEventListener("keydown", (e) => {
  const carousel = document.getElementById("mentalHealthCarousel")
  const bsCarousel = bootstrap.Carousel.getInstance(carousel)

  if (bsCarousel && e.target.closest("#mentalHealthCarousel")) {
    switch (e.key) {
      case "ArrowLeft":
        e.preventDefault()
        bsCarousel.prev()
        break
      case "ArrowRight":
        e.preventDefault()
        bsCarousel.next()
        break
    }
  }
})

// Add intersection observer for article animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe articles for scroll animations
setTimeout(() => {
  const articleCards = document.querySelectorAll(".mini-article")
  articleCards.forEach((card) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(20px)"
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(card)
  })
}, 100)

// Analytics tracking (placeholder)
function trackCarouselInteraction(action, tipId) {
  console.log(`Carousel interaction: ${action} on ${tipId}`)
  // Here you would send data to your analytics service
}

// Track when users click "Learn More"
window.scrollToArticle = (articleId) => {
  trackCarouselInteraction("learn_more_click", articleId)
  scrollToArticle(articleId)
}

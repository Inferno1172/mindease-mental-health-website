// Enhanced navbar functionality
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar")
  const navLinks = document.querySelectorAll(".nav-link")
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link")
  const offcanvas = document.getElementById("mobileMenu")
  const bootstrap = window.bootstrap // Declare the bootstrap variable

  // Active link management for desktop
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href")
      
      // Only prevent default for internal links (like #sections or Get Started)
      if (href === "#" || href.startsWith("#")) {
        e.preventDefault()
        
        // Remove active class from all links
        navLinks.forEach((l) => l.classList.remove("active"))
        
        // Add active class to clicked link
        this.classList.add("active")
        
        // Handle section navigation if needed
        const section = this.getAttribute("data-section")
        if (section) {
          console.log(`Navigating to ${section} section`)
          // Add your smooth scroll logic here
        }
      }
      // For external links (like about.html), let the default behavior happen
    })
  })

  // Active link management for mobile
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href")
      
      // Only prevent default for internal links
      if (href === "#" || href.startsWith("#")) {
        e.preventDefault()
        
        // Remove active class from all mobile links
        mobileNavLinks.forEach((l) => l.classList.remove("active"))
        
        // Add active class to clicked link
        this.classList.add("active")
        
        // Handle section navigation if needed
        const section = this.getAttribute("data-section")
        if (section) {
          console.log(`Navigating to ${section} section`)
          // Add your smooth scroll logic here
        }
      }
      
      // Always close offcanvas for mobile (even for external links)
      const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas)
      if (bsOffcanvas) {
        bsOffcanvas.hide()
      }
    })
  })

  // Add ripple effect to buttons
  function createRipple(event) {
    const button = event.currentTarget
    const circle = document.createElement("span")
    const diameter = Math.max(button.clientWidth, button.clientHeight)
    const radius = diameter / 2

    circle.style.width = circle.style.height = `${diameter}px`
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`
    circle.classList.add("ripple")

    const ripple = button.getElementsByClassName("ripple")[0]
    if (ripple) {
      ripple.remove()
    }

    button.appendChild(circle)
  }

  // Add ripple effect styles
  const style = document.createElement("style")
  style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 600ms linear;
            background-color: rgba(255, 255, 255, 0.6);
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `
  document.head.appendChild(style)

  // Apply ripple effect to nav links
  ;[...navLinks, ...mobileNavLinks].forEach((link) => {
    link.addEventListener("click", createRipple)
    link.style.position = "relative"
    link.style.overflow = "hidden"
  })

  // Keyboard navigation support
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas)
      if (bsOffcanvas) {
        bsOffcanvas.hide()
      }
    }
  })

  // Intersection Observer for active link highlighting (if you have sections)
  const observerOptions = {
    threshold: 0.6,
    rootMargin: "-20% 0px -20% 0px",
  }
})
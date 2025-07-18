// Enhanced navbar functionality
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar")
  const navLinks = document.querySelectorAll(".nav-link")
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link")
  const offcanvas = document.getElementById("mobileMenu")
  const bootstrap = window.bootstrap // Declare the bootstrap variable

  // Navbar scroll effect
  let lastScrollTop = 0
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    if (scrollTop > 50) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }

    // Hide navbar on scroll down, show on scroll up
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      navbar.style.transform = "translateY(-100%)"
    } else {
      navbar.style.transform = "translateY(0)"
    }

    lastScrollTop = scrollTop
  })

  // Active link management for desktop
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      // Remove active class from all links
      navLinks.forEach((l) => l.classList.remove("active"))

      // Add active class to clicked link
      this.classList.add("active")

      // Smooth scroll to section (if sections exist)
      const section = this.getAttribute("data-section")
      if (section) {
        console.log(`Navigating to ${section} section`)
        // Add your smooth scroll logic here
      }
    })
  })

  // Active link management for mobile
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      // Remove active class from all mobile links
      mobileNavLinks.forEach((l) => l.classList.remove("active"))

      // Add active class to clicked link
      this.classList.add("active")

      // Close offcanvas
      const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas)
      if (bsOffcanvas) {
        bsOffcanvas.hide()
      }

      // Smooth scroll to section
      const section = this.getAttribute("data-section")
      if (section) {
        console.log(`Navigating to ${section} section`)
        // Add your smooth scroll logic here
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

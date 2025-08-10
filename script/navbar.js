/* ===================================
   ENHANCED NAVBAR FUNCTIONALITY
   JavaScript for navigation behavior and interactions
   =================================== */

/* ===================================
   INITIALIZATION
   =================================== */

// Enhanced navbar functionality
document.addEventListener("DOMContentLoaded", () => {
    // Get DOM elements
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
    const offcanvas = document.getElementById("mobileMenu");
    const bootstrap = window.bootstrap; // Declare the bootstrap variable

    /* ===================================
       DESKTOP NAVIGATION LINK HANDLING
       =================================== */

    // Active link management for desktop navigation
    navLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            
            // Only prevent default for internal links (like #sections or Get Started)
            if (href === "#" || href.startsWith("#")) {
                e.preventDefault();
                
                // Remove active class from all links
                navLinks.forEach((l) => l.classList.remove("active"));
                
                // Add active class to clicked link
                this.classList.add("active");
                
                // Handle section navigation if needed
                const section = this.getAttribute("data-section");
                if (section) {
                    console.log(`Navigating to ${section} section`);
                    // Add your smooth scroll logic here
                }
            }
            // For external links (like about.html), let the default behavior happen
        });
    });

    /* ===================================
       MOBILE NAVIGATION LINK HANDLING
       =================================== */

    // Active link management for mobile navigation
    mobileNavLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            
            // Only prevent default for internal links
            if (href === "#" || href.startsWith("#")) {
                e.preventDefault();
                
                // Remove active class from all mobile links
                mobileNavLinks.forEach((l) => l.classList.remove("active"));
                
                // Add active class to clicked link
                this.classList.add("active");
                
                // Handle section navigation if needed
                const section = this.getAttribute("data-section");
                if (section) {
                    console.log(`Navigating to ${section} section`);
                    // Add your smooth scroll logic here
                }
            }
            
            // Always close offcanvas for mobile (even for external links)
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
            if (bsOffcanvas) {
                bsOffcanvas.hide();
            }
        });
    });

    /* ===================================
       RIPPLE EFFECT FUNCTIONALITY
       =================================== */

    /**
     * Create ripple effect on button click
     * @param {Event} event - Click event object
     */
    function createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement("span");
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        // Set ripple circle properties
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
        circle.classList.add("ripple");

        // Remove existing ripple if present
        const ripple = button.getElementsByClassName("ripple")[0];
        if (ripple) {
            ripple.remove();
        }

        // Add new ripple
        button.appendChild(circle);
    }

    /* ===================================
       DYNAMIC STYLE INJECTION
       =================================== */

    // Add ripple effect styles dynamically
    const style = document.createElement("style");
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
    `;
    document.head.appendChild(style);

    /* ===================================
       APPLY RIPPLE EFFECTS
       =================================== */

    // Apply ripple effect to all navigation links
    [...navLinks, ...mobileNavLinks].forEach((link) => {
        link.addEventListener("click", createRipple);
        link.style.position = "relative";
        link.style.overflow = "hidden";
    });

    /* ===================================
       KEYBOARD NAVIGATION SUPPORT
       =================================== */

    // Handle keyboard navigation
    document.addEventListener("keydown", (e) => {
        // Close mobile menu on Escape key
        if (e.key === "Escape") {
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
            if (bsOffcanvas) {
                bsOffcanvas.hide();
            }
        }
    });

    /* ===================================
       INTERSECTION OBSERVER SETUP
       =================================== */

    // Intersection Observer for active link highlighting (if you have sections)
    const observerOptions = {
        threshold: 0.6,
        rootMargin: "-20% 0px -20% 0px",
    };

    // Note: Observer implementation would go here if sections exist
    // This is set up for future section-based navigation
});
/* ============================================
   ETERNAL ESSENCE WEDDINGS - JAVASCRIPT
   Section 1: Navbar Functionality
   ============================================ */

/**
 * Wait for DOM to be fully loaded before executing
 */
document.addEventListener("DOMContentLoaded", function () {
  // ==========================================
  // ELEMENT REFERENCES
  // ==========================================
  const navbar = document.getElementById("navbar");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileCloseBtn = document.getElementById("mobileCloseBtn");
  const navMenu = document.getElementById("navMenu");
  const mobileOverlay = document.getElementById("mobileOverlay");
  const navLinks = document.querySelectorAll(".nav-link");

  // ==========================================
  // 1. SCROLL EFFECT: BLUR ON SCROLL
  // Adds 'scrolled' class to navbar when user scrolls down
  // This triggers the backdrop-blur effect defined in CSS
  // ==========================================

  /**
   * Threshold for activating scroll effects (in pixels)
   * @type {number}
   */
  const SCROLL_THRESHOLD = 50;

  /**
   * Handle scroll events on window
   * Uses passive listener for better scroll performance
   */
  function handleNavbarScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  // Attach scroll listener with passive option for performance
  window.addEventListener("scroll", handleNavbarScroll, { passive: true });

  // Run once on load (in case page is already scrolled after refresh)
  handleNavbarScroll();

  // ==========================================
  // 2. MOBILE HAMBURGER MENU TOGGLE
  // Opens/closes mobile navigation panel
  // ==========================================

  /**
   * Open the mobile menu
   * Adds necessary classes and ARIA states
   */
  function openMobileMenu() {
    hamburgerBtn.classList.add("active");
    hamburgerBtn.setAttribute("aria-expanded", "true");
    navMenu.classList.add("open");
    mobileOverlay.classList.add("visible");
    mobileOverlay.setAttribute("aria-hidden", "false");

    // Prevent body scrolling when menu is open
    document.body.style.overflow = "hidden";

    // Focus the close button for accessibility (after animation completes)
    setTimeout(function () {
      if (mobileCloseBtn) {
        mobileCloseBtn.focus();
      }
    }, 350); // Match CSS transition duration
  }

  /**
   * Close the mobile menu
   * Removes classes and resets ARIA states
   */
  function closeMobileMenu() {
    hamburgerBtn.classList.remove("active");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("open");
    mobileOverlay.classList.remove("visible");
    mobileOverlay.setAttribute("aria-hidden", "true");

    // Restore body scrolling
    document.body.style.overflow = "";

    // Return focus to hamburger button
    hamburgerBtn.focus();
  }

  /**
   * Toggle mobile menu open/close state
   */
  function toggleMobileMenu() {
    const isOpen = navMenu.classList.contains("open");

    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  // Hamburger button click handler
  hamburgerBtn.addEventListener("click", function (e) {
    e.stopPropagation(); // Prevent event bubbling
    toggleMobileMenu();
  });

  // Close button (X) click handler
  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      closeMobileMenu();
    });
  }

  // Close menu when clicking the overlay
  mobileOverlay.addEventListener("click", closeMobileMenu);

  // ==========================================
  // 3. CLOSE MOBILE MENU ON LINK CLICK
  // When user clicks a nav link in mobile view,
  // automatically close the menu
  // ==========================================

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      // Only close if menu is currently open (mobile view)
      if (navMenu.classList.contains("open")) {
        closeMobileMenu();
      }
    });
  });

  // ==========================================
  // 4. ACTIVE LINK TRACKING (Scroll Spy Lite)
  // Highlights current section's nav link as user scrolls
  // ==========================================

  /**
   * Get all sections that have an ID matching nav links
   */
  const sections = document.querySelectorAll("section[id], [id]");

  /**
   * Update active nav link based on scroll position
   * Uses IntersectionObserver for better performance
   */
  function setupActiveLinkTracking() {
    // Only proceed if we have sections to observe
    if (sections.length === 0 || navLinks.length === 0) return;

    const observerOptions = {
      root: null, // viewport
      rootMargin: "-20% 0px -70% 0px", // Trigger when section is in middle of viewport
      threshold: 0,
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute("id");

          // Remove active class from all links
          navLinks.forEach(function (link) {
            link.classList.remove("active");
          });

          // Add active class to matching link
          const activeLink = document.querySelector(
            `.nav-link[href="#${sectionId}"]`,
          );
          if (activeLink) {
            activeLink.classList.add("active");
          }
        }
      });
    }, observerOptions);

    // Observe each section
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // Initialize active link tracking
  setupActiveLinkTracking();

  // ==========================================
  // 5. KEYBOARD ACCESSIBILITY
  // Close mobile menu on Escape key press
  // ==========================================

  document.addEventListener("keydown", function (e) {
    // Escape key closes mobile menu
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      closeMobileMenu();
      // Focus returns to last focused element (hamburger via closeMobileMenu)
    }
  });

  // ==========================================
  // 6. WINDOW RESIZE HANDLER
  // Close mobile menu if user resizes to desktop
  // ==========================================

  let resizeTimer;
  window.addEventListener("resize", function () {
    // Debounce resize event
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      // If we're now at desktop width and menu is open, close it
      if (window.innerWidth > 768 && navMenu.classList.contains("open")) {
        closeMobileMenu();
      }
    }, 250);
  });

  // ==========================================
  // AOS INITIALIZATION
  // Initialize Animate On Scroll library
  // Will be used by subsequent sections
  // ==========================================

  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true, // Only animate once
      offset: 50, // Offset from trigger point
      disable: "mobile", // Disable on very small screens (optional)
    });
  }

  // ==========================================
  // 7. HERO SECTION: SMOOTH SCROLL FOR CTAs
  // Enhanced smooth scroll behavior for hero buttons
  // ==========================================

  const heroCtaButtons = document.querySelectorAll(
    ".hero-cta-primary, .hero-cta-secondary",
  );

  heroCtaButtons.forEach(function (button) {
    button.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Only intercept hash links
      if (href && href.startsWith("#")) {
        e.preventDefault();

        const targetElement = document.querySelector(href);

        if (targetElement) {
          // Calculate offset for fixed navbar
          const navbarHeight = navbar.offsetHeight || 72;
          const targetPosition =
            targetElement.getBoundingClientRect().top +
            window.scrollY -
            navbarHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // OPTIONAL: Parallax effect for about image on scroll
  // (Add this if desired, otherwise skip)

  const aboutImage = document.querySelector(".about-image");

  if (aboutImage && window.innerWidth > 768) {
    window.addEventListener(
      "scroll",
      function () {
        const scrolled = window.scrollY;
        const aboutSection = document.getElementById("about");

        if (aboutSection) {
          const sectionTop = aboutSection.offsetTop;
          const distance = scrolled - sectionTop;

          // Only apply when section is in view
          if (distance > 0 && distance < aboutSection.offsetHeight) {
            aboutImage.style.transform =
              "translateY(" + distance * 0.05 + "px)";
          }
        }
      },
      { passive: true },
    );
  }

  // ==========================================
  // 8. SERVICES SECTION: MODAL FUNCTIONALITY
  // Expandable detail cards with modal overlay
  // ==========================================

  /**
   * Service data for modal content population
   * Each key matches the data-service attribute on buttons
   */
  const serviceDetails = {
    photography: {
      icon: "fa-camera",
      title: "Wedding Photography",
      body: `
            <p>Our photography approach blends documentary-style candid moments with artfully composed portraits. We believe the best images come from genuine emotion, not forced poses.</p>
            <p><strong>What's included:</strong></p>
            <ul>
                <li>Pre-wedding engagement session (2 hours)</li>
                <li>Full-day wedding coverage (8-10 hours)</li>
                <li>Second photographer available</li>
                <li>Online gallery with 400+ high-res images</li>
                <li>All images professionally edited</li>
                <li>Print-ready files included</li>
                <li>Beautiful USB presentation box</li>
            </ul>
            <p><strong>Packages start from LKR 175,000</strong></p>
        `,
    },
    videography: {
      icon: "fa-video",
      title: "Cinematic Videography",
      body: `
            <p>In partnership with Pandora Weddings Films, we create cinematic wedding films that tell your unique love story with emotional depth and visual artistry.</p>
            <p><strong>What's included:</strong></p>
            <ul>
                <li>Cinematic highlight film (3-5 minutes)</li>
                <li>Full ceremony coverage edit</li>
                <li>Aerial drone footage (where permitted)</li>
                <li>Same-day teaser for reception playback</li>
                <li>Raw footage available upon request</li>
                <li>Digital delivery in 4K quality</li>
            </ul>
            <p><strong>Packages start from LKR 150,000</strong></p>
        `,
    },
    makeup: {
      icon: "fa-sparkles",
      title: "Bridal Hair & Makeup",
      body: `
            <p>Our beauty team, led by acclaimed artists Madusha De Silva & Piyumi Wathsala, specializes in creating looks that enhance your natural beauty while reflecting your personal style.</p>
            <p><strong>What's included:</strong></p>
            <ul>
                <li>Complimentary trial session</li>
                <li>On-location service at your venue</li>
                <li>Bridal party packages (up to 6 people)</li>
                <li>Natural, glam, or traditional Kandyan styles</li>
                <li>Premium product usage</li>
                <li>Touch-up kit provided</li>
            </ul>
            <p><strong>Packages start from LKR 45,000</strong></p>
        `,
    },
    floral: {
      icon: "fa-seedling",
      title: "Bespoke Floral Design",
      body: `
            <p>From romantic garden bouquets to grand ceremonial arches, our floral designers craft arrangements that bring your wedding vision to life using the finest seasonal blooms.</p>
            <p><strong>What's included:</strong></p>
            <ul>
                <li>Personalized consultation & mood board</li>
                <li>Bridal bouquet & groom's boutonniere</li>
                <li>Ceremony floral installation</li>
                <li>Reception table centrepieces</li>
                <li>Sustainable & locally-sourced flowers</li>
                <li>Full setup, styling & breakdown service</li>
            </ul>
            <p><strong>Packages start from LKR 85,000</strong></p>
        `,
    },
  };

  // DOM References
  const serviceModal = document.getElementById("serviceModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalIcon = document.getElementById("modalIcon");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCta = document.getElementById("modalCta");
  const expandButtons = document.querySelectorAll(".card-expand-btn");

  /**
   * Open the service detail modal
   * @param {string} serviceKey - Key from serviceDetails object
   */
  function openServiceModal(serviceKey) {
    const data = serviceDetails[serviceKey];

    if (!data) return;

    // Populate modal content
    modalIcon.innerHTML =
      '<i class="fa-solid ' + data.icon + '" aria-hidden="true"></i>';
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.body;

    // Show modal (remove hidden attribute)
    serviceModal.removeAttribute("hidden");

    // Small delay to allow render before adding visible state
    requestAnimationFrame(function () {
      serviceModal.classList.add("visible");
    });

    // Prevent body scrolling
    document.body.style.overflow = "hidden";

    // Focus trap: focus close button
    setTimeout(function () {
      if (modalCloseBtn) modalCloseBtn.focus();
    }, 100);
  }

  /**
   * Close the service detail modal
   */
  function closeServiceModal() {
    serviceModal.classList.remove("visible");

    // Wait for transition, then hide
    setTimeout(function () {
      serviceModal.setAttribute("hidden", "");
      document.body.style.overflow = "";

      // Return focus to triggering button (stored in dataset if needed)
    }, 300);
  }

  // Attach click handlers to all "Learn More" buttons
  expandButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const serviceKey = this.getAttribute("data-service");
      openServiceModal(serviceKey);
    });
  });

  // Close button handler
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeServiceModal);
  }

  // Close on overlay click (outside modal box)
  if (serviceModal) {
    serviceModal.addEventListener("click", function (e) {
      // Only close if clicking the overlay itself, not the modal content
      if (e.target === serviceModal) {
        closeServiceModal();
      }
    });
  }

  // Close on Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !serviceModal.hasAttribute("hidden")) {
      closeServiceModal();
    }
  });

  // ==========================================
  // 9. PORTFOLIO SECTION: SLICK SLIDER INITIALIZATION
  // Full-width carousel with autoplay & navigation
  // Requires jQuery + Slick Slider (loaded via CDN)
  // ==========================================

  /**
   * Initialize Portfolio Slick Slider
   * Called after DOM is ready and jQuery/Slick are available
   */
  function initPortfolioSlider() {
    const $slider = $("#portfolioSlider");
    const $prevBtn = $("#portfolioPrev");
    const $nextBtn = $("#portfolioNext");

    // Only initialize if elements exist and jQuery/Slick are loaded
    if (!$slider.length || typeof $.fn.slick === "undefined") {
      console.warn("Portfolio slider: Slick not loaded or element missing");
      return;
    }

    // Initialize Slick Slider
    $slider.slick({
      // Core Settings
      slidesToShow: 1,
      slidesToScroll: 1,

      // Autoplay
      autoplay: true,
      autoplaySpeed: 4500, // 4.5 seconds per slide
      pauseOnHover: true, // Pause when user hovers

      // Navigation
      arrows: true,
      prevArrow: $prevBtn,
      nextArrow: $nextBtn,
      dots: true,

      // Animation
      fade: true, // Crossfade instead of slide
      cssEase: "ease-in-out",
      speed: 800, // Transition duration (ms)

      // Lazy Loading
      lazyLoad: "progressive",

      // Accessibility
      accessibility: true,
      ariaLabel: "Wedding Portfolio Gallery",

      // Responsive Breakpoints
      responsive: [
        {
          breakpoint: 768, // Mobile
          settings: {
            fade: false, // Use slide animation on mobile (better performance)
            speed: 400,
            autoplaySpeed: 3500,
            arrows: false, // Hide arrows on mobile (swipe instead)
            dots: true,
            adaptiveHeight: true,
          },
        },
        {
          breakpoint: 480, // Small mobile
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            arrows: false,
          },
        },
      ],
    });

    // Log initialization
    console.log(
      "%c✓ Portfolio Slider Initialized",
      "color: #c7a36a; font-weight: bold;",
    );
  }

  // Initialize when document is ready
  // (Slick requires jQuery, which is already loaded before script.js)
  if (typeof jQuery !== "undefined" && typeof $.fn.slick !== "undefined") {
    initPortfolioSlider();
  } else {
    // Fallback: Wait for jQuery/Slick to load if needed
    $(document).ready(function () {
      initPortfolioSlider();
    });
  }

  // ==========================================
  // 10. TESTIMONIALS SECTION: SLICK SLIDER INITIALIZATION
  // 3 cards on desktop, 2 on tablet, 1 on mobile
  // Requires jQuery + Slick Slider
  // ==========================================

  /**
   * Initialize Testimonials Slick Slider
   * Multi-slide layout with responsive breakpoints
   */
  function initTestimonialsSlider() {
    const $slider = $("#testimonialsSlider");

    // Guard: Check if elements exist and Slick is available
    if (!$slider.length || typeof $.fn.slick === "undefined") {
      console.warn("Testimonials slider: Slick not loaded or element missing");
      return;
    }

    // Initialize Slick Slider
    $slider.slick({
      // === CORE SETTINGS ===

      // Desktop: Show 3 cards side by side
      slidesToShow: 3,
      slidesToScroll: 1,

      // Spacing between cards
      rows: 0, // Disable Slick's row feature

      // Autoplay
      autoplay: true,
      autoplaySpeed: 5000,
      pauseOnHover: true,
      pauseOnDotsHover: true,

      // Navigation
      arrows: false, // Clean look, dots only
      dots: true,

      // Animation
      fade: false, // Slide animation (not fade) for multi-slide
      cssEase: "ease-out",
      speed: 600,

      // Accessibility
      accessibility: true,
      ariaLabel: "Client Testimonials",

      // Center mode settings
      centerMode: false,
      centerPadding: "0px", // No peek effect needed with 3 full cards

      // Adaptive height
      adaptiveHeight: false, // Fixed height for consistent 3-col layout

      // Infinite loop (since we have 3 items showing 3, we need clones)
      infinite: true,

      // === RESPONSIVE BREAKPOINTS ===
      responsive: [
        // Tablet: Show 2 cards
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            speed: 500,
            autoplaySpeed: 4500,
            arrows: false,
            dots: true,
            adaptiveHeight: true,
          },
        },

        // Mobile: Show 1 card (full width)
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            speed: 400,
            autoplaySpeed: 4000,
            arrows: false,
            dots: true,
            adaptiveHeight: true,
            centerMode: true, // Slight peek effect on mobile
            centerPadding: "20px", // Show edge of next/prev card
          },
        },

        // Small mobile
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            arrows: false,
            centerMode: false,
            centerPadding: "0px",
          },
        },
      ],
    });

    console.log(
      "%c✓ Testimonials Slider Initialized (3-col desktop)",
      "color: #c7a36a; font-weight: bold;",
    );
  }

  // Initialize when ready
  if (typeof jQuery !== "undefined" && typeof $.fn.slick !== "undefined") {
    initTestimonialsSlider();
  } else {
    $(document).ready(function () {
      initTestimonialsSlider();
    });
  }
});

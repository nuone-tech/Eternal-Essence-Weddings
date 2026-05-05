/* ============================================
   ETERNAL ESSENCE WEDDINGS - JAVASCRIPT
   Complete production-ready script
   ============================================ */

/**
 * Wait for DOM to be fully loaded before executing
 */
document.addEventListener("DOMContentLoaded", function () {
  // ==========================================
  // ELEMENT REFERENCES (Global)
  // ==========================================
  const navbar = document.getElementById("navbar");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileCloseBtn = document.getElementById("mobileCloseBtn");
  const navMenu = document.getElementById("navMenu");
  const mobileOverlay = document.getElementById("mobileOverlay");
  const navLinks = document.querySelectorAll(".nav-link");

  // ==========================================
  // 1. SCROLL EFFECT: BLUR ON NAVBAR
  // Adds 'scrolled' class to navbar when user scrolls down
  // Triggers backdrop-blur effect defined in CSS
  // ==========================================

  const SCROLL_THRESHOLD = 50;

  function handleNavbarScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  // Attach scroll listener (passive for performance)
  window.addEventListener("scroll", handleNavbarScroll, { passive: true });

  // Run once on load (handles page refresh at scrolled position)
  handleNavbarScroll();

  // ==========================================
  // 2. MOBILE HAMBURGER MENU TOGGLE
  // Opens/closes mobile navigation panel
  // ==========================================

  function openMobileMenu() {
    hamburgerBtn.classList.add("active");
    hamburgerBtn.setAttribute("aria-expanded", "true");
    navMenu.classList.add("open");
    mobileOverlay.classList.add("visible");
    mobileOverlay.setAttribute("aria-hidden", "false");

    // Prevent body scrolling when menu is open
    document.body.style.overflow = "hidden";

    // Focus close button after animation completes
    setTimeout(function () {
      if (mobileCloseBtn) {
        mobileCloseBtn.focus();
      }
    }, 350);
  }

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

  function toggleMobileMenu() {
    if (navMenu.classList.contains("open")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  // Hamburger click handler
  hamburgerBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggleMobileMenu();
  });

  // Close button (X) click handler
  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      closeMobileMenu();
    });
  }

  // Close menu when clicking overlay
  mobileOverlay.addEventListener("click", closeMobileMenu);

  // ==========================================
  // 3. CLOSE MOBILE MENU ON NAV LINK CLICK
  // Auto-close when user navigates in mobile view
  // ==========================================

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navMenu.classList.contains("open")) {
        closeMobileMenu();
      }
    });
  });

  // ==========================================
  // 4. ACTIVE LINK TRACKING (Scroll Spy)
  // Highlights current section's nav link as user scrolls
  // Uses IntersectionObserver for performance
  // ==========================================

  function setupActiveLinkTracking() {
    const sections = document.querySelectorAll("section[id], [id]");

    if (sections.length === 0 || navLinks.length === 0) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute("id");

            // Remove active from all links
            navLinks.forEach(function (link) {
              link.classList.remove("active");
            });

            // Add active to matching link
            const activeLink = document.querySelector(
              '.nav-link[href="#' + sectionId + '"]',
            );
            if (activeLink) {
              activeLink.classList.add("active");
            }
          }
        });
      },
      {
        root: null,
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      },
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  setupActiveLinkTracking();

  // ==========================================
  // 5. KEYBOARD ACCESSIBILITY
  // Close mobile menu on Escape key press
  // ==========================================

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      // Close mobile menu if open
      if (navMenu && navMenu.classList.contains("open")) {
        closeMobileMenu();
      }

      // Close service modal if open
      var modal = document.getElementById("serviceModal");
      if (modal && !modal.hasAttribute("hidden")) {
        closeServiceModal();
      }
    }
  });

  // ==========================================
  // 6. WINDOW RESIZE HANDLER
  // Close mobile menu if user resizes to desktop width
  // ==========================================

  let resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (window.innerWidth > 768 && navMenu.classList.contains("open")) {
        closeMobileMenu();
      }
    }, 250);
  });

  // ==========================================
  // 7. AOS INITIALIZATION
  // Animate On Scroll library initialization
  // ==========================================

  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 50,
      disable: "mobile",
    });
  }

  // ==========================================
  // 8. HERO SECTION: SMOOTH SCROLL FOR CTAs
  // Enhanced smooth scroll behavior for hero buttons
  // ==========================================

  var heroCtaButtons = document.querySelectorAll(
    ".hero-cta-primary, .hero-cta-secondary",
  );

  heroCtaButtons.forEach(function (button) {
    button.addEventListener("click", function (e) {
      var href = this.getAttribute("href");

      if (href && href.startsWith("#")) {
        e.preventDefault();

        var targetElement = document.querySelector(href);

        if (targetElement) {
          var navbarHeight = navbar ? navbar.offsetHeight : 72;
          var targetPosition =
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

  // ==========================================
  // 9. ABOUT SECTION: PARALLAX EFFECT (Optional)
  // Subtle parallax movement on about image during scroll
  // ==========================================

  var aboutImage = document.querySelector(".about-image");

  if (aboutImage && window.innerWidth > 768) {
    window.addEventListener(
      "scroll",
      function () {
        var scrolled = window.scrollY;
        var aboutSection = document.getElementById("about");

        if (aboutSection) {
          var sectionTop = aboutSection.offsetTop;
          var distance = scrolled - sectionTop;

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
  // 10. SERVICES SECTION: MODAL FUNCTIONALITY
  // Expandable detail cards with overlay modal
  // ==========================================

  /**
   * Service data object for modal content
   * Keys match data-service attribute values on buttons
   */
  var serviceDetails = {
    photography: {
      icon: "fa-camera",
      title: "Wedding Photography",
      body:
        "<p>Our photography approach blends documentary-style candid moments with artfully composed portraits. We believe the best images come from genuine emotion, not forced poses.</p>" +
        "<p><strong>What's included:</strong></p>" +
        "<ul><li>Pre-wedding engagement session (2 hours)</li>" +
        "<li>Full-day wedding coverage (8-10 hours)</li>" +
        "<li>Second photographer available</li>" +
        "<li>Online gallery with 400+ high-res images</li>" +
        "<li>All images professionally edited</li>" +
        "<li>Print-ready files included</li>" +
        "<li>Beautiful USB presentation box</li></ul>" +
        "<p><strong>Packages start from LKR 175,000</strong></p>",
    },
    videography: {
      icon: "fa-video",
      title: "Cinematic Videography",
      body:
        "<p>In partnership with Pandora Weddings Films, we create cinematic wedding films that tell your unique love story with emotional depth and visual artistry.</p>" +
        "<p><strong>What's included:</strong></p>" +
        "<ul><li>Cinematic highlight film (3-5 minutes)</li>" +
        "<li>Full ceremony coverage edit</li>" +
        "<li>Aerial drone footage (where permitted)</li>" +
        "<li>Same-day teaser for reception playback</li>" +
        "<li>Raw footage available upon request</li>" +
        "<li>Digital delivery in 4K quality</li></ul>" +
        "<p><strong>Packages start from LKR 150,000</strong></p>",
    },
    makeup: {
      icon: "fa-sparkles",
      title: "Bridal Hair & Makeup",
      body:
        "<p>Our beauty team, led by acclaimed artists Madusha De Silva & Piyumi Wathsala, specializes in creating looks that enhance your natural beauty while reflecting your personal style.</p>" +
        "<p><strong>What's included:</strong></p>" +
        "<ul><li>Complimentary trial session</li>" +
        "<li>On-location service at your venue</li>" +
        "<li>Bridal party packages (up to 6 people)</li>" +
        "<li>Natural, glam, or traditional Kandyan styles</li>" +
        "<li>Premium product usage</li>" +
        "<li>Touch-up kit provided</li></ul>" +
        "<p><strong>Packages start from LKR 45,000</strong></p>",
    },
    floral: {
      icon: "fa-seedling",
      title: "Bespoke Floral Design",
      body:
        "<p>From romantic garden bouquets to grand ceremonial arches, our floral designers craft arrangements that bring your wedding vision to life using the finest seasonal blooms.</p>" +
        "<p><strong>What's included:</strong></p>" +
        "<ul><li>Personalized consultation & mood board</li>" +
        "<li>Bridal bouquet & groom's boutonniere</li>" +
        "<li>Ceremony floral installation</li>" +
        "<li>Reception table centrepieces</li>" +
        "<li>Sustainable & locally-sourced flowers</li>" +
        "<li>Full setup, styling & breakdown service</li></ul>" +
        "<p><strong>Packages start from LKR 85,000</strong></p>",
    },
  };

  // Modal DOM references
  var serviceModal = document.getElementById("serviceModal");
  var modalCloseBtn = document.getElementById("modalCloseBtn");
  var modalIcon = document.getElementById("modalIcon");
  var modalTitle = document.getElementById("modalTitle");
  var modalBody = document.getElementById("modalBody");
  var expandButtons = document.querySelectorAll(".card-expand-btn");

  /**
   * Open service detail modal
   * @param {string} serviceKey - Key from serviceDetails object
   */
  function openServiceModal(serviceKey) {
    var data = serviceDetails[serviceKey];
    if (!data || !serviceModal) return;

    // Populate content
    modalIcon.innerHTML =
      '<i class="fa-solid ' + data.icon + '" aria-hidden="true"></i>';
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.body;

    // Show modal
    serviceModal.removeAttribute("hidden");

    requestAnimationFrame(function () {
      serviceModal.classList.add("visible");
    });

    // Prevent body scroll
    document.body.style.overflow = "hidden";

    // Focus close button
    setTimeout(function () {
      if (modalCloseBtn) modalCloseBtn.focus();
    }, 100);
  }

  /**
   * Close service detail modal
   */
  function closeServiceModal() {
    if (!serviceModal) return;

    serviceModal.classList.remove("visible");

    setTimeout(function () {
      serviceModal.setAttribute("hidden", "");
      document.body.style.overflow = "";
    }, 300);
  }

  // Attach handlers to "Learn More" buttons
  expandButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = this.getAttribute("data-service");
      openServiceModal(key);
    });
  });

  // Close button handler
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeServiceModal);
  }

  // Close on overlay click
  if (serviceModal) {
    serviceModal.addEventListener("click", function (e) {
      if (e.target === serviceModal) {
        closeServiceModal();
      }
    });
  }

  // ==========================================
  // 11. PORTFOLIO SECTION: SLICK SLIDER
  // Full-width carousel with autoplay & navigation
  // ==========================================

  function initPortfolioSlider() {
    var $slider = $("#portfolioSlider");
    var $prevBtn = $("#portfolioPrev");
    var $nextBtn = $("#portfolioNext");

    // Guard check
    if (!$slider.length) {
      console.warn("Portfolio slider: Element not found");
      return;
    }

    // Check if jQuery/Slick available
    if (typeof $().slick !== "function") {
      console.warn(
        "Portfolio slider: Slick not available, showing static content",
      );
      $slider.addClass("is-ready").css({ opacity: 1, visibility: "visible" });
      return;
    }

    try {
      $slider.slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4500,
        pauseOnHover: true,
        arrows: true,
        prevArrow: $prevBtn,
        nextArrow: $nextBtn,
        dots: true,
        fade: true,
        cssEase: "ease-in-out",
        speed: 800,
        lazyLoad: "progressive",
        accessibility: true,
        ariaLabel: "Wedding Portfolio Gallery",
        responsive: [
          {
            breakpoint: 768,
            settings: {
              fade: false,
              speed: 400,
              autoplaySpeed: 3500,
              arrows: false,
              dots: true,
              adaptiveHeight: true,
            },
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              dots: true,
              arrows: false,
            },
          },
        ],
      });

      console.log(
        "%c✓ Portfolio Slider Initialized",
        "color: #c7a36a; font-weight: bold;",
      );
    } catch (err) {
      console.error("Portfolio slider error:", err);
      $slider.addClass("is-ready").css({ opacity: 1, visibility: "visible" });
    }
  }

  // ==========================================
  // 12. TESTIMONIALS SECTION: SLICK SLIDER
  // 3 cards desktop, 2 tablet, 1 mobile
  // ==========================================

  function initTestimonialsSlider() {
    var $slider = $("#testimonialsSlider");

    // Guard check
    if (!$slider.length) {
      console.warn("Testimonials slider: Element not found");
      return;
    }

    // Show immediately as fallback (will be hidden again by slick if it works)
    $slider.css({ opacity: 0 });

    // Check if jQuery/Slick available
    if (typeof $().slick !== "function") {
      console.warn(
        "Testimonials slider: Slick not available, showing static grid",
      );
      $slider.addClass("is-ready").css({ opacity: 1, visibility: "visible" });
      return;
    }

    try {
      $slider.slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        rows: 0,
        autoplay: true,
        autoplaySpeed: 5000,
        pauseOnHover: true,
        pauseOnDotsHover: true,
        arrows: false,
        dots: true,
        fade: false,
        cssEase: "ease-out",
        speed: 600,
        accessibility: true,
        ariaLabel: "Client Testimonials",
        centerMode: false,
        centerPadding: "0px",
        adaptiveHeight: false,
        infinite: true,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
              speed: 500,
              autoplaySpeed: 4500,
              adaptiveHeight: true,
            },
          },
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              speed: 400,
              autoplaySpeed: 4000,
              centerMode: true,
              centerPadding: "20px",
            },
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              centerMode: false,
              centerPadding: "0px",
            },
          },
        ],
      });

      console.log(
        "%c✓ Testimonials Slider Initialized",
        "color: #c7a36a; font-weight: bold;",
      );
    } catch (err) {
      console.error("Testimonials slider error:", err);
      $slider.addClass("is-ready").css({ opacity: 1, visibility: "visible" });
    }
  }

  // ==========================================
  // SLIDER INITIALIZATION SEQUENCE
  // Ensures proper load order with fallbacks
  // ==========================================

  function initializeAllSliders() {
    // Small delay to ensure DOM + CDN scripts are ready
    setTimeout(function () {
      initPortfolioSlider();
      initTestimonialsSlider();
    }, 100);

    // Fallback: Force show after 3 seconds if still hidden
    setTimeout(function () {
      $(".testimonials-slider, .portfolio-slider").each(function () {
        if (!$(this).hasClass("slick-initialized")) {
          $(this)
            .addClass("is-ready")
            .css({ opacity: 1, visibility: "visible" });
          console.log("%c⚠️ Slider fallback activated", "color: #f39c12;");
        }
      });
    }, 3000);
  }

  // Initialize based on jQuery availability
  if (typeof jQuery !== "undefined") {
    initializeAllSliders();
  } else {
    // Wait for jQuery to load
    document.addEventListener("DOMContentLoaded", function () {
      // Try again after DOM ready
      if (typeof jQuery !== "undefined") {
        initializeAllSliders();
      } else {
        // Final fallback: wait for window load
        window.addEventListener("load", initializeAllSliders);
      }
    });
  }

  // ==========================================
  // 13. CONTACT SECTION: LINK TRACKING
  // Handles phone/whatsapp/email card clicks
  // (Info-only layout, no form validation needed)
  // ==========================================

  var contactCards = document.querySelectorAll(".contact-card");

  contactCards.forEach(function (card) {
    card.addEventListener("click", function () {
      var label = this.querySelector(".card-label");
      var text = label ? label.textContent : "Contact";
      console.log("%c📞 Contact action:", "color: #c7a36a;", text);
    });
  });

  console.log(
    "%c✓ Contact Section Initialized",
    "color: #c7a36a; font-weight: bold;",
  );

  // ==========================================
  // 14. FOOTER: SMOOTH SCROLL FOR ANCHOR LINKS
  // Handles footer navigation links
  // ==========================================

  var footerLinks = document.querySelectorAll(".footer-link");

  footerLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var href = this.getAttribute("href");

      if (href && href.startsWith("#")) {
        e.preventDefault();

        var targetElement = document.querySelector(href);

        if (targetElement) {
          var navbarEl = document.getElementById("navbar");
          var navbarHeight = navbarEl ? navbarEl.offsetHeight : 72;
          var targetPosition =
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

  console.log("%c✓ Footer Initialized", "color: #c7a36a; font-weight: bold;");
  console.log(
    "%c🎉 All sections complete!",
    "color: #27ae60; font-weight: bold; font-size: 14px;",
  );
}); // END: DOMContentLoaded

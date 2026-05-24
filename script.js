document.addEventListener("DOMContentLoaded", () => {
  const inquiryForm = document.querySelector(".inquiry-form");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const navCollapse = document.querySelector(".navbar-collapse");
  const heroSlidesRoot = document.querySelector(".hero-slides");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pageSections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      if (!id || !id.startsWith("#")) {
        return null;
      }

      const section = document.querySelector(id);
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  const aboutCounters = document.querySelectorAll(".about-premium-section [data-count]");
  aboutCounters.forEach((counter) => {
    const target = Number.parseInt(counter.getAttribute("data-count") || "0", 10);
    if (Number.isNaN(target) || target <= 0) {
      counter.textContent = "0+";
      return;
    }

    let count = 0;
    const interval = window.setInterval(() => {
      count += 1;
      counter.textContent = `${count}+`;
      if (count >= target) {
        window.clearInterval(interval);
      }
    }, 30);
  });

  const heroSlides = [
    {
      accentClass: "accent-meat",
      image: "assets/almina-hero-slider.png",
      badgeClass: "",
      badgeIcon: "fa-solid fa-cow",
      badgeText: "Frozen Meat",
      buttonClass: "",
      headingTag: "h1",
    },
    {
      accentClass: "accent-fish",
      image: "assets/almina-hero-fish.png",
      badgeClass: "hero-badge-blue",
      badgeIcon: "fa-solid fa-fish",
      badgeText: "Frozen Fish",
      buttonClass: "hero-blue-btn",
      headingTag: "h2",
    },
    {
      accentClass: "accent-chicken",
      image: "assets/almina-hero-chicken.png",
      badgeClass: "hero-badge-yellow",
      badgeIcon: "fa-solid fa-drumstick-bite",
      badgeText: "Frozen Chicken",
      buttonClass: "hero-yellow-btn",
      headingTag: "h2",
    },
  ];

  if (heroSlidesRoot) {
    const featuresMarkup = `
      <div class="hero-feature-bar">
        <div class="feature-item">
          <i class="fa-solid fa-snowflake"></i>
          <div>
            <strong>-18&deg;C</strong>
            <span>Cold Chain</span>
          </div>
        </div>

        <div class="feature-item">
          <i class="fa-solid fa-globe"></i>
          <div>
            <strong>Global</strong>
            <span>Sourcing</span>
          </div>
        </div>

        <div class="feature-item">
          <i class="fa-solid fa-cube"></i>
          <div>
            <strong>Bulk Supply</strong>
            <span>&amp; Wholesale</span>
          </div>
        </div>

        <div class="feature-item">
          <i class="fa-solid fa-shield-halved"></i>
          <div>
            <strong>Quality</strong>
            <span>Guaranteed</span>
          </div>
        </div>
      </div>
    `;

    heroSlidesRoot.innerHTML = heroSlides
      .map((slide) => {
        const badgeClass = slide.badgeClass ? ` ${slide.badgeClass}` : "";
        const buttonClass = slide.buttonClass ? ` ${slide.buttonClass}` : "";

        return `
          <div class="swiper-slide hero-slide ${slide.accentClass}">
            <div class="hero-visual-layer" style="background-image: url('${slide.image}');"></div>
            <div class="hero-overlay"></div>
            <div class="container hero-inner">
              <div class="hero-content">
                <span class="hero-badge${badgeClass}"><i class="${slide.badgeIcon} me-2" aria-hidden="true"></i> ${slide.badgeText}</span>
                <div class="hero-overline">Global Importer &amp; Wholesaler</div>
                <${slide.headingTag} class="hero-title">
                  <span class="hero-title-line">PREMIUM FROZEN FOOD</span>
                </${slide.headingTag}>
                <p class="hero-text">
                  Sourcing the finest quality from trusted global suppliers.<br>
                  Delivering excellence in every shipment.
                </p>
                ${featuresMarkup}
                <div class="hero-actions">
                  <a class="btn btn-danger-hero${buttonClass}" href="#contact">CONTACT US <i class="bi bi-chat-dots ms-2"></i></a>
                  <a class="btn btn-outline-hero" href="#contact">B2B INQUERY <i class="bi bi-briefcase ms-2"></i></a>
                </div>
              </div>

              <article class="hero-world-card" aria-label="Sourcing businesses worldwide">
                <div class="hero-world-inner">
                  <div class="hero-world-top-row">
                    <div class="hero-world-icon-wrap" aria-hidden="true">
                      <span class="hero-world-dots"></span>
                      <span class="hero-world-icon">
                        <svg class="hero-world-globe" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="24" cy="24" r="16.5" stroke="currentColor" stroke-width="3.6"></circle>
                          <path d="M8 24H40" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"></path>
                          <path d="M24 7.5C18.8 12.3 16 18 16 24C16 30 18.8 35.7 24 40.5" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"></path>
                          <path d="M24 7.5C29.2 12.3 32 18 32 24C32 30 29.2 35.7 24 40.5" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"></path>
                        </svg>
                      </span>
                    </div>
                    <p class="hero-world-title">
                      <span class="hero-world-title-accent">Sourcing</span>
                      <span>Businesses</span>
                      <span>Worldwide</span>
                    </p>
                  </div>
                  <span class="hero-world-divider" aria-hidden="true"></span>
                  <div class="hero-world-value">
                    <span class="hero-world-count" data-target="50">0</span><span class="hero-world-plus">+</span>
                  </div>
                  <span class="hero-world-badge"><i class="bi bi-check2-circle"></i> Active Countries</span>
                </div>
              </article>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const animateWorldCounter = (card) => {
    if (!card) {
      return;
    }

    const countEl = card.querySelector(".hero-world-count");
    if (!countEl || countEl.dataset.animating === "true") {
      return;
    }

    const target = Number.parseInt(countEl.dataset.target || "50", 10);
    if (Number.isNaN(target) || target <= 0) {
      countEl.textContent = "0";
      return;
    }

    if (reducedMotion) {
      countEl.textContent = String(target);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    countEl.dataset.animating = "true";
    countEl.textContent = "0";

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      countEl.textContent = String(Math.round(target * eased));

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        countEl.textContent = String(target);
        countEl.dataset.animating = "false";
      }
    };

    window.requestAnimationFrame(tick);
  };

  const triggerActiveWorldCounter = () => {
    const activeCard = document.querySelector(".hero-swiper .swiper-slide-active .hero-world-card");
    animateWorldCounter(activeCard);
  };

  if (typeof Swiper !== "undefined") {
    new Swiper(".hero-swiper", {
      effect: "fade",
      fadeEffect: {
        crossFade: true,
      },
      speed: 850,
      loop: true,
      autoplay: reducedMotion
        ? false
        : {
            delay: 5200,
            disableOnInteraction: false,
          },
      navigation: {
        nextEl: ".hero-swiper .swiper-button-next",
        prevEl: ".hero-swiper .swiper-button-prev",
      },
      pagination: {
        el: ".hero-swiper .swiper-pagination",
        clickable: true,
      },
      on: {
        init() {
          triggerActiveWorldCounter();
        },
        slideChangeTransitionStart() {
          triggerActiveWorldCounter();
        },
      },
    });
  } else {
    triggerActiveWorldCounter();
  }

  const companiesCarousel = document.querySelector("[data-companies-carousel]");
  if (companiesCarousel) {
    const companiesSection = companiesCarousel.closest(".group-companies-section") || document;
    const track = companiesCarousel.querySelector(".companies-track");
    const slides = Array.from(companiesCarousel.querySelectorAll(".company-slide"));
    const prevBtn = companiesCarousel.querySelector(".companies-arrow.prev");
    const nextBtn = companiesCarousel.querySelector(".companies-arrow.next");
    const dotsWrap = companiesSection.querySelector(".companies-dots");

    if (!track || !slides.length || !prevBtn || !nextBtn) {
      return;
    }

    let visibleSlides = 5;
    let activeIndex = 0;
    let autoplayTimer = null;
    let resizeTimer = null;

    const getVisibleSlides = () => {
      if (window.innerWidth <= 767.98) {
        return 1;
      }
      if (window.innerWidth <= 991.98) {
        return 3;
      }
      return 5;
    };

    const getMaxIndex = () => Math.max(0, slides.length - visibleSlides);

    const getStepWidth = () => {
      if (!slides.length) {
        return 0;
      }
      const firstSlideWidth = slides[0].getBoundingClientRect().width;
      const trackStyles = window.getComputedStyle(track);
      const gapValue = parseFloat(trackStyles.columnGap || trackStyles.gap || "0");
      return firstSlideWidth + gapValue;
    };

    const updateControls = () => {
      const disabled = getMaxIndex() === 0;
      prevBtn.disabled = disabled;
      nextBtn.disabled = disabled;
    };

    const markActiveDot = () => {
      if (!dotsWrap) {
        return;
      }
      const dots = Array.from(dotsWrap.querySelectorAll("button"));
      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === activeIndex);
      });
    };

    const applyTransform = (animate = true) => {
      if (!track) {
        return;
      }
      if (!animate) {
        track.style.transitionDuration = "0ms";
      }
      track.style.transform = `translate3d(${-activeIndex * getStepWidth()}px, 0, 0)`;
      if (!animate) {
        window.requestAnimationFrame(() => {
          track.style.transitionDuration = "";
        });
      }
      updateControls();
      markActiveDot();
    };

    const renderDots = () => {
      if (!dotsWrap) {
        return;
      }
      const dotsCount = getMaxIndex() + 1;
      dotsWrap.innerHTML = "";
      for (let i = 0; i < dotsCount; i += 1) {
        const dotBtn = document.createElement("button");
        dotBtn.type = "button";
        dotBtn.setAttribute("aria-label", `Go to company slide ${i + 1}`);
        dotBtn.dataset.index = String(i);
        dotsWrap.appendChild(dotBtn);
      }
      markActiveDot();
    };

    const goToIndex = (nextIndex, animate = true) => {
      const max = getMaxIndex();
      if (nextIndex < 0) {
        activeIndex = max;
      } else if (nextIndex > max) {
        activeIndex = 0;
      } else {
        activeIndex = nextIndex;
      }
      applyTransform(animate);
    };

    const stopAutoplay = () => {
      if (autoplayTimer) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (reducedMotion || getMaxIndex() === 0) {
        return;
      }
      autoplayTimer = window.setInterval(() => {
        goToIndex(activeIndex + 1, true);
      }, 3000);
    };

    prevBtn.addEventListener("click", () => goToIndex(activeIndex - 1, true));
    nextBtn.addEventListener("click", () => goToIndex(activeIndex + 1, true));

    if (dotsWrap) {
      dotsWrap.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLButtonElement)) {
          return;
        }
        const index = Number.parseInt(target.dataset.index || "0", 10);
        if (Number.isNaN(index)) {
          return;
        }
        goToIndex(index, true);
      });
    }

    companiesCarousel.addEventListener("mouseenter", stopAutoplay);
    companiesCarousel.addEventListener("mouseleave", startAutoplay);
    companiesCarousel.addEventListener("focusin", stopAutoplay);
    companiesCarousel.addEventListener("focusout", () => {
      if (!companiesCarousel.contains(document.activeElement)) {
        startAutoplay();
      }
    });

    const handleResize = () => {
      visibleSlides = getVisibleSlides();
      activeIndex = Math.min(activeIndex, getMaxIndex());
      renderDots();
      applyTransform(false);
      startAutoplay();
    };

    visibleSlides = getVisibleSlides();
    renderDots();
    applyTransform(false);
    startAutoplay();

    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(handleResize, 130);
    });
  }

  const fadeUpItems = Array.from(document.querySelectorAll(".fade-up-on-scroll"));
  if (fadeUpItems.length) {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      fadeUpItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const fadeObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.22,
          rootMargin: "0px 0px -8% 0px",
        }
      );

      fadeUpItems.forEach((item) => fadeObserver.observe(item));
    }
  }

  function setActiveLink() {
    const scrollPoint = window.scrollY + 140;
    let currentId = "#top";

    for (const item of pageSections) {
      if (item.section.offsetTop <= scrollPoint) {
        currentId = `#${item.section.id}`;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === currentId);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show")) {
        const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        collapseInstance.hide();
      }
    });
  });

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const submitButton = inquiryForm.querySelector("button[type='submit']");
      const existingMessage = inquiryForm.querySelector(".form-feedback");
      const companyField = inquiryForm.querySelector("input[placeholder='Company Name']");
      const contactField = inquiryForm.querySelector("input[placeholder='Contact Person']");
      const emailField = inquiryForm.querySelector("input[type='email']");

      if (existingMessage) {
        existingMessage.remove();
      }

      if (!companyField.value.trim() || !contactField.value.trim() || !emailField.value.trim()) {
        const errorMessage = document.createElement("p");
        errorMessage.className = "form-feedback form-feedback-error";
        errorMessage.textContent = "Please complete company name, contact person, and email before submitting.";
        inquiryForm.appendChild(errorMessage);
        return;
      }

      submitButton.disabled = true;
      submitButton.innerHTML = "Inquiry Sent <i class='bi bi-check2 ms-2'></i>";

      const successMessage = document.createElement("p");
      successMessage.className = "form-feedback form-feedback-success";
      successMessage.textContent = "Your inquiry has been prepared. Connect this form to your backend or email handler to receive live submissions.";
      inquiryForm.appendChild(successMessage);

      inquiryForm.reset();

      window.setTimeout(() => {
        submitButton.disabled = false;
        submitButton.innerHTML = "Submit Inquiry <i class='bi bi-arrow-right ms-2'></i>";
      }, 2400);
    });
  }

  setActiveLink();
  window.addEventListener("scroll", setActiveLink, { passive: true });
});

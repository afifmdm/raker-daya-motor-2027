/**
 * Raker Daya Motor 2027 — Unstoppable Growing
 * Modern Vanilla JS (No jQuery) + GSAP ScrollTrigger + GLightbox
 */

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initCountdown2027();
  initStickyHeaderAndScrollSpy();
  initScrollTopProgress();
  initAgendaFilter();
  initLightbox();
  initAnimations();
  initMobileNavAutoClose();
});

/* ==========================================================================
   1. PRELOADER (Fast & Smooth)
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  const hidePreloader = () => {
    preloader.classList.add("is-hidden");
    document.body.classList.remove("preloader-site");
  };

  if (document.readyState === "complete") {
    setTimeout(hidePreloader, 350);
  } else {
    window.addEventListener("load", () => setTimeout(hidePreloader, 400));
    // Fallback safety timeout so preloader never hangs
    setTimeout(hidePreloader, 1800);
  }
}

/* ==========================================================================
   2. COUNTDOWN TIMER — 10 JANUARI 2027, 12:00:00 WIB (UTC+7)
   ========================================================================== */
function initCountdown2027() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  const statusEl = document.getElementById("countdown-status");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  // Event start & end in ISO-8601 with explicit WIB (+07:00) offset
  const eventStart = new Date("2027-01-10T12:00:00+07:00").getTime();
  const eventEnd = new Date("2027-01-13T14:00:00+07:00").getTime();

  const pad = (n) => String(n).padStart(2, "0");

  const updateTimer = () => {
    const now = Date.now();
    const diff = eventStart - now;

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";

      if (statusEl) {
        statusEl.classList.remove("d-none");
        statusEl.textContent =
          now <= eventEnd
            ? "Rapat Kerja Daya Motor 2027 sedang berlangsung!"
            : "Terima kasih atas partisipasi seluruh Champions di Raker 2027!";
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  };

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* ==========================================================================
   3. STICKY HEADER & SCROLL-SPY NAVIGATION
   ========================================================================== */
function initStickyHeaderAndScrollSpy() {
  const header = document.getElementById("mainHeader");
  const navLinks = document.querySelectorAll("#navMenu .nav-link-custom");
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    const scrollY = window.scrollY;

    // Header glass transition
    if (header) {
      if (scrollY > 50) {
        header.classList.add("header-scrolled");
        header.classList.remove("header-transparent");
      } else {
        header.classList.add("header-transparent");
        header.classList.remove("header-scrolled");
      }
    }

    // Active section scroll-spy
    const offset = scrollY + 140;
    let activeId = "home";
    for (const sec of sections) {
      if (sec.offsetTop <= offset) {
        activeId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", targetId === activeId);
    });
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ==========================================================================
   4. SCROLL TO TOP PROGRESS RING
   ========================================================================== */
function initScrollTopProgress() {
  const btn = document.getElementById("scrollTopBtn");
  if (!btn) return;

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

    btn.style.setProperty("--progress", `${ratio * 360}deg`);
    btn.classList.toggle("show", scrollTop > 220);
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==========================================================================
   5. INTERACTIVE AGENDA DAY FILTER
   ========================================================================== */
function initAgendaFilter() {
  const tabs = document.querySelectorAll(".agenda-tab");
  const dayCards = document.querySelectorAll(".agenda-day-card");
  if (!tabs.length || !dayCards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selectedDay = tab.dataset.day;

      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });

      dayCards.forEach((card) => {
        const matches =
          selectedDay === "all" || card.dataset.dayGroup === selectedDay;
        card.classList.toggle("is-hidden", !matches);

        if (matches && typeof gsap !== "undefined") {
          gsap.fromTo(
            card,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform" }
          );
        }
      });

      // Refresh ScrollTrigger positions after height changes
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    });
  });
}

/* ==========================================================================
   6. GLIGHTBOX FOR DRESSCODE GALLERY
   ========================================================================== */
function initLightbox() {
  if (typeof GLightbox === "undefined") return;
  GLightbox({
    selector: ".glightbox",
    touchNavigation: true,
    loop: true,
    closeButton: true,
    zoomable: true,
  });
}

/* ==========================================================================
   7. GSAP + SCROLLTRIGGER ANIMATIONS
   ========================================================================== */
function initAnimations() {
  if (typeof gsap === "undefined") return;

  // Respect user reduced-motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero entrance stagger
  gsap.from(".hero-animate", {
    y: 26,
    opacity: 0,
    duration: 0.75,
    stagger: 0.1,
    ease: "power3.out",
    delay: 0.25,
    clearProps: "transform,opacity",
  });

  // Scroll-reveal elements
  if (typeof ScrollTrigger !== "undefined") {
    document.querySelectorAll(".reveal-up").forEach((el) => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });
  }
}

/* ==========================================================================
   8. AUTO-CLOSE MOBILE NAVBAR ON LINK CLICK
   ========================================================================== */
function initMobileNavAutoClose() {
  const navMenu = document.getElementById("navMenu");
  if (!navMenu || typeof bootstrap === "undefined") return;

  navMenu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navMenu);
        bsCollapse.hide();
      }
    });
  });
}

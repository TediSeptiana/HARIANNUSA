/**
 * Native Motion & Interaction Manager
 */
const MotionSystem = {
  init() {
    this.setupScrollObserver();
    this.setupHeaderScroll();
  },

  /**
   * Scroll Reveal via IntersectionObserver
   */
  setupScrollObserver() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document
        .querySelectorAll(".reveal-on-scroll")
        .forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    document
      .querySelectorAll(".reveal-on-scroll")
      .forEach((el) => observer.observe(el));
  },

  /**
   * Header Transformation on Scroll
   */
  setupHeaderScroll() {
    const header = document.querySelector(".editorial-header");
    if (!header) return;

    let lastScroll = 0;
    window.addEventListener(
      "scroll",
      () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) {
          header.classList.add("header-scrolled");
        } else {
          header.classList.remove("header-scrolled");
        }
        lastScroll = currentScroll;
      },
      { passive: true },
    );
  },

  /**
   * View Transition Navigation Helper
   */
  navigateWithTransition(url) {
    if (!document.startViewTransition) {
      window.location.href = url;
      return;
    }

    document.startViewTransition(() => {
      window.location.href = url;
    });
  },
};

document.addEventListener("DOMContentLoaded", () => MotionSystem.init());

/*
  NovaSaaS — Frontend JavaScript
  File: script.js

  Features implemented:
  1) Mobile navigation menu
  2) FAQ accordion
  3) Smooth scrolling for nav links
  4) Scroll-to-top button
  5) Contact form validation
  6) Active nav highlighting while scrolling

  Beginner-friendly notes:
  - We use querySelector to find HTML elements.
  - We attach event listeners (click/submit/scroll) for interactions.
  - We keep logic in small functions.
*/

(function () {
  "use strict";

  // ===============
  // Helpers
  // ===============
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  // Smooth scroll with good behavior
  function smoothScrollTo(targetEl) {
    if (!targetEl) return;
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ===============
  // 1) Mobile navigation menu
  // ===============
  function initMobileNav() {
    const toggleBtn = $("[data-nav-toggle]");
    const nav = $("[data-nav]");
    const navLinks = $$("[data-nav-link]");

    if (!toggleBtn || !nav) return;

    function setOpen(isOpen) {
      nav.dataset.open = String(isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    }

    // Default close
    setOpen(false);

    toggleBtn.addEventListener("click", () => {
      const isOpen = nav.dataset.open === "true";
      setOpen(!isOpen);
    });

    // Close menu after clicking a link (mobile usability)
    navLinks.forEach((a) => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href") || "";
        if (href.startsWith("#")) {
          e.preventDefault();
          const target = document.querySelector(href);
          smoothScrollTo(target);
          setOpen(false);
        }
      });
    });
  }

  // ===============
  // 2) FAQ accordion
  // ===============
  function initAccordion() {
    const accordion = $("[data-accordion]");
    if (!accordion) return;

    const items = $$('[data-accordion-item]', accordion);

    items.forEach((item) => {
      const trigger = $("[data-accordion-trigger]", item);
      const panel = $(".accordion-panel", item);

      if (!trigger || !panel) return;

      trigger.addEventListener("click", () => {
        const isOpen = item.dataset.open === "true";

        // Close all items (premium UX: one open at a time)
        items.forEach((other) => {
          other.dataset.open = "false";
          const otherTrigger = $("[data-accordion-trigger]", other);
          const otherPanel = $(".accordion-panel", other);
          if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.setAttribute("aria-hidden", "true");
        });

        // Toggle clicked item
        if (!isOpen) {
          item.dataset.open = "true";
          trigger.setAttribute("aria-expanded", "true");
          panel.setAttribute("aria-hidden", "false");
        }
      });

      // Ensure initial state
      item.dataset.open = "false";
    });
  }

  // ===============
  // 3) Smooth scrolling (extra safety for any anchor)
  // ===============
  function initSmoothScrolling() {
    // Smooth for any internal # link
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;

      const href = a.getAttribute("href") || "";
      if (!href.startsWith("#")) return;

      const target = document.querySelector(href);
      if (!target) return;

      // prevent jump
      e.preventDefault();
      smoothScrollTo(target);
    });
  }

  // ===============
  // 4) Scroll-to-top button
  // ===============
  function initScrollTop() {
    const btn = $("[data-scroll-top]");
    if (!btn) return;

    function onScroll() {
      const show = window.scrollY > 500;
      btn.classList.toggle("is-visible", show);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ===============
  // 5) Contact form validation
  // ===============
  function isValidEmail(email) {
    // Simple beginner-friendly email check
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setFieldError(inputId, message) {
    const errorEl = $(`[data-error-for="${inputId}"]`);
    if (!errorEl) return;
    errorEl.textContent = message || "";
  }

  function clearErrors() {
    ["fullName", "email", "company", "message"].forEach((id) => setFieldError(id, ""));
    const note = $("#formNote");
    if (note) note.textContent = "";
  }

  function initContactValidation() {
    const form = $("#contactForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();

      const fullName = $("#fullName", form);
      const email = $("#email", form);
      const company = $("#company", form);
      const message = $("#message", form);

      let ok = true;

      if (!fullName.value.trim()) {
        ok = false;
        setFieldError("fullName", "Please enter your full name.");
      }

      if (!email.value.trim()) {
        ok = false;
        setFieldError("email", "Please enter your email.");
      } else if (!isValidEmail(email.value.trim())) {
        ok = false;
        setFieldError("email", "Please enter a valid email address.");
      }

      if (!company.value.trim()) {
        ok = false;
        setFieldError("company", "Please enter your company name.");
      }

      if (!message.value.trim()) {
        ok = false;
        setFieldError("message", "Please write a short message.");
      }

      const note = $("#formNote");
      if (note) {
        note.textContent = ok
          ? "Thanks! Your message is ready to send (demo only)."
          : "Please fix the errors above and try again.";
      }

      if (ok) {
        // Demo-only: we don't actually send to a server.
        form.reset();
      }
    });
  }

  // ===============
  // 6) Active navigation highlighting while scrolling
  //    We use IntersectionObserver for better performance.
  // ===============
  function initActiveNav() {
    const navLinks = $$('[data-nav-link]');
    if (!navLinks.length) return;

    // Map link -> target section id
    const linkToSection = navLinks
      .map((a) => {
        const href = a.getAttribute("href") || "";
        const id = href.startsWith("#") ? href.slice(1) : null;
        return id ? { a, id } : null;
      })
      .filter(Boolean);

    const targets = linkToSection
      .map((x) => document.getElementById(x.id))
      .filter(Boolean);

    if (!targets.length) return;

    const headerOffset = 80;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the most visible intersecting section
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];

        if (!visible) return;

        const visibleId = visible.target.id;

        navLinks.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === `#${visibleId}`);
        });
      },
      {
        // Trigger when section is in middle of screen
        root: null,
        rootMargin: `-${headerOffset}px 0px -60% 0px`,
        threshold: [0.05, 0.15, 0.3],
      }
    );

    targets.forEach((t) => observer.observe(t));
  }

  // ===============
  // Reveal animation helper
  // ===============
  function initRevealOnScroll() {
    const items = $$('[data-reveal]');
    if (!items.length) return;

    // IntersectionObserver reveals elements when they enter view
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.reveal = "true";
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    // start hidden (CSS uses opacity 0 by default for preview-card; others will just animate)
    items.forEach((el) => {
      // For preview-card we already use data-reveal in CSS.
      // For other sections, simply observe.
      obs.observe(el);
    });
  }

  // ===============
  // Initial page setup
  // ===============
  function initYear() {
    const yearEl = $("#year");
    if (!yearEl) return;
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Newsletter (simple demo, with basic validation)
  function initNewsletter() {
    const form = $("#newsletterForm");
    if (!form) return;

    const note = $("[data-newsletter-note]");
    const input = $("#newsletterEmail", form);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!input.value.trim()) {
        if (note) note.textContent = "Please enter your email.";
        return;
      }
      if (!isValidEmail(input.value.trim())) {
        if (note) note.textContent = "Please enter a valid email.";
        return;
      }

      if (note) note.textContent = "Subscribed! (Demo only)";
      form.reset();
    });
  }

  // ===============
  // Run all initializers
  // ===============
  function init() {
    initMobileNav();
    initAccordion();
    initSmoothScrolling();
    initScrollTop();
    initContactValidation();
    initActiveNav();
    initRevealOnScroll();
    initYear();
    initNewsletter();
  }

  // Wait for DOM
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();


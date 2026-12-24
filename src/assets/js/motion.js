/**
 * Tech Deutsch 2.1 — Accessible Scroll Reveal & Stat Counters
 */
(function () {
  'use strict';

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('td-motion');

  const SELECTORS = [
    '.td-hero__copy > *',
    '.td-hero__visual',
    '.td-stat',
    '.td-pill-badge',
    '.td-about-media',
    '.td-about-copy > *',
    '.td-why-card',
    '.td-course-card',
    '.td-service-item',
    '.td-experience-card',
    '.td-testimonial-card',
    '.td-prompt-widget',
    '.td-faq-grid details',
    '.td-register-card',
    '.td-detail-box',
    '.td-purpose-card',
    '.td-value-card',
    '.td-region-card',
    '.td-article-card',
  ];

  function collect() {
    const found = [];
    SELECTORS.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (node, index) {
        if (node.hasAttribute('data-td-reveal')) return;
        node.setAttribute('data-td-reveal', '');
        node.style.setProperty('--td-delay', Math.min(index, 6) * 70 + 'ms');
        found.push(node);
      });
    });
    return found;
  }

  function reveal(node) {
    node.setAttribute('data-td-reveal', 'in');
  }

  function startReveals() {
    const targets = collect();
    if (!targets.length) return;
    if (REDUCED || !('IntersectionObserver' in window)) {
      targets.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          reveal(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );

    targets.forEach(function (node) {
      const box = node.getBoundingClientRect();
      if (box.top < window.innerHeight * 0.94) {
        reveal(node);
        return;
      }
      observer.observe(node);
    });

    // Fast-scroll / anchor-jump safety net (mirrors DKW deepest-scroll sweep)
    let deepest = 0;
    let queued = false;
    function sweep() {
      deepest = Math.max(deepest, window.pageYOffset + window.innerHeight);
      targets.forEach(function (node) {
        if (node.getAttribute('data-td-reveal') === 'in') return;
        if (node.getBoundingClientRect().top + window.pageYOffset < deepest) {
          reveal(node);
          observer.unobserve(node);
        }
      });
    }
    window.addEventListener(
      'scroll',
      function () {
        if (queued) return;
        queued = true;
        window.requestAnimationFrame(function () {
          queued = false;
          sweep();
        });
      },
      { passive: true }
    );
  }

  function countUp(span) {
    const raw = span.textContent.trim();
    if (/^\d+\.\d+$/.test(raw)) return;
    const digits = raw.replace(/[^\d]/g, '');
    if (!digits.length) return;
    const target = parseInt(digits, 10);
    if (target < 10 || (target >= 1990 && target <= 2099 && !raw.includes(','))) return;
    const separator = raw.indexOf(',') > -1 ? ',' : '';
    const startVal = Math.round(target * 0.4);
    const duration = 550;
    let started = null;

    function format(val) {
      const s = String(val);
      return separator ? s.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : s;
    }

    function frame(now) {
      if (started === null) started = now;
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      span.textContent = format(Math.round(startVal + (target - startVal) * eased));
      if (progress < 1) window.requestAnimationFrame(frame);
      else span.textContent = raw;
    }
    window.requestAnimationFrame(frame);
  }

  function startCounters() {
    const spans = document.querySelectorAll('.td-stat [data-count]');
    if (!spans.length || REDUCED || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          countUp(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    spans.forEach(function (span) {
      observer.observe(span);
    });
  }

  function init() {
    startReveals();
    startCounters();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

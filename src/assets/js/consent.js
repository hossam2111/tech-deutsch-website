/**
 * Tech Deutsch 2.1 — Local Storage / Cookie Consent Drawer
 */
(function () {
  'use strict';

  const KEY = 'td_consent';
  const VER = '1';
  const YEAR_MS = 31536000000;
  const box = document.getElementById('td-consent');
  if (!box) return;

  let hideTimer = 0;

  function readSaved() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (parsed && parsed.v === VER && Date.now() - parsed.t < YEAR_MS) return parsed.c;
    } catch (_) {}
    return null;
  }

  function saveChoice(choice) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: VER, c: choice, t: Date.now() }));
    } catch (_) {}
  }

  function show() {
    window.clearTimeout(hideTimer);
    box.hidden = false;
    void box.offsetWidth;
    box.classList.add('is-visible');
    document.body.classList.add('td-consent-open');
  }

  function hide() {
    box.classList.remove('is-visible');
    document.body.classList.remove('td-consent-open');
    hideTimer = window.setTimeout(function () {
      box.hidden = true;
    }, 280);
  }

  box.addEventListener('click', function (event) {
    const btn = event.target.closest('[data-consent]');
    if (!btn) return;
    saveChoice(btn.dataset.consent);
    hide();
  });

  document.querySelectorAll('[data-open-consent]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      show();
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !box.hidden && readSaved() !== null) {
      hide();
    }
  });

  if (readSaved() === null) {
    show();
  }
})();

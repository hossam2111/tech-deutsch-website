/**
 * Tech Deutsch 2.1 — Site Navigation, Search, Filters, Forms & Interactive Prompt
 */
(function () {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const lang = root.lang === 'ar' || root.lang === 'de' ? root.lang : 'en';

  const header = document.querySelector('[data-site-header]');
  const menuToggle = document.querySelector('.td-mobile-toggle');
  const nav = document.getElementById('td-primary-nav');
  const language = document.querySelector('.td-language');
  const languageToggle = language && language.querySelector('.td-language__current');
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const search = document.querySelector('[data-course-search]');
  const scrollTopBtn = document.querySelector('.td-scroll-top');

  const copy = {
    ar: {
      required: 'يرجى إكمال جميع الحقول المطلوبة.',
      email: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
      sending: 'جارٍ التجهيز…',
      copied: 'تم النسخ ✓',
      copyBtn: 'نسخ الرسالة',
      msgHeader: 'طلب استفسار — تيك دويتش (أونلاين فقط)',
      kName: 'الاسم',
      kEmail: 'البريد',
      kPhone: 'التواصل',
      kCountry: 'بلد الإقامة',
      kProgram: 'البرنامج',
      kKeyword: 'كلمة البرنامج',
      kTime: 'الوقت المناسب بتوقيت مدينتي',
      kGoal: 'الهدف / المستوى',
      newsletterOk: 'تم حفظ طلب الاشتراك محليًا بنجاح. عند إطلاق النشرة المعتمدة يمكنك الإلغاء في أي وقت بكتابة «توقف».',
      noResults: 'لم نعثر على برنامج مطابق. جرّب كلمة بحث أخرى أو اختر «الكل».',
      saveAria: 'حفظ البرنامج',
      savedAria: 'إزالة من المحفوظات',
    },
    en: {
      required: 'Please complete all required fields.',
      email: 'Please enter a valid email address.',
      sending: 'Preparing…',
      copied: 'Copied ✓',
      copyBtn: 'Copy Message',
      msgHeader: 'Inquiry — Tech Deutsch (Online Only)',
      kName: 'Name',
      kEmail: 'Email',
      kPhone: 'Contact',
      kCountry: 'Country',
      kProgram: 'Program',
      kKeyword: 'Keyword',
      kTime: 'Preferred City Time',
      kGoal: 'Goal / Last Level',
      newsletterOk: 'Saved locally! Official cohort updates always include an easy opt-out.',
      noResults: 'No matching programs found. Try another search or select “All”.',
      saveAria: 'Save program',
      savedAria: 'Remove saved program',
    },
    de: {
      required: 'Bitte fülle alle Pflichtfelder aus.',
      email: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      sending: 'Wird vorbereitet…',
      copied: 'Kopiert ✓',
      copyBtn: 'Text kopieren',
      msgHeader: 'Anfrage — Tech Deutsch (Nur online)',
      kName: 'Name',
      kEmail: 'E-Mail',
      kPhone: 'Kontakt',
      kCountry: 'Wohnsitzland',
      kProgram: 'Programm',
      kKeyword: 'Stichwort',
      kTime: 'Wunschzeit (Ortszeit)',
      kGoal: 'Ziel / Niveau',
      newsletterOk: 'Lokal gespeichert! Offizielle Updates enthalten jederzeit eine einfache Abmeldung.',
      noResults: 'Keine passenden Programme gefunden. Bitte anderen Begriff wählen oder „Alle“ klicken.',
      saveAria: 'Programm merken',
      savedAria: 'Aus Merkliste entfernen',
    },
  }[lang];

  // 1) Localized native form validation messages
  document.querySelectorAll('form input, form select, form textarea').forEach(function (field) {
    field.addEventListener('invalid', function () {
      field.setCustomValidity('');
      if (field.validity.valueMissing) field.setCustomValidity(copy.required);
      else if (field.validity.typeMismatch && field.type === 'email') field.setCustomValidity(copy.email);
    });
    field.addEventListener('input', function () { field.setCustomValidity(''); });
    field.addEventListener('change', function () { field.setCustomValidity(''); });
  });

  // 2) Sticky header & scroll-to-top visibility
  function updateHeader() {
    if (header) header.classList.toggle('is-sticky', window.scrollY > 35);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('is-visible', window.scrollY > 600);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3) Mobile navigation drawer with inert, focus return, Escape & accordion dropdowns
  if (menuToggle && nav) {
    const dropdownLinks = nav.querySelectorAll('.td-nav-dropdown > a');

    function setMenuState(open, returnFocus) {
      const mobile = window.innerWidth <= 1050;
      body.classList.toggle('menu-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? menuToggle.dataset.closeLabel : menuToggle.dataset.openLabel);
      nav.setAttribute('aria-hidden', mobile && !open ? 'true' : 'false');
      if ('inert' in nav) nav.inert = mobile && !open;
      if (!open) {
        nav.querySelectorAll('.td-nav-dropdown.is-open').forEach(function (dd) {
          dd.classList.remove('is-open');
        });
        dropdownLinks.forEach(function (l) { l.setAttribute('aria-expanded', 'false'); });
        if (returnFocus) menuToggle.focus();
      }
    }

    dropdownLinks.forEach(function (l) { l.setAttribute('aria-expanded', 'false'); });
    setMenuState(false, false);

    menuToggle.addEventListener('click', function () {
      const open = !body.classList.contains('menu-open');
      if (open && language) language.classList.remove('is-open');
      setMenuState(open, false);
    });

    nav.addEventListener('click', function (event) {
      const dropdownLink = event.target.closest('.td-nav-dropdown > a');
      if (dropdownLink && window.innerWidth <= 1050) {
        const parent = dropdownLink.parentElement;
        if (!parent.classList.contains('is-open')) {
          event.preventDefault();
          parent.classList.add('is-open');
          dropdownLink.setAttribute('aria-expanded', 'true');
          return;
        }
      }
      if (event.target.closest('a')) setMenuState(false, false);
    });

    document.addEventListener('click', function (event) {
      if (body.classList.contains('menu-open') && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenuState(false, false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1050) setMenuState(false, false);
      else setMenuState(body.classList.contains('menu-open'), false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && body.classList.contains('menu-open')) {
        setMenuState(false, true);
      }
    });
  }

  // 4) Language switcher dropdown
  if (language && languageToggle) {
    languageToggle.addEventListener('click', function () {
      const open = language.classList.toggle('is-open');
      languageToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (event) {
      if (!language.contains(event.target)) {
        language.classList.remove('is-open');
        languageToggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && language.classList.contains('is-open')) {
        language.classList.remove('is-open');
        languageToggle.setAttribute('aria-expanded', 'false');
        languageToggle.focus();
      }
    });
  }

  // 5) Dark theme toggle
  function syncThemeIcon() {
    if (!themeToggle) return;
    const dark = root.classList.contains('td-dark');
    themeToggle.setAttribute('aria-pressed', String(dark));
  }
  syncThemeIcon();
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const dark = root.classList.toggle('td-dark');
      try {
        localStorage.setItem('td-theme', dark ? 'dark' : 'light');
      } catch (_) {}
      syncThemeIcon();
    });
  }

  // 6) Live Course Search + Category Filter Pills
  const cards = Array.from(document.querySelectorAll('[data-course-card]'));
  const placementCard = document.querySelector('[data-placement-card]');
  const grid = document.querySelector('[data-course-grid]');
  const filterButtons = Array.from(document.querySelectorAll('[data-filter-btn]'));
  let activeFilter = 'all';
  let statusEl = null;

  if (grid && cards.length) {
    statusEl = document.createElement('p');
    statusEl.className = 'td-search-status';
    statusEl.setAttribute('role', 'status');
    statusEl.hidden = true;
    statusEl.textContent = copy.noResults;
    grid.insertAdjacentElement('afterend', statusEl);
  }

  function applyCourseFilters() {
    if (!cards.length) return;
    const query = search ? search.value.trim().toLocaleLowerCase() : '';
    let visible = 0;
    cards.forEach(function (card) {
      const category = card.dataset.category || '';
      const text = (card.dataset.searchText || '').toLocaleLowerCase();
      const matchCat = activeFilter === 'all' || category === activeFilter;
      const matchText = !query || text.includes(query);
      card.hidden = !(matchCat && matchText);
      if (!card.hidden) visible++;
    });
    if (placementCard) placementCard.hidden = activeFilter !== 'all' || Boolean(query);
    if (statusEl) statusEl.hidden = visible > 0;
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.dataset.filterBtn || 'all';
      filterButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyCourseFilters();
    });
  });

  if (search) {
    search.addEventListener('input', applyCourseFilters);
    const initialQuery = new URLSearchParams(window.location.search).get('course_search');
    if (initialQuery && cards.length) {
      search.value = initialQuery;
      applyCourseFilters();
    }
    search.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        if (cards.length) {
          applyCourseFilters();
          document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
        } else if (search.dataset.searchUrl) {
          const dest = new URL(search.dataset.searchUrl, window.location.href);
          dest.searchParams.set('course_search', search.value.trim());
          dest.hash = 'courses';
          window.location.assign(dest.href);
        }
      }
    });
  }

  // 7) Saved/bookmarked courses persisted in localStorage
  const SAVED_KEY = 'td-saved-courses';
  let savedSet = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
    if (Array.isArray(raw)) savedSet = new Set(raw);
  } catch (_) {}

  document.querySelectorAll('[data-save-course]').forEach(function (btn) {
    const slug = btn.dataset.saveCourse;
    function syncBtn() {
      const saved = savedSet.has(slug);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      btn.setAttribute('aria-label', saved ? copy.savedAria : copy.saveAria);
    }
    syncBtn();
    btn.addEventListener('click', function () {
      if (savedSet.has(slug)) savedSet.delete(slug);
      else savedSet.add(slug);
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(Array.from(savedSet)));
      } catch (_) {}
      syncBtn();
    });
  });

  // 8) Interactive Registration & Contact Request Composer (no broken PHP POST!)
  document.querySelectorAll('form[data-td-inquiry]').forEach(function (form) {
    const resultBox = form.parentElement.querySelector('[data-form-result]');
    const preEl = resultBox && resultBox.querySelector('pre');
    const copyBtn = resultBox && resultBox.querySelector('[data-copy-msg]');
    const channelLink = resultBox && resultBox.querySelector('[data-channel-link]');
    const countrySelect = form.querySelector('select[name="country"]');
    const otherWrap = form.querySelector('[data-country-other-wrap]');
    const otherInput = form.querySelector('input[name="countryOther"]');

    function syncCountryOther(focusInput) {
      const isOther = Boolean(countrySelect && countrySelect.value === '__other__');
      if (otherWrap) otherWrap.hidden = !isOther;
      if (otherInput) {
        otherInput.required = isOther;
        if (!isOther) {
          otherInput.value = '';
          otherInput.setCustomValidity('');
        } else if (focusInput) {
          otherInput.focus();
        }
      }
    }

    if (countrySelect) {
      syncCountryOther(false);
      countrySelect.addEventListener('change', function () {
        syncCountryOther(true);
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const fd = new FormData(form);
      const rawCountry = String(fd.get('country') || '').trim();
      const country =
        rawCountry === '__other__' ? String(fd.get('countryOther') || '').trim() : rawCountry;
      if (rawCountry === '__other__' && !country && otherInput) {
        otherInput.setCustomValidity(copy.required);
        otherInput.reportValidity();
        return;
      }

      const progSelect = form.querySelector('select[name="program"]');
      const selectedOpt = progSelect && progSelect.selectedOptions[0];
      const keyword = (selectedOpt && selectedOpt.dataset.keyword) || '';
      const programText = selectedOpt ? selectedOpt.textContent.trim() : (fd.get('program') || '');

      const lines = [
        copy.msgHeader,
        '────────────────',
        `${copy.kName}: ${String(fd.get('name') || '').trim()}`,
        `${copy.kEmail}: ${String(fd.get('email') || '').trim()}`,
        `${copy.kPhone}: ${String(fd.get('phone') || '').trim()}`,
      ];
      if (country) lines.push(`${copy.kCountry}: ${country}`);
      if (programText) lines.push(`${copy.kProgram}: ${programText}`);
      if (keyword) lines.push(`${copy.kKeyword}: «${keyword}»`);
      const time = String(fd.get('time') || '').trim();
      if (time) lines.push(`${copy.kTime}: ${time}`);
      const message = String(fd.get('message') || '').trim();
      if (message) lines.push(`${copy.kGoal}: ${message}`);

      const composed = lines.join('\n');
      if (preEl) preEl.textContent = composed;
      if (resultBox) {
        resultBox.hidden = false;
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (channelLink) {
        const waNum = channelLink.dataset.waNumber || '';
        if (waNum) {
          channelLink.href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(composed);
          channelLink.setAttribute('target', '_blank');
          channelLink.setAttribute('rel', 'noopener noreferrer');
        }
      }
      if (copyBtn) copyBtn.textContent = copy.copyBtn;
    });

    if (copyBtn && preEl) {
      copyBtn.addEventListener('click', function () {
        const text = preEl.textContent || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            copyBtn.textContent = copy.copied;
          }).catch(function () {
            fallbackCopy(text, copyBtn);
          });
        } else {
          fallbackCopy(text, copyBtn);
        }
      });
    }
  });

  function fallbackCopy(text, btn) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      btn.textContent = copy.copied;
    } catch (_) {}
    document.body.removeChild(ta);
  }

  // 9) Newsletter handler
  document.querySelectorAll('form[data-td-newsletter]').forEach(function (form) {
    const msgEl = form.parentElement.querySelector('[data-newsletter-msg]');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const email = form.querySelector('input[type="email"]')?.value.trim();
      try {
        localStorage.setItem('td-newsletter-pref', JSON.stringify({ email, ts: Date.now() }));
      } catch (_) {}
      if (msgEl) {
        msgEl.hidden = false;
        msgEl.textContent = copy.newsletterOk;
      }
      form.reset();
    });
  });

  // 10) Interactive Mini German Prompt Widget ("Du bist dran / جرّب الردّ")
  document.querySelectorAll('[data-prompt-widget]').forEach(function (widget) {
    const rawData = widget.getAttribute('data-scenarios');
    if (!rawData) return;
    let scenarios = [];
    try {
      scenarios = JSON.parse(rawData);
    } catch (_) {
      return;
    }
    const tabs = Array.from(widget.querySelectorAll('[data-scenario-btn]'));
    const qEl = widget.querySelector('[data-prompt-q]');
    const hintEl = widget.querySelector('[data-prompt-hint]');
    const optsEl = widget.querySelector('[data-prompt-options]');
    const fbEl = widget.querySelector('[data-prompt-feedback]');

    function renderScenario(id) {
      const sc = scenarios.find(function (s) { return s.id === id; }) || scenarios[0];
      if (!sc) return;
      tabs.forEach(function (t) {
        const active = t.dataset.scenarioBtn === sc.id;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', String(active));
      });
      if (qEl) qEl.textContent = sc.questionDe;
      if (hintEl) hintEl.textContent = sc.hint;
      if (fbEl) {
        fbEl.hidden = true;
        fbEl.textContent = '';
        fbEl.classList.remove('is-retry');
      }
      if (!optsEl) return;
      optsEl.innerHTML = '';
      sc.options.forEach(function (opt) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'td-prompt-option';
        btn.setAttribute('lang', 'de');
        btn.setAttribute('dir', 'ltr');
        const label = document.createElement('span');
        label.textContent = opt.textDe;
        const mark = document.createElement('span');
        mark.setAttribute('data-opt-mark', '');
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = '→';
        btn.appendChild(label);
        btn.appendChild(mark);
        btn.addEventListener('click', function () {
          optsEl.querySelectorAll('.td-prompt-option').forEach(function (b) {
            b.classList.remove('is-correct', 'is-wrong');
            const m = b.querySelector('[data-opt-mark]');
            if (m) m.textContent = '→';
          });
          btn.classList.add(opt.correct ? 'is-correct' : 'is-wrong');
          mark.textContent = opt.correct ? '✓' : '↺';
          if (fbEl) {
            fbEl.hidden = false;
            fbEl.classList.toggle('is-retry', !opt.correct);
            fbEl.textContent = opt.explain;
          }
        });
        optsEl.appendChild(btn);
      });
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        renderScenario(t.dataset.scenarioBtn);
      });
    });
    if (scenarios[0]) renderScenario(scenarios[0].id);
  });
})();

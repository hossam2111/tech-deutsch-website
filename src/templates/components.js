import { siteConfig, configuredWhatsapp, configuredChannelHref } from '../data/site-config.js';
import { courses } from '../data/courses.js';
import { esc, localeHref } from './layout.js';
import { icon } from './icons.js';

export function renderStatsSection(t) {
  const isAr = t.lang === 'ar';
  const statsHtml = t.stats
    .map((s) => {
      const hasWordPrefix = Boolean(s.prefix && /[A-Za-z\u0600-\u06FF]/.test(s.prefix));
      const numHtml = hasWordPrefix
        ? `<span class="td-stat__word">${esc(s.prefix.trim())}</span> <bdi dir="ltr" data-count>${esc(s.value)}</bdi>${s.suffix ? `<small>${esc(s.suffix)}</small>` : ''}`
        : `<bdi dir="ltr">${s.prefix === '+' ? `<span data-count>${esc(s.value)}</span><b>+</b>` : `${s.prefix ? `<b>${esc(s.prefix)}</b>` : ''}<span data-count>${esc(s.value)}</span>${s.suffix ? `<small>${esc(s.suffix)}</small>` : ''}`}</bdi>`;
      return `<div class="td-stat${isAr ? ' td-stat--rtl' : ''}">
        <dd>${numHtml}</dd>
        <dt>${esc(s.label)}</dt>
      </div>`;
    })
    .join('');

  return `<section class="td-stats" aria-label="${esc(t.statsAria)}">
    <dl class="td-container td-stat-grid">${statsHtml}</dl>
  </section>`;
}

export function renderWhySection(t) {
  const cards = t.why.cards
    .map((card, i) => {
      const isSignal = i === 1 || i === 3;
      const isBottom = i === 1;
      const cls = ['td-why-card'];
      if (isSignal) cls.push('td-why-card--signal');
      if (isBottom) cls.push('td-why-card--bottom');
      return `<article class="${cls.join(' ')}">
        <b>${esc(card.num)}</b>
        <h3>${esc(card.title)}</h3>
        <p>${esc(card.body)}</p>
      </article>`;
    })
    .join('');

  return `<section class="td-why" id="why-td">
    <div class="td-container">
      <h2>${esc(t.why.title)}</h2>
      <div class="td-why-grid">${cards}</div>
      <a class="td-btn td-btn--signal" href="${esc(localeHref(t.lang, '/courses/'))}">${esc(t.why.cta)}</a>
    </div>
  </section>`;
}

export function renderCourseCard(course, t) {
  const lang = t.lang;
  const c = course[lang];
  const url = localeHref(lang, `/courses/${course.slug}/`);
  const searchText = `${course.code} ${c.title} ${c.summary} ${c.categoryLabel} ${course.sampleDe}`;
  const studentsLabel = lang === 'ar' ? 'متدرب' : lang === 'de' ? 'Lernende' : 'learners';
  const hoursUnit = lang === 'ar' ? 'ساعة' : 'h';
  const hoursMeta = course.meta && course.meta.liveHours && /^\d+$/.test(String(course.meta.liveHours))
    ? `<span class="td-course-meta-item">${icon('clock', { size: 14 })}<span><bdi dir="ltr">${esc(course.meta.liveHours)}</bdi> ${esc(hoursUnit)}</span></span>`
    : '';
  const ratingMeta = course.meta && course.meta.rating
    ? `<span class="td-course-rating" aria-label="${esc(course.meta.rating)} / 5">${icon('star', { size: 13, filled: true })}<bdi dir="ltr">${esc(course.meta.rating)}</bdi></span>`
    : '';
  const studentsMeta = course.meta && course.meta.students
    ? `<span class="td-course-meta-item">${icon('users', { size: 14 })}<span><bdi dir="ltr">${esc(course.meta.students)}</bdi> ${esc(studentsLabel)}</span></span>`
    : '';
  const dirArrow = lang === 'ar' ? icon('arrowLeft', { size: 15 }) : icon('arrowRight', { size: 15 });
  return `<article class="td-course-card" data-course-card data-category="${esc(course.category)}" data-search-text="${esc(searchText)}">
    <a class="td-course-image" href="${esc(url)}">
      <img src="/assets/banners/${esc(course.banner)}" alt="${esc(c.title)}" width="1200" height="675" loading="lazy" decoding="async">
    </a>
    <div class="td-course-copy">
      <div class="td-course-meta">
        <span class="td-course-code" dir="ltr">${esc(course.code)}</span>
        ${ratingMeta}
      </div>
      <h3><a href="${esc(url)}">${esc(c.title)}</a></h3>
      <p>${esc(c.summary)}</p>
      <div class="td-course-proof">
        ${studentsMeta}
        ${hoursMeta}
      </div>
      <div class="td-course-sample">
        <span class="td-de-line" lang="de" dir="ltr">${esc(course.sampleDe)}</span>
      </div>
    </div>
    <footer class="td-course-footer">
      <a href="${esc(url)}"><span>${esc(t.courses.learnMore)}</span>${dirArrow}<span class="screen-reader-text">: ${esc(c.title)}</span></a>
      <button type="button" class="td-save-btn" data-save-course="${esc(course.slug)}" aria-label="${esc(t.courses.saveAria)}" aria-pressed="false">${icon('bookmark', { size: 17 })}</button>
    </footer>
  </article>`;
}

export function renderMiniPromptWidget(t) {
  const p = t.experience.prompt;
  const scenariosJson = JSON.stringify(p.scenarios);
  const tabs = p.scenarios
    .map(
      (s, i) =>
        `<button type="button" class="td-scenario-tab${i === 0 ? ' is-active' : ''}" data-scenario-btn="${esc(s.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(s.label)}</button>`
    )
    .join('');

  return `<div class="td-prompt-widget" id="try-prompt" data-prompt-widget data-scenarios="${esc(scenariosJson)}">
    <div>
      <span class="td-prompt-tag">${esc(p.tag)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.subtitle)}</p>
      <div class="td-scenario-tabs" role="group" aria-label="${esc(p.scenarioLabel)}">${tabs}</div>
    </div>
    <div class="td-prompt-card">
      <div class="td-prompt-question">
        <span class="td-de-line" lang="de" dir="ltr" data-prompt-q>${esc(p.scenarios[0].questionDe)}</span>
        <img src="/assets/graphics/Voice.svg" alt="" width="78" height="26" aria-hidden="true">
      </div>
      <p class="td-prompt-hint" data-prompt-hint>${esc(p.scenarios[0].hint)}</p>
      <div class="td-prompt-options" data-prompt-options></div>
      <p class="td-prompt-feedback" data-prompt-feedback hidden role="status"></p>
    </div>
  </div>`;
}

export function renderRegisterFormCard(t, { selectedSlug = '', selectedCountryId = '', solo = false } = {}) {
  const lang = t.lang;
  const r = t.register;
  const countryList = siteConfig.formCountries || siteConfig.regions;
  const countryOpts = countryList
    .map(
      (reg) =>
        `<option value="${esc(reg[lang].name)} (${esc(reg.tz)})"${
          reg.id === selectedCountryId ? ' selected' : ''
        }>${esc(reg[lang].name)} — ${esc(reg.tz)}</option>`
    )
    .join('');

  const courseOpts = courses
    .map(
      (c) =>
        `<option value="${esc(c.slug)}" data-keyword="${esc(c.keyword[lang])}"${
          c.slug === selectedSlug ? ' selected' : ''
        }>${esc(c[lang].shortTitle)} (${esc(t.deliveryBadge)})</option>`
    )
    .join('');

  const waNum = configuredWhatsapp();
  const channelHref = configuredChannelHref();
  const channelLinkHtml = channelHref
    ? `<a class="td-btn td-btn--outline-ink" href="${esc(channelHref)}" data-channel-link data-wa-number="${esc(waNum)}" target="_blank" rel="noopener noreferrer">${esc(r.channelBtn)}</a>`
    : '';

  return `<div class="td-register-card${solo ? ' td-register-card--solo' : ''}">
    <span class="td-delivery-pill">${esc(r.badge)}</span>
    <h2>${esc(r.cardTitle)}</h2>
    <p>${esc(r.cardSubtitle)}</p>

    <form class="td-register-form" data-td-inquiry>
      <div class="td-form-row">
        <label>${esc(r.nameLabel)}
          <span class="td-input-wrap">
            <input name="name" required placeholder="${esc(r.namePlaceholder)}">
          </span>
        </label>
        <label>${esc(r.emailLabel)}
          <span class="td-input-wrap">
            <input type="email" name="email" required placeholder="${esc(r.emailPlaceholder)}">
          </span>
        </label>
      </div>

      <div class="td-form-row">
        <label>${esc(r.phoneLabel)}
          <span class="td-input-wrap">
            <input type="tel" name="phone" required placeholder="${esc(r.phonePlaceholder)}" dir="ltr">
          </span>
        </label>
        <label>${esc(r.countryLabel)}
          <span class="td-input-wrap">
            <select name="country" required>
              <option value="">${esc(r.countryPlaceholder)}</option>
              ${countryOpts}
              <option value="__other__">${esc(r.countryOtherOption)}</option>
            </select>
          </span>
        </label>
      </div>

      <label data-country-other-wrap hidden>${esc(r.countryOtherLabel)}
        <span class="td-input-wrap">
          <input type="text" name="countryOther" placeholder="${esc(r.countryOtherPlaceholder)}" autocomplete="country-name">
        </span>
      </label>

      <div class="td-form-row">
        <label>${esc(r.programLabel)}
          <span class="td-input-wrap">
            <select name="program" required>
              <option value="">${esc(r.programPlaceholder)}</option>
              ${courseOpts}
            </select>
          </span>
        </label>
        <label>${esc(r.timeLabel)}
          <span class="td-input-wrap">
            <input name="time" placeholder="${esc(r.timePlaceholder)}">
          </span>
        </label>
      </div>

      <label>${esc(r.messageLabel)}
        <textarea name="message" placeholder="${esc(r.messagePlaceholder)}"></textarea>
      </label>

      <button type="submit" class="td-submit-btn">${esc(r.submit)}</button>
    </form>

    <div class="td-form-result" data-form-result hidden role="status" aria-live="polite">
      <h3>${esc(r.badge)}</h3>
      <p>${esc(r.copyHint)}</p>
      <pre></pre>
      <div class="td-form-result__actions">
        <button type="button" class="td-btn td-btn--signal" data-copy-msg>${esc(r.copyBtn)}</button>
        ${channelLinkHtml}
      </div>
    </div>
  </div>`;
}

export function renderRegisterSection(t, selectedSlug = '', selectedCountryId = '') {
  const r = t.register;
  return `<section class="td-register" id="register">
    <div class="td-container td-register-grid">
      ${renderRegisterFormCard(t, { selectedSlug, selectedCountryId })}
      <div class="td-register-copy">
        <h2>${esc(r.sideTitle)}</h2>
        <p>${esc(r.sideBody)}</p>
        <div class="td-register-copy__btns">
          <a class="td-btn td-btn--amber" href="${esc(localeHref(t.lang, '/courses/'))}">${esc(r.sideCta1)}</a>
          <a class="td-btn td-btn--outline-light" href="${esc(localeHref(t.lang, '/services/student-guide/'))}">${esc(r.sideCta2)}</a>
        </div>
      </div>
    </div>
  </section>`;
}

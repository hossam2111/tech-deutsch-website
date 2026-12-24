import { siteConfig, configuredWhatsapp } from '../data/site-config.js';
import { esc, localeHref, renderLayout } from './layout.js';
import { renderRegisterFormCard } from './components.js';

export function renderCourseDetailPage(course, t) {
  const lang = t.lang;
  const c = course[lang];
  const d = t.courseDetail;

  const specRows = c.details
    .map((row) => `<tr><th scope="row">${esc(row.label)}</th><td>${esc(row.value)}</td></tr>`)
    .join('');

  const learnList = c.learn.map((item) => `<li>${esc(item)}</li>`).join('');
  const whyList = d.whyItems.map((item) => `<li>${esc(item)}</li>`).join('');

  const waNum = configuredWhatsapp();
  const waPrefill =
    lang === 'ar'
      ? `مرحبًا تيك دويتش، أريد الاستفسار عن برنامج «${c.title}» (${t.deliveryBadge}).`
      : lang === 'de'
        ? `Hallo Tech Deutsch, ich interessiere mich für „${c.title}“ (${t.deliveryBadge}).`
        : `Hello Tech Deutsch, I would like to inquire about "${c.title}" (${t.deliveryBadge}).`;
  const waBtnHtml = waNum
    ? `<a class="td-btn td-btn--amber" href="https://wa.me/${esc(waNum)}?text=${encodeURIComponent(waPrefill)}" target="_blank" rel="noopener noreferrer">${esc(lang === 'ar' ? 'واتساب' : 'WhatsApp')}</a>`
    : '';

  const logoPrimary = lang === 'ar' ? '/assets/logos/TD-ar-Primary.svg' : '/assets/logos/TD-en-Primary.svg';
  const logoOnDark = lang === 'ar' ? '/assets/logos/TD-ar-OnDark.svg' : '/assets/logos/TD-en-OnDark.svg';

  const bodyHtml = `
    <!-- Section 1: Full-bleed Cover Banner -->
    <section class="td-detail-cover td-detail-cover--course">
      <div class="td-detail-cover__media">
        <img src="/assets/banners/${esc(course.banner)}" alt="${esc(c.title)}" width="1200" height="675" fetchpriority="high">
      </div>
    </section>

    <!-- Section 2: Course Intro Split -->
    <section class="td-course-intro td-container">
      <div class="td-detail-breadcrumb">
        <a href="${esc(localeHref(lang, '/'))}">Tech Deutsch</a>
        <span aria-hidden="true">/</span>
        <a href="${esc(localeHref(lang, '/courses/'))}">${esc(d.backToCourses)}</a>
        <span aria-hidden="true">/</span>
        <span class="td-mono">${esc(course.code)}</span>
      </div>
      <h1 class="td-detail-pill-title">${esc(c.title)}</h1>

      <div class="td-course-intro-grid">
        <div class="td-course-intro-visual">
          <img src="/assets/graphics/visual-course-intro.svg" alt="" aria-hidden="true" width="800" height="600" loading="lazy">
        </div>
        <div class="td-course-intro-copy">
          <span class="td-delivery-pill">${esc(d.onlineTag)}</span>
          <p>${esc(c.intro)}</p>
          <div class="td-sample-callout">
            <span class="td-mono">${esc(d.sampleTitle)}</span>
            <span class="td-de-line" lang="de" dir="ltr">${esc(course.sampleDe)}</span>
            <p>${esc(c.sampleExplain)}</p>
          </div>
          <div class="td-course-contact-buttons">
            <a class="td-btn td-btn--signal" href="#register">${esc(d.ctaPrimary)}</a>
            ${waBtnHtml}
            <a class="td-btn td-btn--outline-ink" href="${esc(localeHref(lang, '/courses/'))}">${esc(d.ctaSecondary)}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Course Details Alternating Split -->
    <section class="td-course-visual-section td-container">
      <div class="td-course-visual-copy">
        <h2>${esc(d.detailsTitle)}</h2>
        <table class="td-spec-table"><tbody>${specRows}</tbody></table>
      </div>
      <div class="td-course-visual-media">
        <img src="/assets/graphics/visual-course-details.svg" alt="" aria-hidden="true" width="800" height="680" loading="lazy">
      </div>
    </section>

    <!-- Section 4: What You Learn Reversed Split -->
    <section class="td-course-visual-section td-course-visual-section--reverse td-container">
      <div class="td-course-visual-media">
        <img src="/assets/graphics/visual-course-learn.svg" alt="" aria-hidden="true" width="800" height="680" loading="lazy">
      </div>
      <div class="td-course-visual-copy">
        <h2>${esc(d.learnTitle)}</h2>
        <ul class="td-detail-list">${learnList}</ul>
      </div>
    </section>

    <!-- Section 5: Why Tech Deutsch Brand Lockup -->
    <section class="td-course-why td-container">
      <div class="td-course-why-brand">
        <img class="td-logo-light" src="${logoPrimary}" alt="Tech Deutsch" width="260" height="60" loading="lazy">
        <img class="td-logo-dark" src="${logoOnDark}" alt="" aria-hidden="true" width="260" height="60" loading="lazy">
      </div>
      <div class="td-course-why-copy">
        <h2>${esc(d.whyTitle)}</h2>
        <ul class="td-detail-list">${whyList}</ul>
      </div>
    </section>

    <!-- Section 6: Centered Registration Card -->
    <section class="td-register" id="register">
      <div class="td-container">
        ${renderRegisterFormCard(t, { selectedSlug: course.slug, solo: true })}
      </div>
    </section>
  `;

  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const courseSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: c.title,
      description: c.summary,
      courseCode: course.code,
      courseMode: 'online',
      inLanguage: ['de', lang],
      provider: {
        '@type': 'EducationalOrganization',
        name: lang === 'ar' ? 'Tech Deutsch | تيك دويتش' : 'Tech Deutsch',
        ...(base ? { url: `${base}/` } : {}),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Tech Deutsch', ...(base ? { item: `${base}${localeHref(lang, '/')}` } : {}) },
        { '@type': 'ListItem', position: 2, name: d.backToCourses, ...(base ? { item: `${base}${localeHref(lang, '/courses/')}` } : {}) },
        { '@type': 'ListItem', position: 3, name: c.title, ...(base ? { item: `${base}${localeHref(lang, `/courses/${course.slug}/`)}` } : {}) },
      ],
    },
  ];

  return renderLayout({
    t,
    pageTitle: c.title,
    description: c.summary,
    routePath: `/courses/${course.slug}/`,
    bodyHtml,
    extraJsonLd: courseSchemas,
  });
}

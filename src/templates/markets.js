import { siteConfig, configuredWhatsapp } from '../data/site-config.js';
import { courses } from '../data/courses.js';
import { markets, marketsHubCopy } from '../data/markets.js';
import { esc, localeHref, renderLayout } from './layout.js';
import { icon } from './icons.js';
import { renderCourseCard, renderRegisterSection } from './components.js';

export function renderMarketsHubPage(t) {
  const lang = t.lang;
  const h = marketsHubCopy[lang];
  const dirArrow = lang === 'ar' ? icon('arrowLeft', { size: 15 }) : icon('arrowRight', { size: 15 });

  const cards = markets
    .map((m) => {
      const loc = m[lang];
      const url = localeHref(lang, `/learn/${m.slug}/`);
      return `<article class="td-region-card td-region-card--linked">
        <span class="td-region-tz" dir="ltr">${esc(m.tz)}</span>
        <h2><a href="${esc(url)}">${esc(loc.name)}</a></h2>
        <p>${esc(loc.heroLead)}</p>
        <a class="td-region-card__link" href="${esc(url)}"><span>${esc(h.exploreLabel)}</span>${dirArrow}</a>
      </article>`;
    })
    .join('');

  const bodyHtml = `
    <section class="td-page-hero">
      <div class="td-container td-page-hero__inner">
        <span class="td-delivery-pill">${esc(h.eyebrow)}</span>
        <h1>${esc(h.title)}</h1>
        <p>${esc(h.subtitle)}</p>
      </div>
    </section>

    <section class="td-detail-section">
      <div class="td-container">
        <div class="td-geo-summary" role="region" aria-label="${esc(h.breadcrumbHub)}">
          <p>${esc(h.quickAnswer)}</p>
        </div>
        <div class="td-regions-grid td-regions-grid--hub">${cards}</div>
      </div>
    </section>

    ${renderRegisterSection(t)}
  `;

  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const hubSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: h.title,
      description: h.subtitle,
      inLanguage: lang,
      ...(base ? { url: `${base}${localeHref(lang, '/learn/')}` } : {}),
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: markets.map((m, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: m[lang].title,
          ...(base ? { url: `${base}${localeHref(lang, `/learn/${m.slug}/`)}` } : {}),
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Tech Deutsch', ...(base ? { item: `${base}${localeHref(lang, '/')}` } : {}) },
        { '@type': 'ListItem', position: 2, name: h.breadcrumbHub, ...(base ? { item: `${base}${localeHref(lang, '/learn/')}` } : {}) },
      ],
    },
  ];

  return renderLayout({
    t,
    pageTitle: h.title,
    description: h.subtitle,
    routePath: '/learn/',
    bodyHtml,
    extraJsonLd: hubSchemas,
  });
}

export function renderMarketDetailPage(market, t) {
  const lang = t.lang;
  const h = marketsHubCopy[lang];
  const m = market[lang];
  const dirArrow = lang === 'ar' ? icon('arrowLeft', { size: 15 }) : icon('arrowRight', { size: 15 });

  const waNum = configuredWhatsapp();
  const waPrefill =
    lang === 'ar'
      ? `مرحبًا تيك دويتش، أنا مقيم في ${m.name} وأريد الاستفسار عن المواعيد والرسوم المكتوبة (${t.deliveryBadge}).`
      : lang === 'de'
        ? `Hallo Tech Deutsch, ich lerne aus ${m.name} und frage nach Kurszeiten und schriftlichen Gebühren (${t.deliveryBadge}).`
        : `Hello Tech Deutsch, I am based in ${m.name} and would like to ask about live schedules and written fee quotes (${t.deliveryBadge}).`;
  const waBtnHtml = waNum
    ? `<a class="td-btn td-btn--amber" href="https://wa.me/${esc(waNum)}?text=${encodeURIComponent(waPrefill)}" target="_blank" rel="noopener noreferrer">${esc(h.waButton)}</a>`
    : '';

  const scheduleList = m.scheduleNotes.map((item) => `<li>${esc(item)}</li>`).join('');
  const goalsList = m.audienceGoals.map((item) => `<li>${esc(item)}</li>`).join('');

  const recCourses = market.recommendedSlugs
    .map((slug) => courses.find((c) => c.slug === slug))
    .filter(Boolean)
    .map((c) => renderCourseCard(c, t))
    .join('');

  const faqHtml = m.faq
    .map(
      (item) => `<details>
        <summary><span>${esc(item.q)}</span><i class="td-faq-chev" aria-hidden="true">${icon('chevronDown', { size: 18 })}</i></summary>
        <p>${esc(item.a)}</p>
      </details>`
    )
    .join('');

  const neighborCards = market.neighbors
    .map((slug) => markets.find((x) => x.slug === slug))
    .filter(Boolean)
    .map((n) => {
      const nl = n[lang];
      const url = localeHref(lang, `/learn/${n.slug}/`);
      return `<article class="td-region-card td-region-card--linked">
        <span class="td-region-tz" dir="ltr">${esc(n.tz)}</span>
        <h3><a href="${esc(url)}">${esc(nl.name)}</a></h3>
        <p>${esc(nl.heroLead)}</p>
        <a class="td-region-card__link" href="${esc(url)}"><span>${esc(h.exploreLabel)}</span>${dirArrow}</a>
      </article>`;
    })
    .join('');

  const bodyHtml = `
    <section class="td-page-hero">
      <div class="td-container td-page-hero__inner">
        <div class="td-detail-breadcrumb td-detail-breadcrumb--hero">
          <a href="${esc(localeHref(lang, '/'))}">Tech Deutsch</a>
          <span aria-hidden="true">/</span>
          <a href="${esc(localeHref(lang, '/learn/'))}">${esc(h.breadcrumbHub)}</a>
          <span aria-hidden="true">/</span>
          <span>${esc(m.name)}</span>
        </div>
        <span class="td-delivery-pill">${esc(t.deliveryBadge)} · <bdi dir="ltr">${esc(market.tz)}</bdi></span>
        <h1>${esc(m.title)}</h1>
        <p>${esc(m.heroLead)}</p>
        <div class="td-hero__cta-row">
          <a class="td-btn td-btn--signal" href="#register">${esc(t.nav.register)}</a>
          ${waBtnHtml}
        </div>
      </div>
    </section>

    <section class="td-detail-section">
      <div class="td-container">
        <div class="td-geo-summary" role="region" aria-label="${esc(m.name)}">
          <p>${esc(m.quickAnswer)}</p>
        </div>

        <div class="td-market-columns">
          <article class="td-purpose-card">
            <h2>${esc(h.scheduleTitle)}</h2>
            <ul class="td-detail-list">${scheduleList}</ul>
          </article>
          <article class="td-purpose-card td-purpose-card--amber">
            <h2>${esc(h.goalsTitle)}</h2>
            <ul class="td-detail-list">${goalsList}</ul>
          </article>
        </div>
      </div>
    </section>

    <section class="td-courses td-courses--market">
      <div class="td-container td-courses-panel">
        <div class="td-courses-head">
          <div>
            <h2>${esc(h.recommendedTitle)}</h2>
            <p class="td-courses-lead">${esc(t.courses.lead)}</p>
          </div>
          <a class="td-btn td-btn--outline-ink" href="${esc(localeHref(lang, '/courses/'))}">${esc(t.courses.allCta)}</a>
        </div>
        <div class="td-course-grid">${recCourses}</div>
      </div>
    </section>

    <section class="td-faq td-course-faq">
      <div class="td-container">
        <h2>${esc(h.faqTitle)}</h2>
        <div class="td-title-divider" aria-hidden="true"><span></span></div>
        <div class="td-faq-column td-faq-column--single">${faqHtml}</div>
      </div>
    </section>

    <section class="td-detail-section td-detail-section--alt">
      <div class="td-container">
        <div class="td-courses-head">
          <h2>${esc(h.otherRegionsTitle)}</h2>
          <a class="td-btn td-btn--outline-ink" href="${esc(localeHref(lang, '/learn/'))}">${esc(h.allRegionsCta)}</a>
        </div>
        <div class="td-regions-grid td-regions-grid--three">${neighborCards}</div>
      </div>
    </section>

    ${renderRegisterSection(t, '', market.countryId)}
  `;

  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const pageUrl = base ? `${base}${localeHref(lang, `/learn/${market.slug}/`)}` : '';
  const marketSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: m.title,
      description: m.metaDescription,
      inLanguage: lang,
      ...(pageUrl ? { url: pageUrl } : {}),
      about: {
        '@type': 'EducationalOrganization',
        name: lang === 'ar' ? 'Tech Deutsch | تيك دويتش' : 'Tech Deutsch',
        ...(base ? { url: `${base}/` } : {}),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: m.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Tech Deutsch', ...(base ? { item: `${base}${localeHref(lang, '/')}` } : {}) },
        { '@type': 'ListItem', position: 2, name: h.breadcrumbHub, ...(base ? { item: `${base}${localeHref(lang, '/learn/')}` } : {}) },
        { '@type': 'ListItem', position: 3, name: m.name, ...(pageUrl ? { item: pageUrl } : {}) },
      ],
    },
  ];

  return renderLayout({
    t,
    pageTitle: m.title,
    description: m.metaDescription,
    routePath: `/learn/${market.slug}/`,
    bodyHtml,
    extraJsonLd: marketSchemas,
  });
}

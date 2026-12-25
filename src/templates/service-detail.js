import { siteConfig, configuredWhatsapp } from '../data/site-config.js';
import { esc, localeHref, renderLayout } from './layout.js';
import { renderRegisterFormCard } from './components.js';

export function renderServiceDetailPage(service, t) {
  const lang = t.lang;
  const s = service[lang];

  const whatList = s.whatItems.map((item) => `<li>${esc(item)}</li>`).join('');
  const benefitsList = s.benefitsItems.map((item) => `<li>${esc(item)}</li>`).join('');

  const waNum = configuredWhatsapp();
  const waPrefill =
    lang === 'ar'
      ? `مرحبًا تيك دويتش، أريد الاستفسار عن خدمة «${s.title}» (${t.deliveryBadge}).`
      : lang === 'de'
        ? `Hallo Tech Deutsch, ich interessiere mich für „${s.title}“ (${t.deliveryBadge}).`
        : `Hello Tech Deutsch, I would like to inquire about "${s.title}" (${t.deliveryBadge}).`;
  const waBtnHtml = waNum
    ? `<a class="td-btn td-btn--amber" href="https://wa.me/${esc(waNum)}?text=${encodeURIComponent(waPrefill)}" target="_blank" rel="noopener noreferrer">${esc(lang === 'ar' ? 'واتساب' : 'WhatsApp')}</a>`
    : '';

  const logoPrimary = lang === 'ar' ? '/assets/logos/TD-ar-Primary.svg' : '/assets/logos/TD-en-Primary.svg';
  const logoOnDark = lang === 'ar' ? '/assets/logos/TD-ar-OnDark.svg' : '/assets/logos/TD-en-OnDark.svg';

  const bodyHtml = `
    <!-- Section 1: Service Hero Shell -->
    <section class="td-service-hero-shell">
      <img class="td-service-hero-media" src="/assets/banners/${esc(service.banner)}" alt="${esc(s.title)}" width="1200" height="675" fetchpriority="high">
      <div class="td-service-hero-shade" aria-hidden="true"></div>
      <div class="td-container td-service-hero-content">
        <div class="td-service-hero-card">
          <div class="td-detail-breadcrumb">
            <a href="${esc(localeHref(lang, '/'))}">Tech Deutsch</a>
            <span aria-hidden="true">/</span>
            <a href="${esc(localeHref(lang, '/'))}#services">${esc(t.nav.services)}</a>
          </div>
          <span class="td-delivery-pill">${esc(t.deliveryBadge)}</span>
          <h1>${esc(s.title)}</h1>
          <a class="td-btn td-btn--amber" href="#register">${esc(t.nav.register)}</a>
        </div>
      </div>
    </section>

    <!-- Section 2: Service Intro Row -->
    <section class="td-service-intro-row td-container">
      <div class="td-service-intro-visual">
        <img src="/assets/graphics/visual-service-intro.svg" alt="" aria-hidden="true" width="800" height="600" loading="lazy">
      </div>
      <div class="td-service-intro-copy">
        <span class="td-delivery-pill">${esc(t.deliveryBadge)}</span>
        <p class="td-service-lead">${esc(s.lead)}</p>
        <p>${esc(s.intro)}</p>
        <div class="td-highlight-banner">${esc(s.highlight)}</div>
        <div class="td-course-contact-buttons">
          <a class="td-btn td-btn--signal" href="#register">${esc(t.nav.register)}</a>
          ${waBtnHtml}
        </div>
      </div>
    </section>

    <!-- Section 3: Service Detail Row -->
    <section class="td-service-detail-row td-container">
      <div class="td-service-detail-copy">
        <h2>${esc(s.whatTitle)}</h2>
        <ul class="td-detail-list">${whatList}</ul>
      </div>
      <div class="td-service-detail-visual">
        <img src="/assets/graphics/visual-service-detail.svg" alt="" aria-hidden="true" width="800" height="640" loading="lazy">
      </div>
    </section>

    <!-- Section 4: Service Benefits Brand Lockup -->
    <section class="td-service-benefits-row td-container">
      <div class="td-service-benefits-brand">
        <img class="td-logo-light" src="${logoPrimary}" alt="Tech Deutsch" width="260" height="60" loading="lazy">
        <img class="td-logo-dark" src="${logoOnDark}" alt="" aria-hidden="true" width="260" height="60" loading="lazy">
      </div>
      <div class="td-service-benefits-copy">
        <h2>${esc(s.benefitsTitle)}</h2>
        <ul class="td-detail-list">${benefitsList}</ul>
      </div>
    </section>

    <!-- Section 5: Centered Registration Card -->
    <section class="td-register" id="register">
      <div class="td-container">
        ${renderRegisterFormCard(t, { solo: true })}
      </div>
    </section>
  `;

  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const serviceSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.title,
      description: s.lead,
      serviceType: 'Live Online German Language Training Support',
      provider: {
        '@type': 'EducationalOrganization',
        name: lang === 'ar' ? 'Tech Deutsch | تيك دويتش' : 'Tech Deutsch',
        ...(base ? { url: `${base}/` } : {}),
      },
      areaServed: ['DE', 'SA', 'QA', 'AE', 'IQ', 'SY', 'EG', 'DZ'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Tech Deutsch', ...(base ? { item: `${base}${localeHref(lang, '/')}` } : {}) },
        { '@type': 'ListItem', position: 2, name: t.nav.services, ...(base ? { item: `${base}${localeHref(lang, '/')}#services` } : {}) },
        { '@type': 'ListItem', position: 3, name: s.title, ...(base ? { item: `${base}${localeHref(lang, `/services/${service.slug}/`)}` } : {}) },
      ],
    },
  ];

  return renderLayout({
    t,
    pageTitle: s.title,
    description: s.lead,
    routePath: `/services/${service.slug}/`,
    bodyHtml,
    extraJsonLd: serviceSchemas,
  });
}

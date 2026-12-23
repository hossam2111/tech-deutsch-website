import { esc, renderLayout } from './layout.js';

export function renderTermsPage(t) {
  const sectionsHtml = t.legal.termsSections
    .map((sec) => `<section><h2>${esc(sec.h)}</h2><p>${esc(sec.p)}</p></section>`)
    .join('');

  const bodyHtml = `
    <section class="td-page-hero">
      <div class="td-container td-page-hero__inner">
        <span class="td-delivery-pill">${esc(t.deliveryBadge)}</span>
        <h1>${esc(t.legal.termsTitle)}</h1>
        <p>${esc(t.legal.termsUpdated)}</p>
      </div>
    </section>

    <section class="td-legal-page">
      <div class="td-container">
        <article class="td-legal-card">${sectionsHtml}</article>
      </div>
    </section>
  `;

  return renderLayout({
    t,
    pageTitle: t.nav.terms,
    description: t.legal.termsTitle,
    routePath: '/terms/',
    bodyHtml,
    hasRegister: false,
  });
}

export function renderPrivacyPage(t) {
  const sectionsHtml = t.legal.privacySections
    .map((sec) => `<section><h2>${esc(sec.h)}</h2><p>${esc(sec.p)}</p></section>`)
    .join('');

  const bodyHtml = `
    <section class="td-page-hero">
      <div class="td-container td-page-hero__inner">
        <span class="td-delivery-pill">${esc(t.deliveryBadge)}</span>
        <h1>${esc(t.legal.privacyTitle)}</h1>
        <p>${esc(t.legal.privacyUpdated)}</p>
      </div>
    </section>

    <section class="td-legal-page">
      <div class="td-container">
        <article class="td-legal-card">${sectionsHtml}</article>
      </div>
    </section>
  `;

  return renderLayout({
    t,
    pageTitle: t.nav.privacy,
    description: t.legal.privacyTitle,
    routePath: '/privacy-policy/',
    bodyHtml,
    hasRegister: false,
  });
}

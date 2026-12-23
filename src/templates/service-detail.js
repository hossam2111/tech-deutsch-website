import { esc, localeHref, renderLayout } from './layout.js';
import { renderRegisterFormCard } from './components.js';

export function renderServiceDetailPage(service, t) {
  const lang = t.lang;
  const s = service[lang];

  const whatList = s.whatItems.map((item) => `<li>${esc(item)}</li>`).join('');
  const benefitsList = s.benefitsItems.map((item) => `<li>${esc(item)}</li>`).join('');

  const bodyHtml = `
    <section class="td-detail-cover">
      <div class="td-container">
        <div class="td-detail-cover__media">
          <img src="/assets/banners/${esc(service.banner)}" alt="${esc(s.title)}" width="1200" height="675">
        </div>
      </div>
    </section>

    <div class="td-detail-title-band">
      <div class="td-container">
        <div class="td-detail-breadcrumb">
          <a href="${esc(localeHref(lang, '/'))}">Tech Deutsch</a>
          <span aria-hidden="true">/</span>
          <a href="${esc(localeHref(lang, '/'))}#services">${esc(t.nav.services)}</a>
        </div>
        <h1 class="td-detail-pill-title">${esc(s.title)}</h1>
      </div>
    </div>

    <section class="td-detail-section">
      <div class="td-container" style="max-width:960px">
        <div class="td-detail-box" style="text-align:center">
          <span class="td-delivery-pill" style="margin-bottom:14px">${esc(t.deliveryBadge)}</span>
          <p style="font-size:1.1rem;font-weight:700;margin:0 0 12px">${esc(s.lead)}</p>
          <p style="margin:0 0 22px;color:var(--td-text-muted)">${esc(s.intro)}</p>
          <div class="td-highlight-banner">${esc(s.highlight)}</div>
        </div>
      </div>
    </section>

    <section class="td-detail-section td-detail-section--alt">
      <div class="td-container td-detail-grid">
        <div class="td-detail-box">
          <h2>${esc(s.whatTitle)}</h2>
          <ul class="td-detail-list">${whatList}</ul>
        </div>
        <div class="td-detail-box">
          <h2>${esc(s.benefitsTitle)}</h2>
          <ul class="td-detail-list">${benefitsList}</ul>
        </div>
      </div>
    </section>

    <section class="td-register" id="register">
      <div class="td-container">
        ${renderRegisterFormCard(t, { solo: true })}
      </div>
    </section>
  `;

  return renderLayout({
    t,
    pageTitle: s.title,
    description: s.lead,
    routePath: `/services/${service.slug}/`,
    bodyHtml,
    ogImage: `/assets/banners/${service.banner}`,
  });
}

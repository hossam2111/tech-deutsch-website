import { esc, renderLayout } from './layout.js';
import { renderRegisterFormCard } from './components.js';

export function renderContactPage(t) {
  const c = t.contactPage;

  const bodyHtml = `
    <section class="td-page-hero">
      <div class="td-container td-page-hero__inner">
        <span class="td-delivery-pill">${esc(c.heroEyebrow)}</span>
        <h1>${esc(c.heroTitle)}</h1>
        <p>${esc(c.heroSubtitle)}</p>
      </div>
    </section>

    <section class="td-detail-section" id="register">
      <div class="td-container td-contact-grid">
        <aside class="td-contact-info">
          <h2>${esc(c.infoTitle)}</h2>
          <p style="margin:0;color:var(--td-text-muted)">${esc(c.infoBody)}</p>
          <dl class="td-contact-dl">
            <div>
              <dt>${esc(c.onlineLabel)}</dt>
              <dd>${esc(c.onlineValue)}</dd>
            </div>
            <div>
              <dt>${esc(c.channelLabel)}</dt>
              <dd>${esc(c.channelValue)}</dd>
            </div>
            <div>
              <dt>${esc(c.responseLabel)}</dt>
              <dd>${esc(c.responseValue)}</dd>
            </div>
          </dl>
          <div class="td-highlight-banner" style="margin-top:20px">
            ${esc(t.noticeBanner)}
          </div>
        </aside>

        ${renderRegisterFormCard(t)}
      </div>
    </section>
  `;

  return renderLayout({
    t,
    pageTitle: t.nav.contact,
    description: c.heroSubtitle,
    routePath: '/contact/',
    bodyHtml,
  });
}

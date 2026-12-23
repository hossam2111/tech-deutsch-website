import { siteConfig } from '../data/site-config.js';
import { esc, renderLayout } from './layout.js';
import { renderWhySection, renderRegisterSection } from './components.js';

export function renderAboutPage(t) {
  const lang = t.lang;
  const a = t.aboutPage;

  const statsHtml = t.stats
    .map(
      (s) => `<div class="td-stat">
        <p>${esc(s.label)}</p>
        <strong>${s.prefix ? `<b>${esc(s.prefix)}</b>` : ''}<span data-count>${esc(s.value)}</span>${
          s.suffix ? `<small>${esc(s.suffix)}</small>` : ''
        }</strong>
      </div>`
    )
    .join('');

  const valuesHtml = a.values
    .map(
      (v) => `<article class="td-value-card">
        <h3>${esc(v.title)}</h3>
        <p>${esc(v.body)}</p>
      </article>`
    )
    .join('');

  const regionsHtml = siteConfig.regions
    .map(
      (reg) => `<article class="td-region-card">
        <span class="td-region-tz">${esc(reg.tz)}</span>
        <h3>${esc(reg[lang].name)}</h3>
        <p>${esc(reg[lang].note)}</p>
      </article>`
    )
    .join('');

  const teamHtml = a.teamItems
    .map(
      (m) => `<article class="td-value-card">
        <h3>${esc(m.role)}</h3>
        <p>${esc(m.desc)}</p>
      </article>`
    )
    .join('');

  const missionList = a.missionItems.map((i) => `<li>${esc(i)}</li>`).join('');
  const boundariesList = a.boundaries.map((i) => `<li>${esc(i)}</li>`).join('');

  const bodyHtml = `
    <section class="td-page-hero">
      <div class="td-container td-page-hero__inner">
        <span class="td-delivery-pill">${esc(a.heroEyebrow)}</span>
        <h1>${esc(a.heroTitle)}</h1>
        <p>${esc(a.heroSubtitle)}</p>
      </div>
    </section>

    <section class="td-stats" aria-label="${esc(t.statsAria)}">
      <div class="td-container td-stat-grid">${statsHtml}</div>
    </section>

    <section class="td-about">
      <div class="td-container td-about-grid">
        <div class="td-about-media">
          <div class="td-about-image">
            <img src="/assets/graphics/Conversation-02.png" alt="${esc(t.about.photoCaption)}" width="1254" height="1254" loading="lazy">
          </div>
          <p class="td-about-caption">${esc(t.about.photoCaption)}</p>
        </div>
        <div class="td-about-copy">
          <span class="td-eyebrow-pill">${esc(a.storyEyebrow)}</span>
          <h2>${esc(a.storyTitle)}</h2>
          <p>${esc(a.storyBody)}</p>
        </div>
      </div>
    </section>

    <section class="td-detail-section">
      <div class="td-container td-purpose-grid">
        <article class="td-purpose-card">
          <h2>${esc(a.missionTitle)}</h2>
          <ul class="td-detail-list">${missionList}</ul>
        </article>
        <article class="td-purpose-card td-purpose-card--amber">
          <h2>${esc(a.visionTitle)}</h2>
          <p style="margin:0;color:var(--td-text-muted);font-size:1.02rem">${esc(a.visionBody)}</p>
        </article>
      </div>
    </section>

    ${renderWhySection(t)}

    <section class="td-detail-section td-detail-section--alt">
      <div class="td-container">
        <h2 style="margin:0 0 24px;color:var(--td-heading-accent);font-size:clamp(1.7rem,2.6vw,2.3rem)">${esc(a.valuesTitle)}</h2>
        <div class="td-values-grid">${valuesHtml}</div>
      </div>
    </section>

    <section class="td-detail-section">
      <div class="td-container">
        <div class="td-detail-box" style="max-width:920px;margin-inline:auto">
          <h2>${esc(a.boundariesTitle)}</h2>
          <ul class="td-detail-list">${boundariesList}</ul>
        </div>
      </div>
    </section>

    <section class="td-detail-section td-detail-section--alt" id="regions">
      <div class="td-container">
        <h2 style="margin:0 0 10px;color:var(--td-heading-accent);font-size:clamp(1.7rem,2.6vw,2.3rem)">${esc(a.regionsTitle)}</h2>
        <p style="margin:0 0 28px;color:var(--td-text-muted);max-width:68ch">${esc(a.regionsSubtitle)}</p>
        <div class="td-regions-grid">${regionsHtml}</div>
      </div>
    </section>

    <section class="td-detail-section" id="team">
      <div class="td-container">
        <h2 style="margin:0 0 24px;color:var(--td-heading-accent);font-size:clamp(1.7rem,2.6vw,2.3rem)">${esc(a.teamTitle)}</h2>
        <div class="td-values-grid">${teamHtml}</div>
      </div>
    </section>

    ${renderRegisterSection(t)}
  `;

  return renderLayout({
    t,
    pageTitle: t.nav.about,
    description: a.heroSubtitle,
    routePath: '/about/',
    bodyHtml,
  });
}

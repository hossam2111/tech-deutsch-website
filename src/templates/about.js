import { siteConfig } from '../data/site-config.js';
import { marketsHubCopy } from '../data/markets.js';
import { esc, localeHref, renderLayout } from './layout.js';
import { icon } from './icons.js';
import { renderStatsSection, renderWhySection, renderRegisterSection } from './components.js';

const REGION_TO_MARKET_SLUG = {
  eg: 'egypt',
  sy: 'syria',
  iq: 'iraq',
  dz: 'algeria',
  ae: 'uae',
  de: 'germany-europe',
};

export function renderAboutPage(t) {
  const lang = t.lang;
  const a = t.aboutPage;

  const row1 = t.partners.row1
    .map((label) => `<span class="td-pill-badge">${esc(label)}</span>`)
    .join('');
  const row2 = t.partners.row2
    .map((label) => `<span class="td-pill-badge td-pill-badge--accent">${esc(label)}</span>`)
    .join('');

  const valuesHtml = a.values
    .map(
      (v) => `<article class="td-value-card">
        <h3>${esc(v.title)}</h3>
        <p>${esc(v.body)}</p>
      </article>`
    )
    .join('');

  const mh = marketsHubCopy[lang];
  const dirArrow = lang === 'ar' ? icon('arrowLeft', { size: 15 }) : icon('arrowRight', { size: 15 });
  const regionsHtml = siteConfig.regions
    .map((reg) => {
      const mSlug = REGION_TO_MARKET_SLUG[reg.id];
      const url = mSlug ? localeHref(lang, `/learn/${mSlug}/`) : localeHref(lang, '/learn/');
      return `<article class="td-region-card td-region-card--linked">
        <span class="td-region-tz" dir="ltr">${esc(reg.tz)}</span>
        <h3><a href="${esc(url)}">${esc(reg[lang].name)}</a></h3>
        <p>${esc(reg[lang].note)}</p>
        <a class="td-region-card__link" href="${esc(url)}"><span>${esc(mh.exploreLabel)}</span>${dirArrow}</a>
      </article>`;
    })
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
    <!-- Section 1: Page Hero -->
    <section class="td-page-hero">
      <div class="td-container td-page-hero__inner">
        <span class="td-delivery-pill">${esc(a.heroEyebrow)}</span>
        <h1>${esc(a.heroTitle)}</h1>
        <p>${esc(a.heroSubtitle)}</p>
        <div class="td-hero__cta-row">
          <a class="td-btn td-btn--amber" href="#register">${esc(t.nav.register)}</a>
        </div>
      </div>
    </section>

    <!-- Section 2: Stats -->
    ${renderStatsSection(t)}

    <!-- Section 3: Standards & Timezones -->
    <section class="td-partners">
      <div class="td-container">
        <h2>${esc(t.partners.title)}</h2>
        <p class="td-partners__lead">${esc(t.partners.subtitle)}</p>
        <div class="td-partner-row">${row1}</div>
        <div class="td-partner-row td-partner-row--second">${row2}</div>
      </div>
    </section>

    <!-- Section 4: About Story -->
    <section class="td-about-story">
      <div class="td-container td-about-grid">
        <div class="td-about-media">
          <div class="td-about-story__media">
            <span class="td-about-story__accent" aria-hidden="true"></span>
            <img src="/assets/graphics/Conversation-02.jpg" srcset="/assets/graphics/Conversation-02-640.jpg 640w, /assets/graphics/Conversation-02.jpg 960w" sizes="(max-width: 700px) 100vw, 500px" alt="${esc(t.about.photoCaption)}" width="960" height="960" loading="lazy" decoding="async">
          </div>
          <p class="td-about-caption">${esc(t.about.photoCaption)}</p>
        </div>
        <div class="td-about-copy">
          <span class="td-eyebrow-pill">${esc(a.storyEyebrow)}</span>
          <h2>${esc(a.storyTitle)}</h2>
          <p>${esc(a.storyBody)}</p>
          <a class="td-btn td-btn--signal" href="#register">${esc(t.nav.register)}</a>
        </div>
      </div>
    </section>

    <!-- Section 5: Purpose (Mission + Vision) + Why -->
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

    <!-- Section 6: Boundaries & Privacy Visual Split -->
    <section class="td-course-visual-section td-container">
      <div class="td-course-visual-copy">
        <h2>${esc(a.boundariesTitle)}</h2>
        <ul class="td-detail-list">${boundariesList}</ul>
      </div>
      <div class="td-course-visual-media">
        <img src="/assets/graphics/visual-course-details.svg" alt="" aria-hidden="true" width="800" height="680" loading="lazy">
      </div>
    </section>

    <!-- Section 7: Values -->
    <section class="td-detail-section td-detail-section--alt">
      <div class="td-container">
        <h2 style="margin:0 0 24px;color:var(--td-heading-accent);font-size:clamp(1.7rem,2.6vw,2.3rem)">${esc(a.valuesTitle)}</h2>
        <div class="td-values-grid">${valuesHtml}</div>
      </div>
    </section>

    <!-- Section 8: Online-Only Markets & Timezones -->
    <section class="td-detail-section" id="regions">
      <div class="td-container">
        <h2 style="margin:0 0 10px;color:var(--td-heading-accent);font-size:clamp(1.7rem,2.6vw,2.3rem)">${esc(a.regionsTitle)}</h2>
        <p style="margin:0 0 28px;color:var(--td-text-muted);max-width:68ch">${esc(a.regionsSubtitle)}</p>
        <div class="td-regions-grid">${regionsHtml}</div>
        <div style="margin-top:24px">
          <a class="td-btn td-btn--outline-ink" href="${esc(localeHref(lang, '/learn/'))}">${esc(mh.allRegionsCta)}</a>
        </div>
      </div>
    </section>

    <!-- Section 9: Team Roles -->
    <section class="td-detail-section td-detail-section--alt" id="team">
      <div class="td-container">
        <h2 style="margin:0 0 24px;color:var(--td-heading-accent);font-size:clamp(1.7rem,2.6vw,2.3rem)">${esc(a.teamTitle)}</h2>
        <div class="td-values-grid">${teamHtml}</div>
      </div>
    </section>

    <!-- Section 10: Registration -->
    ${renderRegisterSection(t)}
  `;

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: t.nav.about,
    description: a.heroSubtitle,
    inLanguage: lang,
  };

  return renderLayout({
    t,
    pageTitle: t.nav.about,
    description: a.heroSubtitle,
    routePath: '/about/',
    bodyHtml,
    extraJsonLd: aboutSchema,
  });
}

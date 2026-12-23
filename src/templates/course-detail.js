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

  const bodyHtml = `
    <section class="td-detail-cover">
      <div class="td-container">
        <div class="td-detail-cover__media">
          <img src="/assets/banners/${esc(course.banner)}" alt="${esc(c.title)}" width="1200" height="675">
        </div>
      </div>
    </section>

    <div class="td-detail-title-band">
      <div class="td-container">
        <div class="td-detail-breadcrumb">
          <a href="${esc(localeHref(lang, '/'))}">Tech Deutsch</a>
          <span aria-hidden="true">/</span>
          <a href="${esc(localeHref(lang, '/courses/'))}">${esc(d.backToCourses)}</a>
          <span aria-hidden="true">/</span>
          <span class="td-mono">${esc(course.code)}</span>
        </div>
        <h1 class="td-detail-pill-title">${esc(c.title)}</h1>
      </div>
    </div>

    <section class="td-detail-section">
      <div class="td-container td-detail-grid">
        <div class="td-detail-box">
          <span class="td-delivery-pill" style="margin-bottom:14px">${esc(d.onlineTag)}</span>
          <p style="font-size:1.05rem;margin:0 0 22px">${esc(c.intro)}</p>
          <div class="td-hero__cta-row" style="margin:0">
            <a class="td-btn td-btn--signal" href="#register">${esc(d.ctaPrimary)}</a>
            <a class="td-btn td-btn--outline-ink" href="${esc(localeHref(lang, '/courses/'))}">${esc(d.ctaSecondary)}</a>
          </div>
        </div>

        <div class="td-sample-callout">
          <span class="td-mono" style="font-size:0.78rem;color:var(--td-signal)">${esc(d.sampleTitle)}</span>
          <span class="td-de-line" lang="de" dir="ltr">${esc(course.sampleDe)}</span>
          <p style="margin:0;font-size:0.94rem">${esc(c.sampleExplain)}</p>
        </div>
      </div>
    </section>

    <section class="td-detail-section td-detail-section--alt">
      <div class="td-container td-detail-grid">
        <div class="td-detail-box">
          <h2>${esc(d.detailsTitle)}</h2>
          <table class="td-spec-table"><tbody>${specRows}</tbody></table>
        </div>
        <div class="td-detail-box">
          <h2>${esc(d.learnTitle)}</h2>
          <ul class="td-detail-list">${learnList}</ul>
        </div>
      </div>
    </section>

    <section class="td-detail-section">
      <div class="td-container">
        <div class="td-detail-box" style="max-width:860px;margin-inline:auto">
          <h2>${esc(d.whyTitle)}</h2>
          <ul class="td-detail-list">${whyList}</ul>
        </div>
      </div>
    </section>

    <section class="td-register" id="register">
      <div class="td-container">
        ${renderRegisterFormCard(t, { selectedSlug: course.slug, solo: true })}
      </div>
    </section>
  `;

  return renderLayout({
    t,
    pageTitle: c.title,
    description: c.summary,
    routePath: `/courses/${course.slug}/`,
    bodyHtml,
    ogImage: `/assets/banners/${course.banner}`,
  });
}

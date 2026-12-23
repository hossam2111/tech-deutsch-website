import { courses } from '../data/courses.js';
import { services } from '../data/services.js';
import { esc, localeHref, renderLayout } from './layout.js';
import { renderWhySection, renderCourseCard, renderRegisterSection } from './components.js';

export function renderCoursesPage(t) {
  const lang = t.lang;
  const filterPills = t.courses.filters
    .map(
      (f, i) =>
        `<button type="button" class="td-filter-pill${i === 0 ? ' is-active' : ''}" data-filter-btn="${esc(f.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(f.label)}</button>`
    )
    .join('');

  const courseCards = courses.map((c) => renderCourseCard(c, t)).join('');

  const serviceItems = services
    .map(
      (s) => `<article class="td-service-item">
        <div class="td-service-icon" aria-hidden="true">
          <img src="/assets/graphics/${esc(s.icon)}" alt="" width="58" height="58">
        </div>
        <h3>${esc(s[lang].title)}</h3>
        <a href="${esc(localeHref(lang, `/services/${s.slug}/`))}">${esc(t.services.learnMore)}</a>
      </article>`
    )
    .join('');

  const bodyHtml = `
    <section class="td-page-hero">
      <div class="td-container td-page-hero__inner">
        <span class="td-delivery-pill">${esc(t.coursesPage.heroEyebrow)}</span>
        <h1>${esc(t.coursesPage.heroTitle)}</h1>
        <p>${esc(t.coursesPage.heroSubtitle)}</p>
      </div>
    </section>

    ${renderWhySection(t)}

    <section class="td-courses" id="courses">
      <div class="td-container td-courses-panel">
        <div class="td-courses-head">
          <div>
            <h2>${esc(t.courses.title)}</h2>
            <p class="td-courses-lead">${esc(t.courses.lead)}</p>
          </div>
        </div>
        <div class="td-filter-pills" role="group" aria-label="Filter programs">${filterPills}</div>
        <div class="td-course-grid" data-course-grid>${courseCards}</div>
      </div>
    </section>

    <section class="td-services" id="services">
      <div class="td-container">
        <h2>${esc(t.services.title)}</h2>
        <p class="td-services-lead">${esc(t.services.lead)}</p>
        <div class="td-service-grid">${serviceItems}</div>
      </div>
    </section>

    ${renderRegisterSection(t)}
  `;

  return renderLayout({
    t,
    pageTitle: t.nav.programs,
    description: t.coursesPage.heroSubtitle,
    routePath: '/courses/',
    bodyHtml,
  });
}

import { siteConfig } from '../data/site-config.js';
import { courses } from '../data/courses.js';
import { services } from '../data/services.js';
import { esc, localeHref, renderLayout } from './layout.js';
import { icon, serviceIconName } from './icons.js';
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

  const dirArrow = lang === 'ar' ? icon('arrowLeft', { size: 15 }) : icon('arrowRight', { size: 15 });
  const serviceItems = services
    .map(
      (s) => `<article class="td-service-item">
        <div class="td-service-icon" aria-hidden="true">
          ${icon(serviceIconName(s.slug), { size: 28 })}
        </div>
        <h3>${esc(s[lang].title)}</h3>
        <a href="${esc(localeHref(lang, `/services/${s.slug}/`))}"><span>${esc(t.services.learnMore)}</span>${dirArrow}</a>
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
        <div class="td-filter-pills" role="group" aria-label="${esc(lang === 'ar' ? 'تصفية البرامج' : lang === 'de' ? 'Programme filtern' : 'Filter programs')}">${filterPills}</div>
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

  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const coursesSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t.coursesPage.heroTitle,
      description: t.coursesPage.heroSubtitle,
      inLanguage: lang,
      ...(base ? { url: `${base}${localeHref(lang, '/courses/')}` } : {}),
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: courses.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: c[lang].title,
          ...(base ? { url: `${base}${localeHref(lang, `/courses/${c.slug}/`)}` } : {}),
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Tech Deutsch', ...(base ? { item: `${base}${localeHref(lang, '/')}` } : {}) },
        { '@type': 'ListItem', position: 2, name: t.nav.programs, ...(base ? { item: `${base}${localeHref(lang, '/courses/')}` } : {}) },
      ],
    },
  ];

  return renderLayout({
    t,
    pageTitle: t.nav.programs,
    description: t.coursesPage.heroSubtitle,
    routePath: '/courses/',
    bodyHtml,
    extraJsonLd: coursesSchemas,
  });
}

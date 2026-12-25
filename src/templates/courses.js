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

  const compareCopy =
    lang === 'ar'
      ? {
          title: 'مقارنة سريعة لجميع البرامج الأونلاين (12 مسارًا)',
          lead: 'جميع المسارات أونلاين مباشر بقيادة مدرّس. تُؤكّد المواعيد والرسوم كتابيًا حسب بلد الإقامة والدفعة المتاحة قبل أي دفع.',
          headers: ['البرنامج', 'الرمز', 'المدة', 'الساعات المباشرة', 'حجم المجموعة', 'الفئة', 'التفاصيل'],
          view: 'عرض',
        }
      : lang === 'de'
        ? {
            title: 'Alle 12 Live-Online-Programme im Überblick',
            lead: 'Alle Kurse finden live online mit Lehrkraft statt. Termine und Gebühren werden vor der Zahlung schriftlich je Land bestätigt.',
            headers: ['Programm', 'Code', 'Dauer', 'Live-Stunden', 'Gruppe', 'Kategorie', 'Details'],
            view: 'Öffnen',
          }
        : {
            title: 'Quick Comparison of All 12 Live Online Programs',
            lead: 'Every track runs live online with a teacher. Schedules and written fee quotes are confirmed per country and cohort before payment.',
            headers: ['Program', 'Code', 'Duration', 'Live Hours', 'Group Size', 'Category', 'Details'],
            view: 'View',
          };

  const compareRows = courses
    .map((c) => {
      const loc = c[lang];
      const url = localeHref(lang, `/courses/${c.slug}/`);
      const hoursVal = c.meta?.liveHours || '—';
      const durVal = c.meta?.durationWeeks
        ? /^\d+$/.test(String(c.meta.durationWeeks))
          ? `${c.meta.durationWeeks} ${lang === 'ar' ? 'أسبوع' : lang === 'de' ? 'Wo.' : 'wks'}`
          : c.meta.durationWeeks
        : '—';
      return `<tr>
        <th scope="row"><a href="${esc(url)}">${esc(loc.shortTitle)}</a></th>
        <td><span class="td-mono" dir="ltr">${esc(c.code)}</span></td>
        <td><bdi dir="ltr">${esc(durVal)}</bdi></td>
        <td><bdi dir="ltr">${esc(hoursVal)}</bdi></td>
        <td><bdi dir="ltr">${esc(c.meta?.groupSize || '—')}</bdi></td>
        <td>${esc(loc.categoryLabel)}</td>
        <td><a class="td-table-link" href="${esc(url)}">${esc(compareCopy.view)}</a></td>
      </tr>`;
    })
    .join('');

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

    <section class="td-detail-section td-compare-section" id="compare">
      <div class="td-container">
        <h2>${esc(compareCopy.title)}</h2>
        <p class="td-compare-lead">${esc(compareCopy.lead)}</p>
        <div class="td-table-scroll">
          <table class="td-compare-table">
            <thead>
              <tr>${compareCopy.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>${compareRows}</tbody>
          </table>
        </div>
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

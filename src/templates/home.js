import { siteConfig } from '../data/site-config.js';
import { courses } from '../data/courses.js';
import { services } from '../data/services.js';
import { esc, localeHref, renderLayout } from './layout.js';
import { icon, serviceIconName } from './icons.js';
import {
  renderStatsSection,
  renderWhySection,
  renderCourseCard,
  renderMiniPromptWidget,
  renderRegisterSection,
} from './components.js';

const AMBER_WAVE_SVG = `<svg class="td-wave-svg" viewBox="0 0 310 102" aria-hidden="true">
  <rect x="0" y="37.5" width="11.5" height="27" rx="5.75" fill="#FFBF35"/>
  <rect x="24" y="31" width="11.5" height="40" rx="5.75" fill="#FFBF35"/>
  <rect x="48" y="16" width="11.5" height="70" rx="5.75" fill="#FFBF35"/>
  <rect x="72" y="29.5" width="11.5" height="43" rx="5.75" fill="#FFBF35"/>
  <rect x="96" y="1" width="11.5" height="100" rx="5.75" fill="#FFBF35"/>
  <rect x="120" y="11.5" width="11.5" height="79" rx="5.75" fill="#FFBF35"/>
  <rect x="144" y="26" width="11.5" height="50" rx="5.75" fill="#FFBF35"/>
  <rect x="168" y="36.5" width="11.5" height="29" rx="5.75" fill="#FFBF35"/>
  <rect x="192" y="23.5" width="11.5" height="55" rx="5.75" fill="#FFBF35"/>
  <rect x="216" y="8" width="11.5" height="86" rx="5.75" fill="#FFBF35"/>
  <rect x="240" y="22" width="11.5" height="58" rx="5.75" fill="#FFBF35"/>
  <rect x="264" y="34" width="11.5" height="34" rx="5.75" fill="#FFBF35"/>
  <rect x="288" y="42.5" width="11.5" height="17" rx="5.75" fill="#FFBF35"/>
</svg>`;

export function renderHomePage(t) {
  const lang = t.lang;

  // Section 3: Standards & Timezone Regions (2 rows matching DKW partners)
  const row1 = t.partners.row1
    .map((label) => `<span class="td-pill-badge">${esc(label)}</span>`)
    .join('');
  const row2 = t.partners.row2
    .map((label) => `<span class="td-pill-badge td-pill-badge--accent">${esc(label)}</span>`)
    .join('');

  // Section 6: Filter pills + Courses Grid
  const filterPills = t.courses.filters
    .map(
      (f, i) =>
        `<button type="button" class="td-filter-pill${i === 0 ? ' is-active' : ''}" data-filter-btn="${esc(f.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(f.label)}</button>`
    )
    .join('');
  const courseCards = courses.map((c) => renderCourseCard(c, t)).join('');
  const placementBanner = `
    <div class="td-placement-banner" data-placement-card>
      <div class="td-placement-banner__copy">
        <span class="td-delivery-pill td-delivery-pill--icon">${icon('compass', { size: 14 })} ${esc(lang === 'ar' ? 'توجيه مجاني للمستوى' : lang === 'de' ? 'Kostenlose Einstufung' : 'Free Level Guidance')}</span>
        <h3>${esc(lang === 'ar' ? 'هل تحار من أين تبدأ؟' : lang === 'de' ? 'Unsicher beim Einstieg?' : 'Not sure where to start?')}</h3>
        <p>${esc(lang === 'ar' ? 'أخبرنا بهدفك وآخر مستوى درسته، وسنقترح المسار الأنسب لك قبل أي تسجيل.' : lang === 'de' ? 'Nenne dein Ziel und dein letztes Niveau — wir schlagen dir das passende Modul vor.' : 'Share your goal and last level — we will suggest your closest track before enrollment.')}</p>
      </div>
      <a class="td-btn td-btn--amber" href="${esc(localeHref(lang, '/services/placement/'))}">${esc(lang === 'ar' ? 'تحديد المستوى' : lang === 'de' ? 'Einstufung ansehen' : 'Check Your Level')}</a>
    </div>`;

  // Section 7: 5-col Services Row with unified Lucide icons
  const serviceItems = services
    .map((s) => {
      const url = localeHref(lang, `/services/${s.slug}/`);
      const dirArrow = lang === 'ar' ? icon('arrowLeft', { size: 15 }) : icon('arrowRight', { size: 15 });
      return `<article class="td-service-item">
        <div class="td-service-icon" aria-hidden="true">
          ${icon(serviceIconName(s.slug), { size: 28 })}
        </div>
        <h3>${esc(s[lang].title)}</h3>
        <a href="${esc(url)}"><span>${esc(t.services.learnMore)}</span>${dirArrow}<span class="screen-reader-text">: ${esc(s[lang].title)}</span></a>
      </article>`;
    })
    .join('');

  // Section 8: Experience Cards + Mini Prompt
  const expCards = t.experience.cards
    .map(
      (c) => `<article class="td-experience-card">
        <span class="td-experience-badge" dir="ltr">${esc(c.badge)}</span>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.body)}</p>
        <div class="td-experience-de"><span class="td-de-line" lang="de" dir="ltr">${esc(c.de)}</span></div>
        <small class="td-experience-note">${esc(c.note)}</small>
      </article>`
    )
    .join('');

  // Section 9: 2-Column FAQ Accordion with Lucide chevron
  const half = Math.ceil(t.faq.items.length / 2);
  const faqCol = (list) =>
    `<div class="td-faq-column">${list
      .map(
        (item) => `<details>
          <summary><span>${esc(item.q)}</span><i class="td-faq-chev" aria-hidden="true">${icon('chevronDown', { size: 18 })}</i></summary>
          <p>${esc(item.a)}</p>
        </details>`
      )
      .join('')}</div>`;

  const bodyHtml = `
    <!-- Section 1: Hero -->
    <section class="td-hero">
      <div class="td-container td-hero__grid">
        <div class="td-hero__copy">
          <div class="td-hero__eyebrow-row">
            <span class="td-delivery-pill td-delivery-pill--icon">${icon('radio', { size: 14 })} ${esc(t.deliveryBadge)}</span>
            <span class="td-hero__eyebrow">${esc(lang === 'ar' ? 'منذ 2020 — طلاب من 15+ دولة' : lang === 'de' ? 'Seit 2020 — Lernende aus 15+ Ländern' : 'Since 2020 — Learners from 15+ Countries')}</span>
          </div>
          <h1>${esc(t.hero.title)}</h1>
          <p class="td-hero__subtitle">${esc(t.hero.subtitle)}</p>
          <div class="td-hero__cta-row">
            <a class="td-btn td-btn--amber" href="#courses">${esc(t.hero.primaryCta)}</a>
            <a class="td-btn td-btn--outline-light" href="#try-prompt">${esc(t.hero.secondaryCta)}</a>
          </div>
          <div class="td-hero__wave-row">
            ${AMBER_WAVE_SVG}
            <span class="td-de" lang="de" dir="ltr">Du bist dran.</span>
          </div>
        </div>
        <div class="td-hero__visual">
          <div class="td-hero__frame-wrap">
            <div class="td-hero__frame">
              <img src="/assets/graphics/Conversation-01.jpg" srcset="/assets/graphics/Conversation-01-640.jpg 640w, /assets/graphics/Conversation-01.jpg 960w" sizes="(max-width: 700px) 280px, 490px" alt="${esc(t.hero.photoNote)}" width="960" height="960" fetchpriority="high" decoding="async">
            </div>
            <div class="td-hero__bubble-chip">
              <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
              <span class="td-de" lang="de" dir="ltr">Passt es am Freitag?</span>
            </div>
          </div>
          <p class="td-photo-disclaimer">${esc(t.hero.photoNote)}</p>
        </div>
      </div>
    </section>

    <!-- Section 2: Stats & Achievements (Since 2020) -->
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

    <!-- Section 4: About Split + Live Grammar Proof -->
    <section class="td-about">
      <div class="td-container td-about-grid">
        <div class="td-about-media">
          <div class="td-about-image">
            <img src="/assets/graphics/Conversation-02.jpg" srcset="/assets/graphics/Conversation-02-640.jpg 640w, /assets/graphics/Conversation-02.jpg 960w" sizes="(max-width: 700px) 100vw, 500px" alt="${esc(t.about.photoCaption)}" width="960" height="960" loading="lazy" decoding="async">
          </div>
          <p class="td-about-caption">${esc(t.about.photoCaption)}</p>
        </div>
        <div class="td-about-copy">
          <span class="td-eyebrow-pill">${esc(t.about.eyebrow)}</span>
          <h2>${esc(t.about.titlePrefix)}<em>${esc(t.about.titleEm)}</em></h2>
          <p>${esc(t.about.body)}</p>
          <div class="td-diff-box" aria-label="${esc(t.about.diffLabel)}">
            <div class="td-diff-item">
              <small>${esc(t.about.wrongLabel)}</small>
              <span class="td-de-line" lang="de" dir="ltr">${esc(t.about.wrongDe)}</span>
              <p>${esc(t.about.wrongExplain)}</p>
            </div>
            <div class="td-diff-item td-diff-item--right">
              <small>${esc(t.about.rightLabel)}</small>
              <span class="td-de-line" lang="de" dir="ltr">${esc(t.about.rightDe)}</span>
              <p>${esc(t.about.rightExplain)}</p>
            </div>
          </div>
          <a class="td-btn td-btn--signal" href="${esc(localeHref(lang, '/about/'))}">${esc(t.about.cta)}</a>
        </div>
      </div>
    </section>

    <!-- Section 5: Why Join Us (4 U-bordered cards) -->
    ${renderWhySection(t)}

    <!-- Section 6: Courses Panel -->
    <section class="td-courses" id="courses">
      <div class="td-container td-courses-panel">
        <div class="td-courses-head">
          <div>
            <h2>${esc(t.courses.title)}</h2>
            <p class="td-courses-lead">${esc(t.courses.lead)}</p>
          </div>
          <a class="td-btn td-btn--outline-ink" href="${esc(localeHref(lang, '/courses/'))}">${esc(t.courses.allCta)}</a>
        </div>
        <div class="td-filter-pills" role="group" aria-label="${esc(lang === 'ar' ? 'تصفية البرامج' : lang === 'de' ? 'Programme filtern' : 'Filter programs')}">${filterPills}</div>
        <div class="td-course-grid" data-course-grid>${courseCards}</div>
        ${placementBanner}
      </div>
    </section>

    <!-- Section 7: 5 Services -->
    <section class="td-services" id="services">
      <div class="td-container">
        <h2>${esc(t.services.title)}</h2>
        <p class="td-services-lead">${esc(t.services.lead)}</p>
        <div class="td-service-grid">${serviceItems}</div>
      </div>
    </section>

    <!-- Section 8: Inside a Session + Interactive Mini Prompt -->
    <section class="td-experience">
      <div class="td-container">
        <h2>${esc(t.experience.title)}</h2>
        <p class="td-experience__sub">${esc(t.experience.subtitle)}</p>
        <div class="td-experience-grid">${expCards}</div>
        ${renderMiniPromptWidget(t)}
      </div>
    </section>

    <!-- Section 8.5: Student Voices from 6 Countries -->
    ${(() => {
      const items = t.testimonials ? t.testimonials.items : [];
      if (!items.length) return '';
      const cards = items
        .map(
          (item) => `<article class="td-testimonial-card">
            <div class="td-testimonial-stars" aria-label="5/5">${icon('star', { size: 15, filled: true })}${icon('star', { size: 15, filled: true })}${icon('star', { size: 15, filled: true })}${icon('star', { size: 15, filled: true })}${icon('star', { size: 15, filled: true })}</div>
            <p class="td-testimonial-quote">«${esc(item.quote)}»</p>
            <footer class="td-testimonial-meta">
              <div>
                <strong>${esc(item.name)}</strong>
                <span>${icon('mapPin', { size: 13 })} ${esc(item.country)}</span>
              </div>
              <span class="td-testimonial-track">${esc(item.track)}</span>
            </footer>
          </article>`
        )
        .join('');
      return `<section class="td-testimonials" id="testimonials">
        <div class="td-container">
          <div class="td-testimonials__head">
            <span class="td-eyebrow-pill">${esc(t.testimonials.eyebrow)}</span>
            <h2>${esc(t.testimonials.title)}</h2>
            <p>${esc(t.testimonials.subtitle)}</p>
          </div>
          <div class="td-testimonials-grid">${cards}</div>
        </div>
      </section>`;
    })()}

    <!-- Section 9: FAQ -->
    <section class="td-faq">
      <div class="td-container">
        <h2>${esc(t.faq.title)}</h2>
        <div class="td-title-divider" aria-hidden="true"><span></span></div>
        <div class="td-faq-grid">
          ${faqCol(t.faq.items.slice(0, half))}
          ${faqCol(t.faq.items.slice(half))}
        </div>
      </div>
    </section>

    <!-- Section 10: Registration Split -->
    ${renderRegisterSection(t)}
  `;

  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const homeSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: lang === 'ar' ? 'Tech Deutsch | تيك دويتش' : 'Tech Deutsch',
      inLanguage: lang,
      ...(base ? { url: `${base}${localeHref(lang, '/')}` } : {}),
      ...(base
        ? {
            potentialAction: {
              '@type': 'SearchAction',
              target: `${base}${localeHref(lang, '/courses/')}?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          }
        : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return renderLayout({
    t,
    pageTitle: '',
    description: t.metaDescription,
    routePath: '/',
    bodyHtml,
    extraJsonLd: homeSchemas,
  });
}

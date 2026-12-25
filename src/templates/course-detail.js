import { siteConfig, configuredWhatsapp } from '../data/site-config.js';
import { courses } from '../data/courses.js';
import { esc, localeHref, renderLayout } from './layout.js';
import { icon } from './icons.js';
import { renderRegisterFormCard } from './components.js';

const RELATED_MAP = {
  'core-a1': ['core-a2', 'speaking-lab', 'intensive-diploma'],
  'core-a2': ['core-b1', 'deutsch-im-alltag', 'speaking-lab'],
  'core-b1': ['core-b2', 'exam-prep', 'ausbildung-career'],
  'core-b2': ['core-c1', 'nursing-b2', 'exam-prep'],
  'core-c1': ['exam-prep', 'speaking-lab', 'private-3'],
  'intensive-diploma': ['exam-prep', 'nursing-b2', 'ausbildung-career'],
  'nursing-b2': ['core-b2', 'exam-prep', 'speaking-lab'],
  'ausbildung-career': ['core-b1', 'core-b2', 'exam-prep'],
  'speaking-lab': ['deutsch-im-alltag', 'private-3', 'core-b1'],
  'private-3': ['speaking-lab', 'exam-prep', 'core-b1'],
  'exam-prep': ['speaking-lab', 'core-b1', 'core-b2'],
  'deutsch-im-alltag': ['core-a2', 'speaking-lab', 'core-b1'],
};

export function renderCourseDetailPage(course, t) {
  const lang = t.lang;
  const c = course[lang];
  const d = t.courseDetail;
  const dirArrow = lang === 'ar' ? icon('arrowLeft', { size: 15 }) : icon('arrowRight', { size: 15 });

  const specRows = c.details
    .map((row) => `<tr><th scope="row">${esc(row.label)}</th><td>${esc(row.value)}</td></tr>`)
    .join('');

  const learnList = c.learn.map((item) => `<li>${esc(item)}</li>`).join('');
  const whyList = d.whyItems.map((item) => `<li>${esc(item)}</li>`).join('');

  const liveHoursText = course.meta?.liveHours
    ? /^\d+$/.test(String(course.meta.liveHours))
      ? `${course.meta.liveHours} ${lang === 'ar' ? 'ساعة مباشرة' : lang === 'de' ? 'Live-Stunden' : 'live hours'}`
      : course.meta.liveHours
    : '';
  const groupText = course.meta?.groupSize || '';
  const summaryFact =
    lang === 'ar'
      ? `ملخص سريع: برنامج «${c.title}» (${course.code}) يُقدّم أونلاين مباشر فقط مع مدرّس دون فروع حضورية${liveHoursText ? `، بإطار ${liveHoursText}` : ''}${groupText ? ` ومجموعة (${groupText})` : ''}. تُرسل المواعيد والرسوم كتابيًا حسب بلد الإقامة والدفعة قبل أي دفع.`
      : lang === 'de'
        ? `Kurzüberblick: „${c.title}“ (${course.code}) findet ausschließlich live online mit Lehrkraft ohne Präsenzstandorte statt${liveHoursText ? ` (${liveHoursText}` : ''}${groupText ? `, Gruppe: ${groupText})` : liveHoursText ? ')' : ''}. Termine und Gebühren werden vor der Zahlung schriftlich je Land bestätigt.`
        : `At a glance: ${c.title} (${course.code}) is delivered live online only with a teacher and zero physical branches${liveHoursText ? ` (${liveHoursText}` : ''}${groupText ? `, group size: ${groupText})` : liveHoursText ? ')' : ''}. Schedules and written fee quotes are confirmed per country before payment.`;

  const courseFaqHeading = lang === 'ar' ? 'أسئلة شائعة عن هذا البرنامج' : lang === 'de' ? 'Häufige Fragen zu diesem Kurs' : 'Program FAQ';
  const courseFaqItems =
    lang === 'ar'
      ? [
          {
            q: `هل يُقدّم برنامج «${c.shortTitle}» أونلاين أم في فروع حضورية؟`,
            a: 'البرنامج أونلاين مباشر فقط بقيادة مدرّس عبر الإنترنت. لا توجد فروع حضورية، مما يتيح لك الانضمام من بلدك حسب التوقيت المتاح.',
          },
          {
            q: `كم تبلغ رسوم برنامج «${c.shortTitle}» ومتى تبدأ الدفعة؟`,
            a: 'تُؤكّد الرسوم وتاريخ البدء كتابيًا حسب بلد الإقامة وحجم المجموعة قبل أي دفع، عبر واتساب أو نموذج الاستفسار أدناه.',
          },
          {
            q: `هل يشمل «${c.shortTitle}» إصدار شهادة امتحان رسمية؟`,
            a: 'تركّز تيك دويتش على التدريب المباشر والتصحيح العملي. تُجرى الامتحانات الرسمية وتصدر الشهادات المعتمدة من مراكز الامتحان الخارجية فقط.',
          },
        ]
      : lang === 'de'
        ? [
            {
              q: `Findet „${c.shortTitle}“ online oder vor Ort statt?`,
              a: 'Der Kurs findet ausschließlich live online mit Lehrkraft statt — ohne Präsenzfilialen, sodass du bequem aus deiner Zeitzone teilnimmst.',
            },
            {
              q: `Wie hoch sind die Gebühren für „${c.shortTitle}“ und wann startet die nächste Gruppe?`,
              a: 'Gebühren und Starttermine werden vor jeder Zahlung schriftlich je Wohnland und Gruppengröße bestätigt.',
            },
            {
              q: `Beinhaltet „${c.shortTitle}“ ein offizielles Prüfungszertifikat?`,
              a: 'Nein. Tech Deutsch bietet Live-Sprachtraining und gezieltes Feedback; offizielle Zertifikate vergeben ausschließlich anerkannte Prüfungszentren.',
            },
          ]
        : [
            {
              q: `Is ${c.shortTitle} held live online or in physical classrooms?`,
              a: 'It is strictly live online with a teacher and zero physical branches, so you can join from your local timezone.',
            },
            {
              q: `How are fees and start dates confirmed for ${c.shortTitle}?`,
              a: 'Official fee quotes and cohort start dates are confirmed in writing based on your country of residence before any payment.',
            },
            {
              q: `Does ${c.shortTitle} include an official exam certificate?`,
              a: 'Tech Deutsch focuses on live speaking instruction and feedback. Official exam certificates are issued externally by accredited exam centers.',
            },
          ];

  const courseFaqHtml = courseFaqItems
    .map(
      (item) => `<details>
        <summary><span>${esc(item.q)}</span><i class="td-faq-chev" aria-hidden="true">${icon('chevronDown', { size: 18 })}</i></summary>
        <p>${esc(item.a)}</p>
      </details>`
    )
    .join('');

  const relatedTitle = lang === 'ar' ? 'مسارات مكمّلة أو خطوتك التالية' : lang === 'de' ? 'Passende nächste Schritte' : 'Complementary & Next-Step Tracks';
  const relatedSlugs = RELATED_MAP[course.slug] || ['core-a1', 'speaking-lab', 'exam-prep'];
  const relatedTracksHtml = relatedSlugs
    .map((slug) => courses.find((item) => item.slug === slug))
    .filter(Boolean)
    .map((item) => {
      const rl = item[lang];
      const url = localeHref(lang, `/courses/${item.slug}/`);
      return `<article class="td-related-track-card">
        <span class="td-course-code" dir="ltr">${esc(item.code)}</span>
        <h3><a href="${esc(url)}">${esc(rl.shortTitle)}</a></h3>
        <p>${esc(rl.summary)}</p>
        <a class="td-region-card__link" href="${esc(url)}"><span>${esc(t.courses.learnMore)}</span>${dirArrow}</a>
      </article>`;
    })
    .join('');

  const waNum = configuredWhatsapp();
  const waPrefill =
    lang === 'ar'
      ? `مرحبًا تيك دويتش، أريد الاستفسار عن برنامج «${c.title}» (${t.deliveryBadge}).`
      : lang === 'de'
        ? `Hallo Tech Deutsch, ich interessiere mich für „${c.title}“ (${t.deliveryBadge}).`
        : `Hello Tech Deutsch, I would like to inquire about "${c.title}" (${t.deliveryBadge}).`;
  const waBtnHtml = waNum
    ? `<a class="td-btn td-btn--amber" href="https://wa.me/${esc(waNum)}?text=${encodeURIComponent(waPrefill)}" target="_blank" rel="noopener noreferrer">${esc(lang === 'ar' ? 'واتساب' : 'WhatsApp')}</a>`
    : '';

  const logoPrimary = lang === 'ar' ? '/assets/logos/TD-ar-Primary.svg' : '/assets/logos/TD-en-Primary.svg';
  const logoOnDark = lang === 'ar' ? '/assets/logos/TD-ar-OnDark.svg' : '/assets/logos/TD-en-OnDark.svg';

  const bodyHtml = `
    <!-- Section 1: Full-bleed Cover Banner -->
    <section class="td-detail-cover td-detail-cover--course">
      <div class="td-detail-cover__media">
        <img src="/assets/banners/${esc(course.banner)}" alt="${esc(c.title)}" width="1200" height="675" fetchpriority="high">
      </div>
    </section>

    <!-- Section 2: Course Intro Split -->
    <section class="td-course-intro td-container">
      <div class="td-detail-breadcrumb">
        <a href="${esc(localeHref(lang, '/'))}">Tech Deutsch</a>
        <span aria-hidden="true">/</span>
        <a href="${esc(localeHref(lang, '/courses/'))}">${esc(d.backToCourses)}</a>
        <span aria-hidden="true">/</span>
        <span class="td-mono">${esc(course.code)}</span>
      </div>
      <h1 class="td-detail-pill-title">${esc(c.title)}</h1>

      <div class="td-course-intro-grid">
        <div class="td-course-intro-visual">
          <img src="/assets/graphics/visual-course-intro.svg" alt="" aria-hidden="true" width="800" height="600" loading="lazy">
        </div>
        <div class="td-course-intro-copy">
          <span class="td-delivery-pill">${esc(d.onlineTag)}</span>
          <p>${esc(c.intro)}</p>
          <div class="td-sample-callout">
            <span class="td-mono">${esc(d.sampleTitle)}</span>
            <span class="td-de-line" lang="de" dir="ltr">${esc(course.sampleDe)}</span>
            <p>${esc(c.sampleExplain)}</p>
          </div>
          <div class="td-geo-summary td-geo-summary--compact">
            <p>${esc(summaryFact)}</p>
          </div>
          <div class="td-course-contact-buttons">
            <a class="td-btn td-btn--signal" href="#register">${esc(d.ctaPrimary)}</a>
            ${waBtnHtml}
            <a class="td-btn td-btn--outline-ink" href="${esc(localeHref(lang, '/courses/'))}">${esc(d.ctaSecondary)}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Course Details Alternating Split -->
    <section class="td-course-visual-section td-container">
      <div class="td-course-visual-copy">
        <h2>${esc(d.detailsTitle)}</h2>
        <table class="td-spec-table"><tbody>${specRows}</tbody></table>
      </div>
      <div class="td-course-visual-media">
        <img src="/assets/graphics/visual-course-details.svg" alt="" aria-hidden="true" width="800" height="680" loading="lazy">
      </div>
    </section>

    <!-- Section 4: What You Learn Reversed Split -->
    <section class="td-course-visual-section td-course-visual-section--reverse td-container">
      <div class="td-course-visual-media">
        <img src="/assets/graphics/visual-course-learn.svg" alt="" aria-hidden="true" width="800" height="680" loading="lazy">
      </div>
      <div class="td-course-visual-copy">
        <h2>${esc(d.learnTitle)}</h2>
        <ul class="td-detail-list">${learnList}</ul>
      </div>
    </section>

    <!-- Section 5: Why Tech Deutsch Brand Lockup -->
    <section class="td-course-why td-container">
      <div class="td-course-why-brand">
        <img class="td-logo-light" src="${logoPrimary}" alt="Tech Deutsch" width="260" height="60" loading="lazy">
        <img class="td-logo-dark" src="${logoOnDark}" alt="" aria-hidden="true" width="260" height="60" loading="lazy">
      </div>
      <div class="td-course-why-copy">
        <h2>${esc(d.whyTitle)}</h2>
        <ul class="td-detail-list">${whyList}</ul>
      </div>
    </section>

    <!-- Section 5.5: Next-Step Tracks & Course FAQ -->
    <section class="td-detail-section td-detail-section--alt">
      <div class="td-container">
        <h2 style="margin:0 0 20px;color:var(--td-heading-accent);font-size:clamp(1.4rem,2.2vw,1.9rem)">${esc(relatedTitle)}</h2>
        <div class="td-related-tracks-grid">${relatedTracksHtml}</div>
      </div>
    </section>

    <section class="td-faq td-course-faq">
      <div class="td-container">
        <h2>${esc(courseFaqHeading)}</h2>
        <div class="td-title-divider" aria-hidden="true"><span></span></div>
        <div class="td-faq-column td-faq-column--single">${courseFaqHtml}</div>
      </div>
    </section>

    <!-- Section 6: Centered Registration Card -->
    <section class="td-register" id="register">
      <div class="td-container">
        ${renderRegisterFormCard(t, { selectedSlug: course.slug, solo: true })}
      </div>
    </section>
  `;

  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const courseSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: c.title,
      description: c.summary,
      courseCode: course.code,
      courseMode: 'online',
      inLanguage: ['de', lang],
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'online',
        ...(course.meta?.schedule ? { courseWorkload: course.meta.schedule } : {}),
      },
      provider: {
        '@type': 'EducationalOrganization',
        name: lang === 'ar' ? 'Tech Deutsch | تيك دويتش' : 'Tech Deutsch',
        ...(base ? { url: `${base}/` } : {}),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: courseFaqItems.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Tech Deutsch', ...(base ? { item: `${base}${localeHref(lang, '/')}` } : {}) },
        { '@type': 'ListItem', position: 2, name: d.backToCourses, ...(base ? { item: `${base}${localeHref(lang, '/courses/')}` } : {}) },
        { '@type': 'ListItem', position: 3, name: c.title, ...(base ? { item: `${base}${localeHref(lang, `/courses/${course.slug}/`)}` } : {}) },
      ],
    },
  ];

  return renderLayout({
    t,
    pageTitle: c.title,
    description: c.summary,
    routePath: `/courses/${course.slug}/`,
    bodyHtml,
    extraJsonLd: courseSchemas,
  });
}

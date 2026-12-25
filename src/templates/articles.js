import { siteConfig } from '../data/site-config.js';
import { courses } from '../data/courses.js';
import { articles } from '../data/articles.js';
import { esc, localeHref, renderLayout } from './layout.js';
import { icon } from './icons.js';
import { renderRegisterSection } from './components.js';

export function renderArticlesIndexPage(t) {
  const lang = t.lang;
  const p = t.articlesPage;

  const cards = articles
    .map((art) => {
      const a = art[lang];
      const url = localeHref(lang, `/articles/${art.slug}/`);
      return `<article class="td-article-card">
        <a href="${esc(url)}">
          <img src="/assets/banners/${esc(art.banner)}" alt="${esc(a.title)}" width="1200" height="675" loading="lazy" decoding="async">
        </a>
        <div class="td-article-card__body">
          <div class="td-course-meta">
            <span class="td-course-code">${esc(art.tag)}</span>
            <span class="td-course-online">${esc(a.readTime)}</span>
          </div>
          <h2><a href="${esc(url)}">${esc(a.title)}</a></h2>
          <p>${esc(a.excerpt)}</p>
          <a href="${esc(url)}">${esc(p.readMore)} <span class="td-arrow-dir" aria-hidden="true">${lang === 'ar' ? '←' : '→'}</span></a>
        </div>
      </article>`;
    })
    .join('');

  const bodyHtml = `
    <section class="td-page-hero">
      <div class="td-container td-page-hero__inner">
        <span class="td-delivery-pill">${esc(p.heroEyebrow)}</span>
        <h1>${esc(p.heroTitle)}</h1>
        <p>${esc(p.heroSubtitle)}</p>
      </div>
    </section>

    <section class="td-detail-section">
      <div class="td-container">
        <div class="td-articles-grid">${cards}</div>
      </div>
    </section>

    ${renderRegisterSection(t)}
  `;

  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const collectionSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: p.heroTitle,
      description: p.heroSubtitle,
      inLanguage: lang,
      ...(base ? { url: `${base}${localeHref(lang, '/articles/')}` } : {}),
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: articles.map((art, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: art[lang].title,
          ...(base ? { url: `${base}${localeHref(lang, `/articles/${art.slug}/`)}` } : {}),
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Tech Deutsch', ...(base ? { item: `${base}${localeHref(lang, '/')}` } : {}) },
        { '@type': 'ListItem', position: 2, name: t.nav.articles, ...(base ? { item: `${base}${localeHref(lang, '/articles/')}` } : {}) },
      ],
    },
  ];

  return renderLayout({
    t,
    pageTitle: t.nav.articles,
    description: p.heroSubtitle,
    routePath: '/articles/',
    bodyHtml,
    extraJsonLd: collectionSchema,
  });
}

export function renderArticleDetailPage(article, t) {
  const lang = t.lang;
  const a = article[lang];
  const p = t.articlesPage;
  const relatedHeading = lang === 'ar' ? 'أدلة عملية ذات صلة' : lang === 'de' ? 'Weitere Lernhilfen' : 'Related Learning Guides';
  const relatedCoursesHeading = lang === 'ar' ? 'مسارات أونلاين مرتبطة بهذا الدليل' : lang === 'de' ? 'Passende Live-Online-Kurse' : 'Recommended Live Online Tracks';
  const faqHeading = lang === 'ar' ? 'أسئلة شائعة' : lang === 'de' ? 'Häufige Fragen' : 'Frequently Asked Questions';
  const updatedLabel = lang === 'ar' ? 'آخر تحديث' : lang === 'de' ? 'Aktualisiert' : 'Updated';
  const dirArrow = lang === 'ar' ? icon('arrowLeft', { size: 15 }) : icon('arrowRight', { size: 15 });

  const sectionsHtml = a.sections
    .map((sec) => {
      const tableHtml = sec.table
        ? `<div class="td-table-scroll"><table class="td-compare-table"><thead><tr>${sec.table.headers
            .map((h) => `<th scope="col">${esc(h)}</th>`)
            .join('')}</tr></thead><tbody>${sec.table.rows
            .map((row) => `<tr>${row.map((cell, ci) => (ci === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`)).join('')}</tr>`)
            .join('')}</tbody></table></div>`
        : '';
      return `<section>
        <h2>${esc(sec.heading)}</h2>
        <p>${esc(sec.body)}</p>
        ${tableHtml}
        ${sec.de ? `<div class="td-article-de-block"><span class="td-de-line" lang="de" dir="ltr">${esc(sec.de)}</span></div>` : ''}
      </section>`;
    })
    .join('');

  const faqItems = Array.isArray(a.faq) ? a.faq : [];
  const faqHtml = faqItems.length
    ? `<section class="td-article-faq">
        <h2>${esc(faqHeading)}</h2>
        <div class="td-faq-column td-faq-column--single">
          ${faqItems
            .map(
              (item) => `<details>
                <summary><span>${esc(item.q)}</span><i class="td-faq-chev" aria-hidden="true">${icon('chevronDown', { size: 18 })}</i></summary>
                <p>${esc(item.a)}</p>
              </details>`
            )
            .join('')}
        </div>
      </section>`
    : '';

  const linkedCourses = (article.relatedCourseSlugs || [])
    .map((slug) => courses.find((c) => c.slug === slug))
    .filter(Boolean);
  const coursesStripHtml = linkedCourses.length
    ? `<aside class="td-article-courses-strip" aria-label="${esc(relatedCoursesHeading)}">
        <h2>${esc(relatedCoursesHeading)}</h2>
        <div class="td-related-tracks-grid">
          ${linkedCourses
            .map((c) => {
              const cc = c[lang];
              const cUrl = localeHref(lang, `/courses/${c.slug}/`);
              return `<article class="td-related-track-card">
                <span class="td-course-code" dir="ltr">${esc(c.code)}</span>
                <h3><a href="${esc(cUrl)}">${esc(cc.shortTitle)}</a></h3>
                <p>${esc(cc.summary)}</p>
                <a class="td-region-card__link" href="${esc(cUrl)}"><span>${esc(t.courses.learnMore)}</span>${dirArrow}</a>
              </article>`;
            })
            .join('')}
        </div>
      </aside>`
    : '';

  const curIdx = articles.findIndex((item) => item.slug === article.slug);
  const relatedArticles = [];
  for (let i = 1; i <= 3 && i < articles.length; i += 1) {
    relatedArticles.push(articles[(curIdx + i) % articles.length]);
  }
  const relatedHtml = relatedArticles.length
    ? `<aside class="td-article-related" aria-label="${esc(relatedHeading)}">
        <h2>${esc(relatedHeading)}</h2>
        <div class="td-articles-grid td-articles-grid--related">
          ${relatedArticles
            .map((rel) => {
              const ra = rel[lang];
              const rUrl = localeHref(lang, `/articles/${rel.slug}/`);
              return `<article class="td-article-card">
                <div class="td-article-card__body">
                  <div class="td-course-meta">
                    <span class="td-course-code">${esc(rel.tag)}</span>
                    <span class="td-course-online">${esc(ra.readTime)}</span>
                  </div>
                  <h3><a href="${esc(rUrl)}">${esc(ra.title)}</a></h3>
                  <p>${esc(ra.excerpt)}</p>
                </div>
              </article>`;
            })
            .join('')}
        </div>
      </aside>`
    : '';

  const bodyHtml = `
    <section class="td-detail-cover">
      <div class="td-container">
        <div class="td-detail-cover__media">
          <img src="/assets/banners/${esc(article.banner)}" alt="${esc(a.title)}" width="1200" height="675">
        </div>
      </div>
    </section>

    <div class="td-detail-title-band">
      <div class="td-container">
        <div class="td-detail-breadcrumb">
          <a href="${esc(localeHref(lang, '/articles/'))}">${esc(p.backToList)}</a>
          <span aria-hidden="true">/</span>
          <span class="td-mono">${esc(article.tag)}</span>
          <span aria-hidden="true">·</span>
          <span>${esc(a.readTime)}</span>
          ${article.date ? `<span aria-hidden="true">·</span><span>${esc(updatedLabel)}: <time datetime="${esc(article.date)}">${esc(article.date)}</time></span>` : ''}
        </div>
        <h1 class="td-detail-pill-title">${esc(a.title)}</h1>
      </div>
    </div>

    <section class="td-detail-section">
      <div class="td-container">
        <article class="td-article-body">
          <p class="td-article-lead">${esc(a.excerpt)}</p>
          ${sectionsHtml}
          ${faqHtml}
          <div style="margin-top:32px">
            <a class="td-btn td-btn--outline-ink" href="${esc(localeHref(lang, '/articles/'))}">${esc(p.backToList)}</a>
          </div>
          ${coursesStripHtml}
          ${relatedHtml}
        </article>
      </div>
    </section>

    ${renderRegisterSection(t)}
  `;

  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const articleUrl = base ? `${base}${localeHref(lang, `/articles/${article.slug}/`)}` : '';
  const articleSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.excerpt,
      inLanguage: lang,
      ...(article.date ? { datePublished: article.date, dateModified: article.date } : {}),
      ...(articleUrl ? { mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl } } : {}),
      ...(base ? { image: `${base}/assets/graphics/Conversation-01.jpg` } : {}),
      author: { '@type': 'Organization', name: 'Tech Deutsch', ...(base ? { url: `${base}/` } : {}) },
      publisher: {
        '@type': 'Organization',
        name: 'Tech Deutsch',
        ...(base ? { logo: { '@type': 'ImageObject', url: `${base}/assets/logos/TD-App-512.png` } } : {}),
      },
    },
    ...(faqItems.length
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqItems.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
        ]
      : []),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Tech Deutsch', ...(base ? { item: `${base}${localeHref(lang, '/')}` } : {}) },
        { '@type': 'ListItem', position: 2, name: p.backToList, ...(base ? { item: `${base}${localeHref(lang, '/articles/')}` } : {}) },
        { '@type': 'ListItem', position: 3, name: a.title, ...(articleUrl ? { item: articleUrl } : {}) },
      ],
    },
  ];

  return renderLayout({
    t,
    pageTitle: a.title,
    description: a.excerpt,
    routePath: `/articles/${article.slug}/`,
    ogType: 'article',
    bodyHtml,
    extraJsonLd: articleSchemas,
  });
}

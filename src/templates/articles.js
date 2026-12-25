import { siteConfig } from '../data/site-config.js';
import { articles } from '../data/articles.js';
import { esc, localeHref, renderLayout } from './layout.js';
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
  const updatedLabel = lang === 'ar' ? 'آخر تحديث' : lang === 'de' ? 'Aktualisiert' : 'Updated';

  const sectionsHtml = a.sections
    .map(
      (sec) => `<section>
        <h2>${esc(sec.heading)}</h2>
        <p>${esc(sec.body)}</p>
        ${sec.de ? `<div class="td-article-de-block"><span class="td-de-line" lang="de" dir="ltr">${esc(sec.de)}</span></div>` : ''}
      </section>`
    )
    .join('');

  const relatedArticles = articles.filter((item) => item.slug !== article.slug).slice(0, 2);
  const relatedHtml = relatedArticles.length
    ? `<aside class="td-article-related" aria-label="${esc(relatedHeading)}" style="margin-top:40px;padding-top:28px;border-top:1px solid var(--td-border, rgba(19,44,61,0.12))">
        <h2 style="font-size:1.15rem;margin:0 0 16px">${esc(relatedHeading)}</h2>
        <div class="td-articles-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px">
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
                  <h3 style="font-size:1rem;margin:8px 0"><a href="${esc(rUrl)}">${esc(ra.title)}</a></h3>
                  <p style="font-size:.92rem">${esc(ra.excerpt)}</p>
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
          <p style="font-size:1.08rem;font-weight:700;margin:0 0 28px">${esc(a.excerpt)}</p>
          ${sectionsHtml}
          <div style="margin-top:32px">
            <a class="td-btn td-btn--outline-ink" href="${esc(localeHref(lang, '/articles/'))}">${esc(p.backToList)}</a>
          </div>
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

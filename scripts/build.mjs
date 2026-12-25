import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { siteConfig } from '../src/data/site-config.js';
import { i18n } from '../src/data/i18n.js';
import { courses } from '../src/data/courses.js';
import { services } from '../src/data/services.js';
import { articles } from '../src/data/articles.js';
import { markets } from '../src/data/markets.js';

import { localeHref } from '../src/templates/layout.js';
import { renderHomePage } from '../src/templates/home.js';
import { renderCoursesPage } from '../src/templates/courses.js';
import { renderCourseDetailPage } from '../src/templates/course-detail.js';
import { renderServiceDetailPage } from '../src/templates/service-detail.js';
import { renderAboutPage } from '../src/templates/about.js';
import { renderContactPage } from '../src/templates/contact.js';
import { renderArticlesIndexPage, renderArticleDetailPage } from '../src/templates/articles.js';
import { renderMarketsHubPage, renderMarketDetailPage } from '../src/templates/markets.js';
import { renderTermsPage, renderPrivacyPage } from '../src/templates/legal.js';
import { renderNotFoundPage } from '../src/templates/not-found.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcAssetsDir = path.join(rootDir, 'src', 'assets');
const distDir = path.join(rootDir, 'dist');

// 1) Clean dist/ and copy assets/
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });
fs.cpSync(srcAssetsDir, path.join(distDir, 'assets'), { recursive: true });

const writtenRoutes = [];

function mapRootRelative(rawUrl, rootPrefix) {
  if (!rawUrl.startsWith('/') || rawUrl.startsWith('//')) return rawUrl;
  const hashIdx = rawUrl.indexOf('#');
  const hashPart = hashIdx >= 0 ? rawUrl.slice(hashIdx) : '';
  const beforeHash = hashIdx >= 0 ? rawUrl.slice(0, hashIdx) : rawUrl;
  const qIdx = beforeHash.indexOf('?');
  const queryPart = qIdx >= 0 ? beforeHash.slice(qIdx) : '';
  const basePath = qIdx >= 0 ? beforeHash.slice(0, qIdx) : beforeHash;

  let mapped;
  if (basePath === '/') {
    mapped = `${rootPrefix}index.html`;
  } else if (basePath.endsWith('/')) {
    mapped = `${rootPrefix}${basePath.slice(1)}index.html`;
  } else {
    mapped = `${rootPrefix}${basePath.slice(1)}`;
  }
  return `${mapped}${queryPart}${hashPart}`;
}

function toRelativeUrls(html, relDir) {
  const depth = relDir ? relDir.split('/').filter(Boolean).length : 0;
  const rootPrefix = depth === 0 ? './' : '../'.repeat(depth);

  let out = html.replace(
    /\b(href|src|data-search-url)="(\/[^"]*)"/g,
    (full, attr, rawUrl) => {
      if (rawUrl.startsWith('//')) return full;
      return `${attr}="${mapRootRelative(rawUrl, rootPrefix)}"`;
    }
  );

  out = out.replace(/\bsrcset="([^"]*)"/g, (full, srcsetVal) => {
    const rewritten = srcsetVal
      .split(',')
      .map((entry) => {
        const trimmed = entry.trim();
        if (!trimmed) return trimmed;
        const parts = trimmed.split(/\s+/);
        parts[0] = mapRootRelative(parts[0], rootPrefix);
        return parts.join(' ');
      })
      .join(', ');
    return `srcset="${rewritten}"`;
  });

  return out;
}

function writeRoute(lang, subPath, html) {
  const urlPath = localeHref(lang, subPath);
  const relDir = urlPath === '/' ? '' : urlPath.replace(/^\//, '').replace(/\/$/, '');
  const outDir = relDir ? path.join(distDir, relDir) : distDir;
  fs.mkdirSync(outDir, { recursive: true });
  const relativeHtml = toRelativeUrls(html, relDir);
  fs.writeFileSync(path.join(outDir, 'index.html'), relativeHtml, 'utf8');
  writtenRoutes.push(urlPath);
}

// 2) Render all 3 languages (ar at /, en at /en/, de at /de/)
for (const lang of siteConfig.brand.languages) {
  const t = i18n[lang];

  writeRoute(lang, '/', renderHomePage(t));
  writeRoute(lang, '/courses/', renderCoursesPage(t));
  for (const course of courses) {
    writeRoute(lang, `/courses/${course.slug}/`, renderCourseDetailPage(course, t));
  }
  for (const service of services) {
    writeRoute(lang, `/services/${service.slug}/`, renderServiceDetailPage(service, t));
  }
  writeRoute(lang, '/about/', renderAboutPage(t));
  writeRoute(lang, '/contact/', renderContactPage(t));
  writeRoute(lang, '/articles/', renderArticlesIndexPage(t));
  for (const article of articles) {
    writeRoute(lang, `/articles/${article.slug}/`, renderArticleDetailPage(article, t));
  }
  writeRoute(lang, '/learn/', renderMarketsHubPage(t));
  for (const market of markets) {
    writeRoute(lang, `/learn/${market.slug}/`, renderMarketDetailPage(market, t));
  }
  writeRoute(lang, '/terms/', renderTermsPage(t));
  writeRoute(lang, '/privacy-policy/', renderPrivacyPage(t));
}

// 3) Multilingual sitemap.xml (with xhtml:link hreflang), robots.txt, llms.txt & site.webmanifest
const baseUrl = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : 'https://REPLACE-WITH-VERIFIED-DOMAIN.example';
const buildDate = new Date().toISOString().slice(0, 10);

function routeSubPath(urlPath) {
  if (urlPath === '/en/' || urlPath === '/de/') return '/';
  if (urlPath.startsWith('/en/')) return urlPath.slice(3);
  if (urlPath.startsWith('/de/')) return urlPath.slice(3);
  return urlPath;
}

const sitemapEntries = writtenRoutes
  .map((r) => {
    const sub = routeSubPath(r);
    const alts = ['ar', 'en', 'de']
      .map((code) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${baseUrl}${localeHref(code, sub)}" />`)
      .join('\n');
    const xdef = `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${localeHref('ar', sub)}" />`;
    return `  <url>\n    <loc>${baseUrl}${r}</loc>\n    <lastmod>${buildDate}</lastmod>\n${alts}\n${xdef}\n  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

const robotsTxt = siteConfig.brand.siteUrl
  ? `User-agent: *\nAllow: /\n\n# AI Search & GEO Discovery\n# llms.txt: ${baseUrl}/llms.txt\n# llms-full.txt: ${baseUrl}/llms-full.txt\n\nSitemap: ${baseUrl}/sitemap.xml\n`
  : `User-agent: *\nAllow: /\n# Update Sitemap URL once a verified domain is owned in src/data/site-config.js\n`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

// AI-SEO / GEO discovery files (llms.txt & llms-full.txt) — strictly online-only, zero unapproved prices
const llmsLines = [
  '# Tech Deutsch | تيك دويتش',
  '',
  '> Live online-only German language academy (CEFR A1–C1, Speaking Lab, Private 3, Exam Prep, Nursing B2 Pflege, Ausbildung & Career German) serving Arabic-speaking learners across Egypt, Saudi Arabia, Qatar, UAE, Iraq, Syria, Algeria, and Germany/Europe since 2020.',
  '',
  `- Full machine-readable reference: ${baseUrl}/llms-full.txt`,
  `- Last updated: ${buildDate}`,
  '',
  '## Key Facts',
  '- Delivery format: **Live Online Only** (`أونلاين فقط` / `Online Only` / `Nur online`). No physical classrooms or branches.',
  '- Teaching method: Teacher-led live speaking sessions; students speak, receive clear correction, and retry. Optional AI review tools support practice between sessions and never replace the teacher or receive student audio.',
  '- Languages of this site: Arabic RTL (`/`), English LTR (`/en/`), German LTR (`/de/`).',
  '- Pricing & enrollment: Confirmed in writing per country of residence, cohort schedule, and seat availability before any payment via official WhatsApp or Telegram.',
  '- Exam preparation: Structured speaking and exam training only; Tech Deutsch does not issue official exam certificates or guarantee exam results.',
  '',
  '## Official Channels',
  siteConfig.links.whatsappNumber ? `- WhatsApp: https://wa.me/${siteConfig.links.whatsappNumber} (${siteConfig.links.phoneDisplay})` : null,
  siteConfig.links.telegramChannel ? `- Telegram: ${siteConfig.links.telegramChannel}` : null,
  ...siteConfig.links.socials
    .filter((s) => s.href && s.id !== 'telegram')
    .map((s) => `- ${s.label}: ${s.href}`),
  '',
  '## Core Pages',
  `- Home (AR): ${baseUrl}/`,
  `- Home (EN): ${baseUrl}/en/`,
  `- Home (DE): ${baseUrl}/de/`,
  `- All Courses (AR): ${baseUrl}/courses/`,
  `- All Courses (EN): ${baseUrl}/en/courses/`,
  `- All Courses (DE): ${baseUrl}/de/courses/`,
  `- About (AR / EN / DE): ${baseUrl}/about/ | ${baseUrl}/en/about/ | ${baseUrl}/de/about/`,
  `- Contact & Registration (AR / EN / DE): ${baseUrl}/contact/ | ${baseUrl}/en/contact/ | ${baseUrl}/de/contact/`,
  `- Learning Guides (AR / EN / DE): ${baseUrl}/articles/ | ${baseUrl}/en/articles/ | ${baseUrl}/de/articles/`,
  `- Online Regions Hub (AR / EN / DE): ${baseUrl}/learn/ | ${baseUrl}/en/learn/ | ${baseUrl}/de/learn/`,
  '',
  `## Online Learner Regions & Timezones (${markets.length} Markets)`,
  ...markets.map((m) => `- [${m.en.name} (${m.tz})](${baseUrl}/en/learn/${m.slug}/) | [AR](${baseUrl}/learn/${m.slug}/) | [DE](${baseUrl}/de/learn/${m.slug}/): ${m.en.heroLead}`),
  '',
  `## Programs (${courses.length} Live Online Tracks)`,
  ...courses.map((c) => `- [${c.en.title} (${c.code})](${baseUrl}/en/courses/${c.slug}/) | [AR](${baseUrl}/courses/${c.slug}/) | [DE](${baseUrl}/de/courses/${c.slug}/): ${c.en.summary}`),
  '',
  `## Services (${services.length})`,
  ...services.map((s) => `- [${s.en.title}](${baseUrl}/en/services/${s.slug}/) | [AR](${baseUrl}/services/${s.slug}/) | [DE](${baseUrl}/de/services/${s.slug}/): ${s.en.lead}`),
  '',
  `## Learning Guides & Articles (${articles.length})`,
  ...articles.map((a) => `- [${a.en.title}](${baseUrl}/en/articles/${a.slug}/) | [AR](${baseUrl}/articles/${a.slug}/) | [DE](${baseUrl}/de/articles/${a.slug}/): ${a.en.excerpt}`),
  '',
].filter((line) => line !== null);
fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsLines.join('\n'), 'utf8');

const llmsFullLines = [
  '# Tech Deutsch | تيك دويتش — Full AI Reference (llms-full.txt)',
  '',
  `> Last updated: ${buildDate}. Official machine-readable reference for Tech Deutsch, a live online-only German language academy serving Arabic-speaking learners worldwide since 2020.`,
  '',
  '## 1. Identity & Operational Guardrails',
  '- Brand: Tech Deutsch (تيك دويتش)',
  '- Format: **Live Online Only** — zero physical branches, zero physical classrooms.',
  '- Markets served (timezone-aligned live cohorts): Egypt, Saudi Arabia, Qatar, UAE, Iraq, Syria, Algeria, and Germany/Europe.',
  '- Pedagogy: Teacher-led live speaking practice; students speak first, receive one focused correction, and retry immediately.',
  '- AI Boundary: Optional AI review prompts support independent practice between classes; AI never replaces the human teacher and never receives student voice recordings.',
  '- Pricing Policy: Fees are never guessed or generalized; official written quotes are sent per country of residence, track, and cohort availability before payment.',
  '- Exam Disclaimer: Exam Prep trains learners on task structure and speaking fluency; Tech Deutsch does not issue official exam certificates or guarantee exam pass outcomes.',
  '',
  '## 2. Program Comparison Matrix (12 Live Online Tracks)',
  '| Program | Code | Duration | Live Hours | Group Size | EN URL |',
  '| --- | --- | --- | --- | --- | --- |',
  ...courses.map(
    (c) =>
      `| ${c.en.shortTitle} | ${c.code} | ${c.meta?.durationWeeks || '—'} | ${c.meta?.liveHours || '—'} | ${c.meta?.groupSize || '—'} | ${baseUrl}/en/courses/${c.slug}/ |`
  ),
  '',
  '## 3. Complete Course Catalog (12 Live Online Programs)',
  ...courses.flatMap((c) => [
    '',
    `### ${c.en.title} (${c.code}) — ${c.ar.title}`,
    `- URLs: EN ${baseUrl}/en/courses/${c.slug}/ | AR ${baseUrl}/courses/${c.slug}/ | DE ${baseUrl}/de/courses/${c.slug}/`,
    `- Summary: ${c.en.summary}`,
    `- Overview: ${c.en.intro}`,
    `- Key Specs: ${(c.en.details || []).map((d) => `${d.label}: ${d.value}`).join(' | ')}`,
    `- Outcomes: ${(c.en.learn || []).join(' ')}`,
  ]),
  '',
  `## 4. Online Learner Regions & Timezones (${markets.length} Markets)`,
  ...markets.flatMap((m) => [
    '',
    `### ${m.en.name} (${m.tz}) — ${m.ar.name}`,
    `- URLs: EN ${baseUrl}/en/learn/${m.slug}/ | AR ${baseUrl}/learn/${m.slug}/ | DE ${baseUrl}/de/learn/${m.slug}/`,
    `- Overview: ${m.en.quickAnswer}`,
    `- Recommended Tracks: ${m.recommendedSlugs.join(', ')}`,
  ]),
  '',
  `## 5. Academy Services (${services.length})`,
  ...services.flatMap((s) => [
    '',
    `### ${s.en.title} — ${s.ar.title}`,
    `- URLs: EN ${baseUrl}/en/services/${s.slug}/ | AR ${baseUrl}/services/${s.slug}/ | DE ${baseUrl}/de/services/${s.slug}/`,
    `- Summary: ${s.en.lead}`,
    `- Details: ${s.en.intro || ''}`,
  ]),
  '',
  '## 6. Frequently Asked Questions (English)',
  ...(i18n.en.faq?.items || []).flatMap((item) => ['', `### ${item.q}`, item.a]),
  '',
  '## 7. الأسئلة الشائعة (Arabic)',
  ...(i18n.ar.faq?.items || []).flatMap((item) => ['', `### ${item.q}`, item.a]),
  '',
  `## 8. Practical Learning Guides (${articles.length})`,
  ...articles.flatMap((a) => [
    '',
    `### ${a.en.title} (${a.tag}, ${a.date})`,
    `- URLs: EN ${baseUrl}/en/articles/${a.slug}/ | AR ${baseUrl}/articles/${a.slug}/ | DE ${baseUrl}/de/articles/${a.slug}/`,
    `- Takeaway: ${a.en.excerpt}`,
    ...a.en.sections.map((sec) => `- ${sec.heading}: ${sec.body}${sec.de ? ` (DE: "${sec.de}")` : ''}`),
  ]),
  '',
];
fs.writeFileSync(path.join(distDir, 'llms-full.txt'), llmsFullLines.join('\n'), 'utf8');

// Web App Manifest (site.webmanifest)
const webManifest = {
  name: 'Tech Deutsch | تيك دويتش',
  short_name: 'Tech Deutsch',
  description: i18n.ar.metaDescription,
  start_url: './',
  display: 'standalone',
  background_color: '#F6F4EF',
  theme_color: '#132C3D',
  icons: [
    { src: './assets/logos/TD-App-180.png', sizes: '180x180', type: 'image/png' },
    { src: './assets/logos/TD-App-512.png', sizes: '512x512', type: 'image/png' },
  ],
};
fs.writeFileSync(path.join(distDir, 'site.webmanifest'), JSON.stringify(webManifest, null, 2) + '\n', 'utf8');

fs.writeFileSync(path.join(distDir, '404.html'), renderNotFoundPage(), 'utf8');
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

console.log(`Built ${writtenRoutes.length} HTML pages + 404.html + llms.txt + llms-full.txt + site.webmanifest + sitemap.xml + robots.txt into ${distDir}`);

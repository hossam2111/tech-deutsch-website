import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { siteConfig } from '../src/data/site-config.js';
import { i18n } from '../src/data/i18n.js';
import { courses } from '../src/data/courses.js';
import { services } from '../src/data/services.js';
import { articles } from '../src/data/articles.js';

import { localeHref } from '../src/templates/layout.js';
import { renderHomePage } from '../src/templates/home.js';
import { renderCoursesPage } from '../src/templates/courses.js';
import { renderCourseDetailPage } from '../src/templates/course-detail.js';
import { renderServiceDetailPage } from '../src/templates/service-detail.js';
import { renderAboutPage } from '../src/templates/about.js';
import { renderContactPage } from '../src/templates/contact.js';
import { renderArticlesIndexPage, renderArticleDetailPage } from '../src/templates/articles.js';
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
  writeRoute(lang, '/terms/', renderTermsPage(t));
  writeRoute(lang, '/privacy-policy/', renderPrivacyPage(t));
}

// 3) sitemap.xml & robots.txt
const baseUrl = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : 'https://REPLACE-WITH-VERIFIED-DOMAIN.example';
const sitemapEntries = writtenRoutes
  .map((r) => `  <url><loc>${baseUrl}${r}</loc></url>`)
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

const robotsTxt = siteConfig.brand.siteUrl
  ? `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`
  : `User-agent: *\nAllow: /\n# Update Sitemap URL once a verified domain is owned in src/data/site-config.js\n`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(distDir, '404.html'), renderNotFoundPage(), 'utf8');
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

console.log(`Built ${writtenRoutes.length} HTML pages + 404.html + assets + sitemap.xml + robots.txt into ${distDir}`);

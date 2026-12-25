import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteConfig, configuredUrl, configuredChannelHref } from '../src/data/site-config.js';
import { courses } from '../src/data/courses.js';
import { services } from '../src/data/services.js';
import { articles } from '../src/data/articles.js';
import { markets } from '../src/data/markets.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const allHtmlFiles = walkHtml(distDir);
const notFoundFile = path.join(distDir, '404.html');
const files = allHtmlFiles.filter((f) => path.resolve(f) !== path.resolve(notFoundFile));
// 8 fixed routes per lang: /, /courses/, /about/, /contact/, /articles/, /learn/, /terms/, /privacy-policy/
const expectedPages = (8 + courses.length + services.length + articles.length + markets.length) * siteConfig.brand.languages.length;
if (files.length !== expectedPages) {
  console.error(`Expected ${expectedPages} route HTML pages, found ${files.length}`);
  process.exit(1);
}
if (!fs.existsSync(notFoundFile)) {
  console.error('Missing branded 404.html in dist/');
  process.exit(1);
}

const forbidden = [
  /dkw-akademie/i,
  /techdeutsch\.com/i,
  /Maadi Branch/i,
  /Dokki Branch/i,
  /\bOffline\b/i,
];

const expectedBanners = [
  'core-a1.svg',
  'core-a2.svg',
  'core-b1.svg',
  'core-b2.svg',
  'core-c1.svg',
  'intensive-diploma.svg',
  'nursing-b2.svg',
  'ausbildung-career.svg',
  'speaking-lab.svg',
  'private-3.svg',
  'exam-prep.svg',
  'deutsch-im-alltag.svg',
  'placement.svg',
  'speaking-club.svg',
  'exam-training.svg',
  'ai-practice.svg',
  'student-guide.svg',
];

const expectedVisuals = [
  'visual-course-intro.svg',
  'visual-course-details.svg',
  'visual-course-learn.svg',
  'visual-service-intro.svg',
  'visual-service-detail.svg',
];

const forbiddenBannerText = [
  /dkw-akademie/i,
  /techdeutsch\.com/i,
  /ONLINE ONLY/i,
  /12 WEEKS/i,
  /14 WEEKS/i,
  /2 UNITS/i,
  /8 WEEKS/i,
  /4 SESSIONS/i,
  /ROLE ROTATION/i,
  /TASK SIMULATION/i,
  /TRAINING ONLY/i,
  /Short Modules/i,
  /SERVICE \//i,
  /Start at the/i,
  /right level/i,
  /Speak first/i,
  /Retry stronger/i,
  /Structured/i,
  /exam practice/i,
  /Teacher leads/i,
  /AI supports/i,
  /PRIVACY FIRST/i,
  /Optional roleplay prompts/i,
  /Ready for your/i,
  /first online class/i,
  /TIMEZONE/i,
  /AUDIO TEST/i,
  /ATTENDANCE NOTE/i,
  /TD CORE/i,
  /TD PRIVATE/i,
  /TD EXAM/i,
  /TD ALLTAG/i,
  /TD SPEAKING LAB/i,
  /[\u0600-\u06FF]/,
];

const hasLogin = Boolean(configuredUrl(siteConfig.links.portalLogin));
const hasNewsletter = Boolean(configuredUrl(siteConfig.links.newsletterUrl));
const hasSocials = (siteConfig.links.socials || []).some((s) => Boolean(configuredUrl(s.href)));
const hasChannel = Boolean(configuredChannelHref());

const broken = [];
const fragmentErrors = [];
const placeholderErrors = [];
const policyViolations = [];
const langErrors = [];
const rootAbsErrors = [];
const assetErrors = [];

const refRegex = /\b(?:href|src|data-search-url)="([^"]+)"/g;
const srcsetRegex = /\bsrcset="([^"]+)"/g;
const idRegex = /\bid="([^"]+)"/g;

function checkLocalTarget(file, rel, raw, label) {
  if (
    !raw ||
    raw.startsWith('#') ||
    raw.startsWith('http://') ||
    raw.startsWith('https://') ||
    raw.startsWith('mailto:') ||
    raw.startsWith('tel:') ||
    raw.startsWith('data:')
  ) {
    return;
  }
  const clean = raw.split('#')[0].split('?')[0];
  if (clean.startsWith('/') && !clean.startsWith('//')) {
    rootAbsErrors.push(`${rel} [${label}] -> ${raw}`);
    return;
  }
  const target = path.resolve(path.dirname(file), clean);
  if (!target.startsWith(distDir) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    broken.push(`${rel} [${label}] -> ${raw} (missing ${path.relative(distDir, target)})`);
  }
}

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(distDir, file).replace(/\\/g, '/');

  // 1) Check lang/dir & required delivery badge
  const isEn = rel.startsWith('en/');
  const isDe = rel.startsWith('de/');
  const expectedLang = isEn ? 'en' : isDe ? 'de' : 'ar';
  const expectedDir = expectedLang === 'ar' ? 'rtl' : 'ltr';
  const expectedBadge = expectedLang === 'ar' ? 'أونلاين مباشر' : 'Live Online';

  if (!html.includes(`<html lang="${expectedLang}" dir="${expectedDir}">`)) {
    langErrors.push(`${rel}: missing lang="${expectedLang}" dir="${expectedDir}"`);
  }
  if (!html.includes(expectedBadge)) {
    langErrors.push(`${rel}: missing delivery badge "${expectedBadge}"`);
  }

  // 2) Forbidden brand/policy patterns
  for (const rx of forbidden) {
    if (rx.test(html)) {
      policyViolations.push(`${rel}: matched forbidden pattern ${rx}`);
    }
  }

  // 3) Config-driven placeholder hygiene
  if (!hasLogin && (html.includes('td-login-link') || html.includes('td-m-login'))) {
    placeholderErrors.push(`${rel}: unconfigured login link rendered`);
  }
  if (!hasNewsletter && (html.includes('td-subscribe-link') || html.includes('td-footer-newsletter'))) {
    placeholderErrors.push(`${rel}: unconfigured newsletter/subscribe control rendered`);
  }
  if (!hasSocials && html.includes('td-footer-social')) {
    placeholderErrors.push(`${rel}: unconfigured footer socials rendered`);
  }
  if (!hasChannel && html.includes('data-channel-link')) {
    placeholderErrors.push(`${rel}: unconfigured data-channel-link rendered`);
  }
  if (/data-channel-link[^>]*href="#register"/i.test(html)) {
    placeholderErrors.push(`${rel}: data-channel-link points to #register`);
  }

  // 4) Collect page IDs for fragment validation
  const pageIds = new Set();
  idRegex.lastIndex = 0;
  let idMatch;
  while ((idMatch = idRegex.exec(html)) !== null) {
    pageIds.add(idMatch[1]);
  }

  // 5) Check href/src/data-search-url & same-page fragments
  refRegex.lastIndex = 0;
  let match;
  while ((match = refRegex.exec(html)) !== null) {
    const raw = match[1];
    if (raw.startsWith('#')) {
      const frag = raw.slice(1);
      if (!frag || !pageIds.has(frag)) {
        fragmentErrors.push(`${rel}: broken fragment ${raw}`);
      }
      continue;
    }
    checkLocalTarget(file, rel, raw, 'ref');
  }

  // 6) Check srcset candidates
  srcsetRegex.lastIndex = 0;
  let ssMatch;
  while ((ssMatch = srcsetRegex.exec(html)) !== null) {
    const candidates = ssMatch[1].split(',').map((c) => c.trim()).filter(Boolean);
    for (const candidate of candidates) {
      const urlPart = candidate.split(/\s+/)[0];
      checkLocalTarget(file, rel, urlPart, 'srcset');
    }
  }

  // 6b) SEO & social card hygiene (canonical, hreflang x-default, og:locale:alternate, twitter:card, raster og:image)
  if (siteConfig.brand.siteUrl && !html.includes('<link rel="canonical"')) {
    assetErrors.push(`${rel}: missing canonical link`);
  }
  if (!html.includes('hreflang="x-default"')) {
    assetErrors.push(`${rel}: missing hreflang="x-default"`);
  }
  if (!html.includes('property="og:locale:alternate"')) {
    assetErrors.push(`${rel}: missing og:locale:alternate meta`);
  }
  if (!html.includes('name="twitter:card"')) {
    assetErrors.push(`${rel}: missing twitter:card meta`);
  }
  if (/property="og:image" content="[^"]+\.svg"/i.test(html)) {
    assetErrors.push(`${rel}: og:image points to SVG (social crawlers require raster JPG/PNG)`);
  }

  // 6b2) Validate every JSON-LD script parses cleanly
  const ldRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let ldMatch;
  while ((ldMatch = ldRegex.exec(html)) !== null) {
    try {
      JSON.parse(ldMatch[1]);
    } catch (err) {
      assetErrors.push(`${rel}: invalid JSON-LD (${err.message})`);
    }
  }
}

// 6c) Verify 404.html policy & markup
{
  const html404 = fs.readFileSync(notFoundFile, 'utf8');
  for (const rx of forbidden) {
    if (rx.test(html404)) {
      policyViolations.push(`404.html: matched forbidden pattern ${rx}`);
    }
  }
  if (!html404.includes('أونلاين مباشر') || !html404.includes('#FFBF35')) {
    assetErrors.push('404.html: missing brand delivery badge or Amber #FFBF35 mark');
  }
}

// 7) Check optimized Conversation JPGs and absence of multi-MB PNGs
const graphicsDir = path.join(distDir, 'assets', 'graphics');
const expectedJpgs = [
  'Conversation-01.jpg',
  'Conversation-01-640.jpg',
  'Conversation-02.jpg',
  'Conversation-02-640.jpg',
];
const MAX_JPG_BYTES = 220 * 1024;
for (const jpg of expectedJpgs) {
  const full = path.join(graphicsDir, jpg);
  if (!fs.existsSync(full)) {
    assetErrors.push(`Missing optimized image: assets/graphics/${jpg}`);
  } else {
    const sz = fs.statSync(full).size;
    if (sz === 0 || sz > MAX_JPG_BYTES) {
      assetErrors.push(`Image byte budget violated: assets/graphics/${jpg} (${sz} bytes > ${MAX_JPG_BYTES})`);
    }
  }
}
for (const entry of fs.readdirSync(graphicsDir)) {
  if (/^Conversation-.*\.png$/i.test(entry)) {
    assetErrors.push(`Legacy unoptimized PNG still present: assets/graphics/${entry}`);
  }
}

// 8) Check 13 banners & 5 editorial SVG visuals
const bannersDir = path.join(distDir, 'assets', 'banners');
function verifySvg(dir, fileName, kind) {
  const full = path.join(dir, fileName);
  if (!fs.existsSync(full)) {
    assetErrors.push(`Missing ${kind}: ${fileName}`);
    return;
  }
  const svg = fs.readFileSync(full, 'utf8');
  if (!svg.includes('<svg') || !svg.includes('</svg>')) {
    assetErrors.push(`Invalid SVG markup (${kind}): ${fileName}`);
  }
  for (const rx of forbiddenBannerText) {
    if (rx.test(svg)) {
      policyViolations.push(`${kind}/${fileName}: matched forbidden SVG pattern ${rx}`);
    }
  }
  // Enforce Brand Book Amber #FFBF35 on official bubbleMark period dots (cx="72" cy="60" r="8")
  const circleRegex = /<circle\b[^>]*\bcx="72"[^>]*\bcy="60"[^>]*\br="8"[^>]*>/gi;
  let cm;
  while ((cm = circleRegex.exec(svg)) !== null) {
    if (!/fill="#FFBF35"/i.test(cm[0])) {
      policyViolations.push(`${kind}/${fileName}: bubbleMark dot is not Amber #FFBF35 -> ${cm[0]}`);
    }
  }
}

for (const name of expectedBanners) verifySvg(bannersDir, name, 'banners');
for (const name of expectedVisuals) verifySvg(graphicsDir, name, 'graphics');

// 9) Ensure sitemap.xml, robots.txt, llms.txt, llms-full.txt & site.webmanifest exist and are clean
for (const metaFile of ['sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt', 'site.webmanifest']) {
  const full = path.join(distDir, metaFile);
  if (!fs.existsSync(full)) assetErrors.push(`Missing ${metaFile}`);
  else {
    const content = fs.readFileSync(full, 'utf8');
    if (content.trim().length < 20) {
      assetErrors.push(`${metaFile}: unexpectedly empty`);
    }
    for (const rx of forbidden) {
      if (rx.test(content)) {
        policyViolations.push(`${metaFile}: matched forbidden pattern ${rx}`);
      }
    }
    if (metaFile === 'sitemap.xml') {
      if (!content.includes('xhtml:link')) {
        assetErrors.push('sitemap.xml: missing multilingual xhtml:link hreflang alternates');
      }
      const locCount = (content.match(/<loc>/g) || []).length;
      if (locCount !== expectedPages) {
        assetErrors.push(`sitemap.xml: expected ${expectedPages} <loc> entries, found ${locCount}`);
      }
    }
    if (metaFile === 'llms-full.txt' && !content.includes('Complete Course Catalog')) {
      assetErrors.push('llms-full.txt: missing course catalog section');
    }
    if (metaFile === 'site.webmanifest') {
      try {
        JSON.parse(content);
      } catch (err) {
        assetErrors.push(`site.webmanifest: invalid JSON (${err.message})`);
      }
    }
  }
}

console.log(`Checked ${files.length} HTML pages + 404.html + ${expectedBanners.length} banners + ${expectedVisuals.length} visual SVGs + ${expectedJpgs.length} optimized JPGs.`);
if (langErrors.length) console.error('LANG/DIR/BADGE ERRORS:\n' + langErrors.join('\n'));
if (policyViolations.length) console.error('POLICY VIOLATIONS:\n' + policyViolations.join('\n'));
if (placeholderErrors.length) console.error('PLACEHOLDER ERRORS:\n' + placeholderErrors.join('\n'));
if (fragmentErrors.length) console.error('FRAGMENT ERRORS:\n' + fragmentErrors.join('\n'));
if (rootAbsErrors.length) console.error(`ROOT-ABSOLUTE URLS REMAINING (${rootAbsErrors.length}):\n` + rootAbsErrors.slice(0, 40).join('\n'));
if (broken.length) console.error(`BROKEN LINKS (${broken.length}):\n` + broken.slice(0, 40).join('\n'));
if (assetErrors.length) console.error('ASSET ERRORS:\n' + assetErrors.join('\n'));

if (
  langErrors.length ||
  policyViolations.length ||
  placeholderErrors.length ||
  fragmentErrors.length ||
  rootAbsErrors.length ||
  broken.length ||
  assetErrors.length
) {
  process.exit(1);
}
console.log(`VERIFICATION PASSED: ${files.length} pages, 0 broken links, 0 broken fragments, 0 dead placeholders, 0 root-absolute refs, 0 policy violations, valid lang/dir & delivery badges, image budgets OK.`);

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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

const files = walkHtml(distDir);
if (files.length !== 78) {
  console.error(`Expected 78 HTML pages, found ${files.length}`);
  process.exit(1);
}

const forbidden = [
  /dkw-akademie/i,
  /techdeutsch\.com/i,
  /Maadi Branch/i,
  /Dokki Branch/i,
  /\bOffline\b/i,
];

const broken = [];
const policyViolations = [];
const langErrors = [];

const refRegex = /\b(?:href|src|data-search-url)="([^"]+)"/g;
const rootAbsErrors = [];

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(distDir, file).replace(/\\/g, '/');

  // Check lang/dir & required delivery badge
  const isEn = rel.startsWith('en/');
  const isDe = rel.startsWith('de/');
  const expectedLang = isEn ? 'en' : isDe ? 'de' : 'ar';
  const expectedDir = expectedLang === 'ar' ? 'rtl' : 'ltr';
  const expectedBadge = expectedLang === 'ar' ? 'أونلاين فقط' : expectedLang === 'en' ? 'Online Only' : 'Nur online';

  if (!html.includes(`<html lang="${expectedLang}" dir="${expectedDir}">`)) {
    langErrors.push(`${rel}: missing lang="${expectedLang}" dir="${expectedDir}"`);
  }
  if (!html.includes(expectedBadge)) {
    langErrors.push(`${rel}: missing delivery badge "${expectedBadge}"`);
  }

  for (const rx of forbidden) {
    if (rx.test(html)) {
      policyViolations.push(`${rel}: matched forbidden pattern ${rx}`);
    }
  }

  let match;
  while ((match = refRegex.exec(html)) !== null) {
    const raw = match[1];
    if (
      !raw ||
      raw.startsWith('#') ||
      raw.startsWith('http://') ||
      raw.startsWith('https://') ||
      raw.startsWith('mailto:') ||
      raw.startsWith('tel:') ||
      raw.startsWith('data:')
    ) {
      continue;
    }
    const clean = raw.split('#')[0].split('?')[0];
    if (clean.startsWith('/') && !clean.startsWith('//')) {
      rootAbsErrors.push(`${rel} -> ${raw}`);
      continue;
    }

    const target = path.resolve(path.dirname(file), clean);
    if (!target.startsWith(distDir) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
      broken.push(`${rel} -> ${raw} (missing ${path.relative(distDir, target)})`);
    }
  }
}

console.log(`Checked ${files.length} HTML pages.`);
if (langErrors.length) {
  console.error('LANG/DIR/BADGE ERRORS:\n' + langErrors.join('\n'));
}
if (policyViolations.length) {
  console.error('POLICY VIOLATIONS:\n' + policyViolations.join('\n'));
}
if (rootAbsErrors.length) {
  console.error(`ROOT-ABSOLUTE URLS REMAINING (${rootAbsErrors.length}):\n` + rootAbsErrors.slice(0, 40).join('\n'));
}
if (broken.length) {
  console.error(`BROKEN LINKS (${broken.length}):\n` + broken.slice(0, 40).join('\n'));
}

if (langErrors.length || policyViolations.length || rootAbsErrors.length || broken.length) {
  process.exit(1);
}
console.log('VERIFICATION PASSED: 78 pages, 0 broken links, 0 root-absolute refs, 0 policy violations, valid lang/dir & delivery badges.');

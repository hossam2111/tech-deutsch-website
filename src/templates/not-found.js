import { siteConfig } from '../data/site-config.js';
import { esc } from './layout.js';

/**
 * Self-contained branded 404 page for GitHub Pages & static hosts.
 * Uses inline brand tokens & SVG mark so it renders cleanly at any broken URL depth.
 */
export function renderNotFoundPage() {
  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const arHome = base ? `${base}/` : './index.html';
  const arCourses = base ? `${base}/courses/` : './courses/index.html';
  const enHome = base ? `${base}/en/` : './en/index.html';
  const deHome = base ? `${base}/de/` : './de/index.html';

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#132C3D">
  <title>404 — الصفحة غير موجودة | Tech Deutsch — تيك دويتش</title>
  <style>
    :root {
      --ink: #132C3D;
      --signal: #2855D9;
      --amber: #FFBF35;
      --paper: #F6F4EF;
      --white: #FFFFFF;
      --muted: #526776;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: var(--paper);
      color: var(--ink);
      font-family: "Noto Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif;
      line-height: 1.65;
    }
    .card {
      width: 100%;
      max-width: 580px;
      background: var(--white);
      border: 1px solid rgba(19, 44, 61, 0.12);
      border-radius: 20px;
      padding: 40px 32px;
      text-align: center;
      box-shadow: 0 18px 44px rgba(19, 44, 61, 0.08);
    }
    .mark {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 18px;
      font-weight: 800;
      font-size: 1.1rem;
      color: var(--ink);
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 999px;
      background: #DFE7FF;
      color: var(--signal);
      font-weight: 700;
      font-size: 0.85rem;
      margin-bottom: 12px;
    }
    .code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: clamp(2.8rem, 7vw, 4rem);
      font-weight: 800;
      color: var(--signal);
      line-height: 1.1;
      margin: 6px 0 12px;
    }
    h1 {
      margin: 0 0 10px;
      font-size: clamp(1.35rem, 3vw, 1.75rem);
      color: var(--ink);
    }
    p {
      margin: 0 0 24px;
      color: var(--muted);
      font-size: 1rem;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
      margin-bottom: 22px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 22px;
      border-radius: 999px;
      font-weight: 700;
      text-decoration: none;
      transition: transform 0.15s ease, opacity 0.15s ease;
    }
    .btn:hover { transform: translateY(-1px); }
    .btn--primary { background: var(--amber); color: var(--ink); }
    .btn--secondary { background: var(--ink); color: var(--white); }
    .langs {
      display: flex;
      justify-content: center;
      gap: 16px;
      padding-top: 18px;
      border-top: 1px solid rgba(19, 44, 61, 0.1);
      font-size: 0.92rem;
    }
    .langs a { color: var(--signal); text-decoration: none; font-weight: 600; }
    .langs a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <main class="card">
    <div class="mark">
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="36" height="30" rx="10" fill="#132C3D"/>
        <path d="M12 32 L8 39 L20 32 Z" fill="#132C3D"/>
        <circle cx="29" cy="12" r="4" fill="#FFBF35"/>
      </svg>
      <span>Tech Deutsch · تيك دويتش</span>
    </div>
    <div><span class="badge">أونلاين مباشر · Live Online</span></div>
    <div class="code" dir="ltr">404</div>
    <h1>لم نجد الصفحة التي تبحث عنها</h1>
    <p>قد يكون الرابط تغيّر أو كُتب بشكل غير صحيح. يمكنك العودة إلى الصفحة الرئيسية أو تصفّح البرامج الأونلاين مباشرة.</p>
    <div class="actions">
      <a class="btn btn--primary" href="${esc(arHome)}">الصفحة الرئيسية</a>
      <a class="btn btn--secondary" href="${esc(arCourses)}">تصفّح الكورسات</a>
    </div>
    <div class="langs" dir="ltr">
      <a href="${esc(enHome)}">English Home</a>
      <span>·</span>
      <a href="${esc(deHome)}">Startseite (Deutsch)</a>
    </div>
  </main>
</body>
</html>
`;
}

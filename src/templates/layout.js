import { siteConfig, configuredUrl, configuredWhatsapp, getRegisterHref } from '../data/site-config.js';
import { courses } from '../data/courses.js';
import { services } from '../data/services.js';
import { articles } from '../data/articles.js';
import { icon, socialIcon } from './icons.js';

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function localeHref(lang, subPath = '/') {
  const prefix = lang === 'ar' ? '' : `/${lang}`;
  const clean = subPath.startsWith('/') ? subPath : `/${subPath}`;
  const normalized = clean === '/' ? '/' : (clean.endsWith('/') ? clean : `${clean}/`);
  return `${prefix}${normalized}`;
}

export function renderLayout({
  t,
  pageTitle,
  description,
  routePath = '/',
  bodyHtml,
  ogImage = '/assets/graphics/Conversation-01.jpg',
  ogType = 'website',
  hasRegister = true,
  extraJsonLd = null,
}) {
  const lang = t.lang;
  const dir = t.dir;
  const logoSrc = lang === 'ar' ? '/assets/logos/TD-ar-OnDark.svg' : '/assets/logos/TD-en-OnDark.svg';
  const fullTitle = pageTitle ? `${pageTitle} | ${t.metaTitleSuffix}` : t.metaTitleSuffix;
  const desc = description || t.metaDescription;
  const homeUrl = localeHref(lang, '/');
  const coursesUrl = localeHref(lang, '/courses/');
  const aboutUrl = localeHref(lang, '/about/');
  const contactUrl = localeHref(lang, '/contact/');
  const articlesUrl = localeHref(lang, '/articles/');
  const termsUrl = localeHref(lang, '/terms/');
  const privacyUrl = localeHref(lang, '/privacy-policy/');

  const newsletterHref = configuredUrl(siteConfig.links.newsletterUrl);
  const loginHref = configuredUrl(siteConfig.links.portalLogin);
  const activeSocials = (siteConfig.links.socials || []).filter((s) => Boolean(configuredUrl(s.href)));
  const registerHref = getRegisterHref(lang, hasRegister);
  const registerExtAttrs = registerHref.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : '';

  const base = siteConfig.brand.siteUrl ? siteConfig.brand.siteUrl.replace(/\/$/, '') : '';
  const canonicalUrl = base ? `${base}${localeHref(lang, routePath)}` : '';
  const safeOgImage = ogImage && !ogImage.endsWith('.svg') ? ogImage : '/assets/graphics/Conversation-01.jpg';
  const ogImageUrl = base + safeOgImage;
  const ogLocale = lang === 'ar' ? 'ar_AR' : lang === 'de' ? 'de_DE' : 'en_US';
  const ogAlternateLocales = ['ar_AR', 'en_US', 'de_DE']
    .filter((loc) => loc !== ogLocale)
    .map((loc) => `<meta property="og:locale:alternate" content="${loc}">`)
    .join('\n  ');
  const altLinks = ['ar', 'en', 'de']
    .map((code) => `<link rel="alternate" hreflang="${code}" href="${esc(base + localeHref(code, routePath))}">`)
    .join('\n  ');

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: lang === 'ar' ? 'Tech Deutsch | تيك دويتش' : 'Tech Deutsch',
    description: desc,
    ...(base ? { url: `${base}/`, logo: `${base}/assets/logos/TD-App-512.png` } : {}),
    ...(activeSocials.length ? { sameAs: activeSocials.map((s) => configuredUrl(s.href)) } : {}),
    areaServed: ['DE', 'SA', 'QA', 'AE', 'IQ', 'SY', 'EG', 'DZ'],
    availableLanguage: ['ar', 'en', 'de'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.courses.title,
      itemListElement: courses.map((c) => ({
        '@type': 'Course',
        name: c[lang].title,
        description: c[lang].summary,
        courseMode: 'online',
        ...(base ? { url: `${base}${localeHref(lang, `/courses/${c.slug}/`)}` } : {}),
      })),
    },
  };
  const extraSchemas = Array.isArray(extraJsonLd) ? extraJsonLd.filter(Boolean) : extraJsonLd ? [extraJsonLd] : [];
  const jsonLdScripts = [orgSchema, ...extraSchemas]
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .join('\n  ');

  const primaryNavAria = lang === 'ar' ? 'التنقل الرئيسي' : lang === 'de' ? 'Hauptnavigation' : 'Primary navigation';
  const socialsAria = lang === 'ar' ? 'حسابات تيك دويتش الرسمية' : lang === 'de' ? 'Offizielle Kanäle' : 'Social channels';
  const fontPreloads =
    lang === 'ar'
      ? `<link rel="preload" href="/assets/fonts/thmanyahserifdisplay-Bold.otf" as="font" type="font/otf" crossorigin>\n  <link rel="preload" href="/assets/fonts/thmanyahsans-Regular.otf" as="font" type="font/otf" crossorigin>`
      : `<link rel="preload" href="/assets/fonts/DMSans_700Bold.ttf" as="font" type="font/ttf" crossorigin>\n  <link rel="preload" href="/assets/fonts/DMSans_400Regular.ttf" as="font" type="font/ttf" crossorigin>`;
  const waFloatPrefill =
    lang === 'ar'
      ? pageTitle
        ? `مرحبًا تيك دويتش، لدي استفسار بخصوص «${pageTitle}» (${t.deliveryBadge}).`
        : `مرحبًا تيك دويتش، أريد الاستفسار عن برامج الألمانية (${t.deliveryBadge}).`
      : lang === 'de'
        ? pageTitle
          ? `Hallo Tech Deutsch, ich habe eine Frage zu „${pageTitle}“ (${t.deliveryBadge}).`
          : `Hallo Tech Deutsch, ich habe eine Frage zu den Deutschkursen (${t.deliveryBadge}).`
        : pageTitle
          ? `Hello Tech Deutsch, I have a question about "${pageTitle}" (${t.deliveryBadge}).`
          : `Hello Tech Deutsch, I would like to inquire about your German programs (${t.deliveryBadge}).`;

  const serviceMenuItems = services
    .map((s) => `<a href="${esc(localeHref(lang, `/services/${s.slug}/`))}">${esc(s[lang].title)}</a>`)
    .join('');

  const courseMenuItems = courses
    .map((c) => `<a href="${esc(localeHref(lang, `/courses/${c.slug}/`))}">${esc(c[lang].title)}</a>`)
    .join('');

  const footerCourseLinks = courses
    .map((c) => `<li><a href="${esc(localeHref(lang, `/courses/${c.slug}/`))}">${esc(c[lang].shortTitle)}</a></li>`)
    .join('');

  const footerServiceLinks = services
    .map((s) => `<li><a href="${esc(localeHref(lang, `/services/${s.slug}/`))}">${esc(s[lang].shortTitle)}</a></li>`)
    .join('');

  const footerArticleLinks = articles
    .slice(0, 6)
    .map((a) => `<li><a href="${esc(localeHref(lang, `/articles/${a.slug}/`))}">${esc(a[lang].title)}</a></li>`)
    .join('');
  const learnRegionsLabel = lang === 'ar' ? 'مناطق الدراسة أونلاين' : lang === 'de' ? 'Online-Regionen' : 'Online Regions';
  const learnUrl = localeHref(lang, '/learn/');

  const socialLinksHtml = activeSocials.length
    ? `<div class="td-footer-social" role="group" aria-label="${esc(socialsAria)}">
          ${activeSocials
            .map(
              (s) =>
                `<a href="${esc(configuredUrl(s.href))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}" title="${esc(s.label)}">${socialIcon(s.id, 18)}</a>`
            )
            .join('')}
        </div>`
    : '';

  const newsletterNavHtml = newsletterHref
    ? `<a class="td-subscribe-link" href="${esc(newsletterHref)}" target="_blank" rel="noopener noreferrer">${esc(t.nav.subscribe)}</a>`
    : '';

  const mobileLoginHtml = loginHref
    ? `<a class="td-m-login" href="${esc(loginHref)}" target="_blank" rel="noopener noreferrer">${esc(t.nav.login)}</a>`
    : '';

  const desktopLoginHtml = loginHref
    ? `<span class="td-nav-separator" aria-hidden="true"></span>
        <a class="td-login-link" href="${esc(loginHref)}" target="_blank" rel="noopener noreferrer">${esc(t.nav.login)}</a>`
    : '';

  const footerNewsletterHtml = newsletterHref
    ? `<div class="td-footer-newsletter">
        <h2>${esc(t.footer.newsletterTitle)}</h2>
        <p>${esc(t.footer.newsletterBody)}</p>
        <a class="td-btn td-btn--amber" href="${esc(newsletterHref)}" target="_blank" rel="noopener noreferrer">${esc(t.footer.newsletterSubmit)}</a>
      </div>`
    : '';

  const footerGridClass = newsletterHref
    ? 'td-container td-footer-grid'
    : 'td-container td-footer-grid td-footer-grid--compact';

  const langSwitcherItems = [
    { code: 'ar', label: 'العربية', short: 'AR' },
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'de', label: 'Deutsch', short: 'DE' },
  ]
    .map(
      (item) =>
        `<a href="${esc(localeHref(item.code, routePath))}" hreflang="${item.code}"${
          item.code === lang ? ' aria-current="true"' : ''
        }><span>${esc(item.label)}</span><span class="td-mono">${item.short}</span></a>`
    )
    .join('');

  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#132C3D">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(desc)}">
  ${canonicalUrl ? `<link rel="canonical" href="${esc(canonicalUrl)}">` : ''}
  <meta property="og:site_name" content="Tech Deutsch">
  <meta property="og:locale" content="${ogLocale}">
  ${ogAlternateLocales}
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:type" content="${esc(ogType)}">
  ${canonicalUrl ? `<meta property="og:url" content="${esc(canonicalUrl)}">` : ''}
  <meta property="og:image" content="${esc(ogImageUrl)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(fullTitle)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${esc(ogImageUrl)}">
  ${altLinks}
  <link rel="alternate" hreflang="x-default" href="${esc(base + localeHref('ar', routePath))}">
  ${base ? `<link rel="alternate" type="text/plain" title="LLMs.txt" href="${esc(base)}/llms.txt">` : ''}
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/logos/TD-App-32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/logos/TD-App-180.png">
  <link rel="manifest" href="/site.webmanifest">
  ${fontPreloads}
  <script>try{if(localStorage.getItem('td-theme')==='dark')document.documentElement.classList.add('td-dark')}catch(e){}</script>
  <link rel="stylesheet" href="/assets/css/tokens.css">
  <link rel="stylesheet" href="/assets/css/style.css">
  <link rel="stylesheet" href="/assets/css/refine.css">
  ${jsonLdScripts}
</head>
<body>
  <a class="screen-reader-text skip-link" href="#main-content">${esc(t.skipLink)}</a>

  <header class="td-header" data-site-header>
    <div class="td-wide td-nav">
      <a class="td-logo" href="${esc(homeUrl)}" aria-label="Tech Deutsch — ${esc(t.deliveryBadge)}">
        <img src="${logoSrc}" alt="Tech Deutsch" width="186" height="36">
      </a>

      <nav class="td-menu" id="td-primary-nav" aria-label="${esc(primaryNavAria)}">
        <div class="td-nav-dropdown">
          <a href="${esc(coursesUrl)}" aria-haspopup="true">${esc(t.nav.programs)} ${icon('chevronDown', { size: 15, className: 'td-nav-chev' })}</a>
          <div class="td-nav-submenu">${courseMenuItems}</div>
        </div>
        <div class="td-nav-dropdown">
          <a href="${esc(homeUrl)}#services" aria-haspopup="true">${esc(t.nav.services)} ${icon('chevronDown', { size: 15, className: 'td-nav-chev' })}</a>
          <div class="td-nav-submenu">${serviceMenuItems}</div>
        </div>
        <a href="${esc(aboutUrl)}">${esc(t.nav.about)}</a>
        <a href="${esc(articlesUrl)}">${esc(t.nav.articles)}</a>
        <a href="${esc(contactUrl)}">${esc(t.nav.contact)}</a>
        ${newsletterNavHtml}

        <div class="td-mobile-actions">
          ${mobileLoginHtml}
          <a class="td-m-register" href="${esc(registerHref)}"${registerExtAttrs}>${esc(t.nav.register)}</a>
        </div>
      </nav>

      <div class="td-nav-actions">
        <label class="td-course-search" aria-label="${esc(t.nav.searchAria)}">
          ${icon('search', { size: 16 })}
          <input type="search" data-course-search data-search-url="${esc(coursesUrl)}" placeholder="${esc(t.nav.searchPlaceholder)}" autocomplete="off">
        </label>

        <div class="td-language">
          <button type="button" class="td-language__current" aria-expanded="false" aria-label="${esc(t.nav.switchLang)}">
            ${icon('globe', { size: 15 })}
            <span>${esc(t.langCode)}</span>
            ${icon('chevronDown', { size: 14, className: 'td-nav-chev' })}
          </button>
          <div class="td-language__list">${langSwitcherItems}</div>
        </div>

        <button type="button" class="td-theme-toggle" data-theme-toggle aria-label="${esc(t.nav.switchTheme)}" aria-pressed="false">
          <span class="td-ico-sun">${icon('sun', { size: 17 })}</span>
          <span class="td-ico-moon">${icon('moon', { size: 17 })}</span>
        </button>

        ${desktopLoginHtml}
        <a class="td-register-link" href="${esc(registerHref)}"${registerExtAttrs}>${esc(t.nav.register)}</a>
      </div>

      <button type="button" class="td-mobile-toggle" aria-expanded="false" aria-controls="td-primary-nav" data-open-label="${esc(t.nav.openMenu)}" data-close-label="${esc(t.nav.closeMenu)}" aria-label="${esc(t.nav.openMenu)}">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>

  <main id="main-content">
    ${bodyHtml}
  </main>

  <footer class="td-footer">
    <div class="${footerGridClass}">
      <div class="td-footer-brand">
        <a href="${esc(homeUrl)}">
          <img src="${logoSrc}" alt="Tech Deutsch" width="200" height="40">
        </a>
        <p>${esc(t.footer.tagline)}</p>
        ${configuredWhatsapp()
          ? `<a class="td-footer-phone" href="${esc(siteConfig.links.whatsappBase + configuredWhatsapp())}" target="_blank" rel="noopener noreferrer">WhatsApp: <span dir="ltr">${esc(siteConfig.links.phoneDisplay || `+${configuredWhatsapp()}`)}</span></a>`
          : ''}
        ${socialLinksHtml}
      </div>

      <div>
        <h2>${esc(t.footer.colCourses)}</h2>
        <ul>${footerCourseLinks}</ul>
      </div>

      <div>
        <h2>${esc(t.footer.colAbout)}</h2>
        <ul>
          <li><a href="${esc(aboutUrl)}">${esc(t.nav.about)}</a></li>
          <li><a href="${esc(learnUrl)}">${esc(learnRegionsLabel)}</a></li>
          <li><a href="${esc(contactUrl)}">${esc(t.nav.contact)}</a></li>
          <li><a href="${esc(termsUrl)}">${esc(t.nav.terms)}</a></li>
          <li><a href="${esc(privacyUrl)}">${esc(t.nav.privacy)}</a></li>
        </ul>
      </div>

      <div>
        <h2>${esc(t.footer.colServices)}</h2>
        <ul>${footerServiceLinks}</ul>
      </div>

      <div>
        <h2>${esc(t.footer.colArticles)}</h2>
        <ul>
          <li><a href="${esc(articlesUrl)}">${esc(t.nav.articles)}</a></li>
          ${footerArticleLinks}
        </ul>
      </div>

      ${footerNewsletterHtml}
    </div>

    <div class="td-footer-legal">
      <a href="${esc(localeHref(lang, '/services/student-guide/'))}">${esc(t.footer.helpCenter)}</a>
      <a href="${esc(privacyUrl)}">${esc(t.footer.privacy)}</a>
      <a href="${esc(termsUrl)}">${esc(t.footer.terms)}</a>
      <button type="button" data-open-consent>${esc(t.footer.cookieSettings)}</button>
      <span>${esc(t.footer.copyright)}</span>
    </div>
    <div class="td-footer-bottom-strip">${esc(t.footer.bottomNote)}</div>
  </footer>

  <div class="td-consent" id="td-consent" role="dialog" aria-labelledby="td-consent-title" hidden>
    <div>
      <h3 id="td-consent-title">${esc(t.consent.title)}</h3>
      <p>${esc(t.consent.body)} <a href="${esc(privacyUrl)}">${esc(t.consent.policy)}</a></p>
    </div>
    <div class="td-consent__actions">
      <button type="button" class="td-consent__reject" data-consent="reject">${esc(t.consent.reject)}</button>
      <button type="button" class="td-consent__accept" data-consent="accept">${esc(t.consent.accept)}</button>
    </div>
  </div>

  ${configuredWhatsapp()
    ? `<a class="td-wa-float" href="${esc(`${siteConfig.links.whatsappBase}${configuredWhatsapp()}?text=${encodeURIComponent(waFloatPrefill)}`)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(lang === 'ar' ? 'تواصل عبر واتساب' : lang === 'de' ? 'Per WhatsApp schreiben' : 'Chat on WhatsApp')}">${icon('messageCircle', { size: 22 })}<span>${esc(lang === 'ar' ? 'واتساب' : 'WhatsApp')}</span></a>`
    : ''}

  <button type="button" class="td-scroll-top" aria-label="${esc(t.scrollTopAria)}">${icon('arrowUp', { size: 20 })}</button>

  <script src="/assets/js/site.js" defer></script>
  <script src="/assets/js/motion.js" defer></script>
  <script src="/assets/js/consent.js" defer></script>
</body>
</html>
`;
}

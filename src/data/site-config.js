/**
 * Tech Deutsch 2.1 — Central Site Configuration
 * Edit external URLs (WhatsApp, Telegram, Portal, Email, Socials) in THIS single file.
 *
 * SECURITY & BRAND COMPLIANCE:
 * - Do NOT add the retired legacy domain (`techdeutsch` dot `com`).
 * - Do NOT publish any link until ownership & mobile access are confirmed.
 * - All programs are strictly ONLINE ONLY.
 */
export const siteConfig = {
  brand: {
    nameEn: 'Tech Deutsch',
    nameAr: 'تيك دويتش',
    version: '2.1',
    year: 2026,
    defaultLang: 'ar',
    languages: ['ar', 'en', 'de'],
    // Update to your custom domain once owned; currently pointing to GitHub Pages.
    siteUrl: 'https://hossam2111.github.io/tech-deutsch-website',
  },
  // Verified admin-owned official channels.
  // Empty strings and '#register' placeholders are automatically hidden by configuredUrl().
  links: {
    whatsappBase: 'https://wa.me/',
    whatsappNumber: '201067960925',            // +20 106 796 0925
    phoneDisplay: '+20 106 796 0925',
    telegramChannel: 'https://t.me/techdeutsch',
    newsletterUrl: '',                         // optional hosted signup URL (https://...) once approved
    portalLogin: '',                           // optional student LMS login URL (https://...) once owned
    portalRegister: '',                        // optional registration portal URL (https://...) once owned
    contactEmail: '',                          // optional independent admin-owned email
    socials: [
      { id: 'telegram', label: 'Telegram', href: 'https://t.me/techdeutsch' },
      { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/techdeutsch' },
      { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/techdeutsch23/' },
      { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@TechDeutsch-ks1rr' },
      { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@techdeutsch' },
      { id: 'linkedin', label: 'LinkedIn', href: '' }, // hidden until verified
    ],
  },
  // Core student communities & timezones since 2020
  regions: [
    {
      id: 'eg',
      tz: 'EET / EEST',
      ar: { name: 'مصر', note: 'مواعيد مرنة بتوقيت القاهرة مع مجموعات تفاعلية مباشرة طوال الأسبوع.' },
      en: { name: 'Egypt', note: 'Flexible Cairo-time schedules with live interactive cohorts all week.' },
      de: { name: 'Ägypten', note: 'Flexible Kurszeiten nach Kairoer Zeit mit Live-Gruppen die ganze Woche.' },
    },
    {
      id: 'sy',
      tz: 'AST (UTC+3)',
      ar: { name: 'سوريا', note: 'توجيه لمستواك الحالي ومجموعات مرنة مع ملخصات نصية خفيفة وسهلة المتابعة.' },
      en: { name: 'Syria', note: 'Level guidance and flexible cohorts with lightweight study notes.' },
      de: { name: 'Syrien', note: 'Orientierung zum Einstieg mit kompakten, leicht abrufbaren Lernnotizen.' },
    },
    {
      id: 'iq',
      tz: 'AST (UTC+3)',
      ar: { name: 'العراق', note: 'شرح واضح بالعربية لخطوتك التالية ومواعيد مسائية تناسب الدراسة والعمل.' },
      en: { name: 'Iraq', note: 'Clear guidance on your next step with evening schedules for study and work.' },
      de: { name: 'Irak', note: 'Klare Begleitung und Abendtermine passend zu Studium und Beruf.' },
    },
    {
      id: 'dz',
      tz: 'CET (UTC+1)',
      ar: { name: 'الجزائر', note: 'مسارات تأسيس ومحادثة وتحضير للامتحانات بتوقيت الجزائر والمغرب العربي.' },
      en: { name: 'Algeria', note: 'Foundation, speaking, and exam-prep tracks aligned with Algeria & Maghreb time.' },
      de: { name: 'Algerien', note: 'Grundlagen-, Konversations- und Prüfungskurse nach algerischer Zeit.' },
    },
    {
      id: 'ae',
      tz: 'GST (UTC+4)',
      ar: { name: 'الإمارات والخليج', note: 'مواعيد مسائية وعطلات نهاية الأسبوع بتوقيت دبي والرياض والدوحة.' },
      en: { name: 'UAE & Gulf', note: 'Evening and weekend cohorts aligned with Dubai, Riyadh, and Doha time.' },
      de: { name: 'VAE & Golfregion', note: 'Abend- und Wochenendkurse nach Dubai-, Riad- und Doha-Zeit.' },
    },
    {
      id: 'de',
      tz: 'CET / CEST',
      ar: { name: 'ألمانيا وأوروبا', note: 'مواعيد تناسب المقيمين والعمل والدراسة، مع تركيز على المكالمات والاندماج اليومي.' },
      en: { name: 'Germany & Europe', note: 'Schedules aligned with Central European time, focusing on calls and daily life.' },
      de: { name: 'Deutschland & Europa', note: 'Zeiten nach MEZ/MESZ mit Fokus auf Telefonate, Beruf und Alltag.' },
    },
  ],
  // Countries selectable in the registration form (includes Saudi Arabia & Qatar explicitly)
  formCountries: [
    { id: 'eg', tz: 'EET / EEST', ar: { name: 'مصر' }, en: { name: 'Egypt' }, de: { name: 'Ägypten' } },
    { id: 'sa', tz: 'AST (UTC+3)', ar: { name: 'السعودية' }, en: { name: 'Saudi Arabia' }, de: { name: 'Saudi-Arabien' } },
    { id: 'qa', tz: 'AST (UTC+3)', ar: { name: 'قطر' }, en: { name: 'Qatar' }, de: { name: 'Katar' } },
    { id: 'ae', tz: 'GST (UTC+4)', ar: { name: 'الإمارات والخليج' }, en: { name: 'UAE & Gulf' }, de: { name: 'VAE & Golfregion' } },
    { id: 'sy', tz: 'AST (UTC+3)', ar: { name: 'سوريا' }, en: { name: 'Syria' }, de: { name: 'Syrien' } },
    { id: 'iq', tz: 'AST (UTC+3)', ar: { name: 'العراق' }, en: { name: 'Iraq' }, de: { name: 'Irak' } },
    { id: 'dz', tz: 'CET (UTC+1)', ar: { name: 'الجزائر' }, en: { name: 'Algeria' }, de: { name: 'Algerien' } },
    { id: 'de', tz: 'CET / CEST', ar: { name: 'ألمانيا وأوروبا' }, en: { name: 'Germany & Europe' }, de: { name: 'Deutschland & Europa' } },
  ],
};

/**
 * Returns a cleaned https: URL string when valid and safe, or '' for empty/placeholder/retired values.
 */
export function configuredUrl(raw) {
  const value = String(raw ?? '').trim();
  if (!value || value.startsWith('#')) return '';
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return '';
  }
  if (parsed.protocol !== 'https:') return '';
  if (parsed.hostname.toLowerCase().includes('techdeutsch.com')) return '';
  return parsed.href;
}

/**
 * Returns digits-only WhatsApp number when configured (>= 7 digits), else ''.
 */
export function configuredWhatsapp() {
  const digits = String(siteConfig.links.whatsappNumber ?? '').replace(/\D+/g, '');
  return digits.length >= 7 ? digits : '';
}

/**
 * Returns the primary verified messaging channel URL (WhatsApp first, then Telegram), else ''.
 */
export function configuredChannelHref() {
  const wa = configuredWhatsapp();
  if (wa) return `https://wa.me/${wa}`;
  return configuredUrl(siteConfig.links.telegramChannel) || '';
}

/**
 * Returns the registration CTA href: external portal URL if configured, '#register' if present on page,
 * or the localized contact page '#register' anchor otherwise.
 */
export function getRegisterHref(lang, hasRegisterOnPage = true) {
  const portal = configuredUrl(siteConfig.links.portalRegister);
  if (portal) return portal;
  if (hasRegisterOnPage) return '#register';
  const prefix = lang === 'ar' ? '' : `/${lang}`;
  return `${prefix}/contact/#register`;
}

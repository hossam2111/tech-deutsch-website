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
    // Leave siteUrl empty for relative-safe canonicals until a verified new domain is owned.
    siteUrl: '',
  },
  // Replace placeholders with verified, admin-owned official channels before launch.
  links: {
    whatsappBase: 'https://wa.me/', // e.g. 'https://wa.me/49XXXXXXXXXX'
    whatsappNumber: '',             // digits only without '+' once approved
    telegramChannel: '#register',   // e.g. 'https://t.me/YourVerifiedChannel'
    portalLogin: '#register',       // e.g. student LMS login URL once owned
    portalRegister: '#register',    // e.g. registration portal URL once owned
    contactEmail: '',               // e.g. independent admin-owned email
    socials: [
      { id: 'telegram', label: 'Telegram', href: '#register' },
      { id: 'instagram', label: 'Instagram', href: '#register' },
      { id: 'facebook', label: 'Facebook', href: '#register' },
      { id: 'youtube', label: 'YouTube', href: '#register' },
      { id: 'tiktok', label: 'TikTok', href: '#register' },
      { id: 'linkedin', label: 'LinkedIn', href: '#register' },
    ],
  },
  // Countries/markets aligned with Brand Book p.04 — used ONLY for timezone & quote currency inquiry.
  regions: [
    {
      id: 'de',
      tz: 'CET / CEST',
      ar: { name: 'ألمانيا ومنطقة اليورو', note: 'مواعيد تناسب المقيمين والعمل والدراسة، مع تركيز على المكالمات والمواعيد اليومية.' },
      en: { name: 'Germany & Eurozone', note: 'Schedules aligned with Central European time, focusing on phone calls and daily appointments.' },
      de: { name: 'Deutschland & Euroraum', note: 'Zeiten nach MEZ/MESZ mit Fokus auf Telefonate und Alltagstermine.' },
    },
    {
      id: 'sa',
      tz: 'AST (UTC+3)',
      ar: { name: 'السعودية', note: 'مسارات تأسيس ومحادثة أونلاين بتوقيت الرياض لدعم أهداف الدراسة أو العمل.' },
      en: { name: 'Saudi Arabia', note: 'Online foundation and conversation tracks aligned with Riyadh time for study or career goals.' },
      de: { name: 'Saudi-Arabien', note: 'Online-Kurse nach Riad-Zeit für Studium oder Beruf.' },
    },
    {
      id: 'qa',
      tz: 'AST (UTC+3)',
      ar: { name: 'قطر والخليج', note: 'نراجع أيامك ووقت فراغك بتوقيت الدوحة/مدينتك قبل تأكيد المجموعة المناسبة.' },
      en: { name: 'Qatar & Gulf', note: 'We align days and available hours with Doha / your city time before confirming a group.' },
      de: { name: 'Katar & Golfregion', note: 'Wir stimmen Kurstage auf die Zeit in Doha bzw. Ihrer Stadt ab.' },
    },
    {
      id: 'iq',
      tz: 'AST (UTC+3)',
      ar: { name: 'العراق', note: 'شرح واضح بالعربية لخطوتك التالية، مع بدائل نصية خفيفة عند ضعف الاتصال.' },
      en: { name: 'Iraq', note: 'Clear Arabic guidance on your starting level plus lightweight text alternatives when needed.' },
      de: { name: 'Irak', note: 'Klare Begleitung auf Arabisch und leichte Textalternativen bei Bedarf.' },
    },
    {
      id: 'sy',
      tz: 'AST (UTC+3)',
      ar: { name: 'سوريا', note: 'توجيه لمستواك الحالي ووسيلة التواصل الأنسب لك، مع ملخصات نصية خفيفة.' },
      en: { name: 'Syria', note: 'Guidance for your starting level and preferred contact channel, with lightweight text notes.' },
      de: { name: 'Syrien', note: 'Orientierung zum Einstieg mit kompakten Textnotizen.' },
    },
    {
      id: 'eg',
      tz: 'EET / EEST',
      ar: { name: 'مصر', note: 'حضور أونلاين فقط بتوقيت القاهرة، ومراجعة الرسوم المحلية المعتمدة في رسالة مؤرّخة.' },
      en: { name: 'Egypt', note: 'Online-only participation aligned with Cairo time; local fees confirmed in a dated quote.' },
      de: { name: 'Ägypten', note: 'Reiner Online-Unterricht nach Kairoer Zeit; lokale Gebühren im datierten Angebot.' },
    },
  ],
};

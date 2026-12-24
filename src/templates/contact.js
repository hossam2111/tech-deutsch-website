import { siteConfig, configuredUrl, configuredWhatsapp } from '../data/site-config.js';
import { esc, renderLayout } from './layout.js';
import { renderRegisterFormCard } from './components.js';

export function renderContactPage(t) {
  const c = t.contactPage;
  const lang = t.lang;
  const waNum = configuredWhatsapp();
  const waHref = waNum ? `${siteConfig.links.whatsappBase}${waNum}` : '';
  const phoneDisplay = siteConfig.links.phoneDisplay || (waNum ? `+${waNum}` : '');
  const tgHref = configuredUrl(siteConfig.links.telegramChannel);
  const activeSocials = (siteConfig.links.socials || []).filter((s) => Boolean(configuredUrl(s.href)));

  const waLabelPrefix = lang === 'ar' ? 'واتساب:' : 'WhatsApp:';
  const tgLabelPrefix = lang === 'ar' ? 'تيليجرام:' : 'Telegram:';
  const channelParts = [];
  if (waHref) {
    channelParts.push(
      `<a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer">${esc(waLabelPrefix)} <bdi dir="ltr">${esc(phoneDisplay)}</bdi></a>`
    );
  }
  if (tgHref) {
    const tgLabel = tgHref.replace(/^https?:\/\/t\.me\//i, '@');
    channelParts.push(
      `<a href="${esc(tgHref)}" target="_blank" rel="noopener noreferrer">${esc(tgLabelPrefix)} <bdi dir="ltr">${esc(tgLabel)}</bdi></a>`
    );
  }
  const channelDdHtml = channelParts.length
    ? channelParts.join('<br>')
    : esc(c.channelValue);

  const actionButtons = [];
  if (waHref) {
    const waPrefill =
      lang === 'ar'
        ? `مرحبًا تيك دويتش، أريد الاستفسار عن برامج الألمانية (${t.deliveryBadge}).`
        : lang === 'de'
          ? `Hallo Tech Deutsch, ich habe eine Frage zu den Deutschkursen (${t.deliveryBadge}).`
          : `Hello Tech Deutsch, I would like to inquire about your German programs (${t.deliveryBadge}).`;
    actionButtons.push(
      `<a class="td-btn td-btn--amber" href="${esc(`${waHref}?text=${encodeURIComponent(waPrefill)}`)}" target="_blank" rel="noopener noreferrer">${esc(
        lang === 'ar' ? 'راسلنا واتساب' : lang === 'de' ? 'Per WhatsApp schreiben' : 'Message on WhatsApp'
      )}</a>`
    );
  }
  if (tgHref) {
    actionButtons.push(
      `<a class="td-btn td-btn--signal" href="${esc(tgHref)}" target="_blank" rel="noopener noreferrer">${esc(
        lang === 'ar' ? 'قناة تيليجرام' : lang === 'de' ? 'Telegram-Kanal' : 'Telegram Channel'
      )}</a>`
    );
  }
  const actionsHtml = actionButtons.length
    ? `<div class="td-contact-actions">${actionButtons.join('')}</div>`
    : '';

  const socialChipsHtml = activeSocials.length
    ? `<div class="td-contact-socials">${activeSocials
        .map(
          (s) =>
            `<a class="td-pill-badge" href="${esc(configuredUrl(s.href))}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`
        )
        .join('')}</div>`
    : '';

  const bodyHtml = `
    <section class="td-page-hero">
      <div class="td-container td-page-hero__inner">
        <span class="td-delivery-pill">${esc(c.heroEyebrow)}</span>
        <h1>${esc(c.heroTitle)}</h1>
        <p>${esc(c.heroSubtitle)}</p>
      </div>
    </section>

    <section class="td-detail-section" id="register">
      <div class="td-container td-contact-grid">
        <aside class="td-contact-info">
          <h2>${esc(c.infoTitle)}</h2>
          <p style="margin:0;color:var(--td-text-muted)">${esc(c.infoBody)}</p>
          <dl class="td-contact-dl">
            <div>
              <dt>${esc(c.onlineLabel)}</dt>
              <dd>${esc(c.onlineValue)}</dd>
            </div>
            <div>
              <dt>${esc(c.channelLabel)}</dt>
              <dd>${channelDdHtml}</dd>
            </div>
            <div>
              <dt>${esc(c.responseLabel)}</dt>
              <dd>${esc(c.responseValue)}</dd>
            </div>
          </dl>
          ${actionsHtml}
          ${socialChipsHtml}
          <div class="td-highlight-banner" style="margin-top:20px">
            ${esc(t.noticeBanner)}
          </div>
        </aside>

        ${renderRegisterFormCard(t)}
      </div>
    </section>
  `;

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: t.nav.contact,
    description: c.heroSubtitle,
    inLanguage: lang,
  };

  return renderLayout({
    t,
    pageTitle: t.nav.contact,
    description: c.heroSubtitle,
    routePath: '/contact/',
    bodyHtml,
    extraJsonLd: contactSchema,
  });
}

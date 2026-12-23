import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const bannersDir = path.resolve(__dirname, '..', 'src', 'assets', 'banners');
const graphicsDir = path.resolve(__dirname, '..', 'src', 'assets', 'graphics');
fs.mkdirSync(bannersDir, { recursive: true });
fs.mkdirSync(graphicsDir, { recursive: true });

// Brand Book 2.1 Official Palette (+ InkDeep / InkSoft dark surface tints only)
const C = {
  ink: '#132C3D',
  inkDeep: '#0D202D',
  inkSoft: '#1B3B52',
  signal: '#2855D9',
  amber: '#FFBF35',
  mint: '#C9F1E3',
  paper: '#F6F4EF',
  sky: '#DFE7FF',
  white: '#FFFFFF',
};

const SANS = `'DM Sans', 'Segoe UI', Arial, sans-serif`;
const MONO = `'DM Mono', Consolas, 'Courier New', monospace`;

// Official 13-bar waveform geometry (exact match to 02_Graphics/Voice.svg)
const WAVE_BARS = [
  [0, 37.5, 27],
  [24, 31, 40],
  [48, 16, 70],
  [72, 29.5, 43],
  [96, 1, 100],
  [120, 11.5, 79],
  [144, 26, 50],
  [168, 36.5, 29],
  [192, 23.5, 55],
  [216, 8, 86],
  [240, 22, 58],
  [264, 34, 34],
  [288, 42.5, 17],
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function waveform(x, y, scale, color, opacity = 1) {
  const rects = WAVE_BARS.map(
    ([bx, by, bh]) =>
      `<rect x="${bx}" y="${by}" width="11.5" height="${bh}" rx="5.75" fill="${color}"/>`
  ).join('');
  return `<g transform="translate(${x},${y}) scale(${scale})" opacity="${opacity}">${rects}</g>`;
}

// Brand Book 2.1 speech-bubble mark: period dot is ALWAYS Amber (#FFBF35)
function bubbleMark(x, y, scale, bodyColor) {
  if (String(bodyColor).toUpperCase() === C.amber.toUpperCase()) {
    throw new Error('bubbleMark bodyColor cannot be Amber so the Amber dot retains contrast.');
  }
  return `<g transform="translate(${x},${y}) scale(${scale})">
    <path d="M3 3H55A42 42 0 0 1 55 87H44L20 101V87H3Z M19 22H73L64 38H54V68H37V38H19Z M64 60A8 8 0 1 0 80 60A8 8 0 1 0 64 60Z" fill="${bodyColor}" fill-rule="evenodd"/>
    <circle cx="72" cy="60" r="8" fill="${C.amber}"/>
  </g>`;
}

function bubbleShape(x, y, w, h, fill, opacity = 1, stroke = 'none', strokeWidth = 0) {
  const r = h / 2;
  const strokeAttr = stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${strokeWidth}"` : '';
  return `<path d="M${x} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + 62}L${x + 28} ${y + h + 26}V${y + h}H${x}Z" fill="${fill}" opacity="${opacity}"${strokeAttr}/>`;
}

function bubbleShapeRight(x, y, w, h, fill, opacity = 1, stroke = 'none', strokeWidth = 0) {
  const r = h / 2;
  const strokeAttr = stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${strokeWidth}"` : '';
  return `<path d="M${x + r} ${y}H${x + w}V${y + h}H${x + w - 28}V${y + h + 26}L${x + w - 62} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z" fill="${fill}" opacity="${opacity}"${strokeAttr}/>`;
}

function gridDots(x, y, cols, rows, step, color, opacity = 0.14) {
  const dots = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dots.push(`<circle cx="${x + c * step}" cy="${y + r * step}" r="4" fill="${color}"/>`);
    }
  }
  return `<g opacity="${opacity}">${dots.join('')}</g>`;
}

function pill(x, y, w, h, bg, fg, text, fontSize = 19, letterSpacing = 1.4) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}"/>
    <text x="${x + w / 2}" y="${y + h / 2 + fontSize * 0.34}" text-anchor="middle" font-family="${MONO}" font-size="${fontSize}" font-weight="400" letter-spacing="${letterSpacing}" fill="${fg}">${escapeXml(text)}</text>
  </g>`;
}

function checkBadge(cx, cy, r, bg, strokeColor, strokeWidth = 3.2) {
  const s = r * 0.48;
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${bg}"/>
    <path d="M${cx - s} ${cy + s * 0.08}L${cx - s * 0.22} ${cy + s * 0.8}L${cx + s * 1.05} ${cy - s * 0.65}" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function crossBadge(cx, cy, r, bg, strokeColor, strokeWidth = 3.2) {
  const s = r * 0.42;
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${bg}"/>
    <path d="M${cx - s} ${cy - s}L${cx + s} ${cy + s}M${cx + s} ${cy - s}L${cx - s} ${cy + s}" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linecap="round"/>
  </g>`;
}

function clockIcon(cx, cy, r, strokeColor, handColor = strokeColor, strokeWidth = 3) {
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}"/>
    <path d="M${cx} ${cy - r * 0.56}V${cy}L${cx + r * 0.42} ${cy + r * 0.26}" fill="none" stroke="${handColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function audioMiniIcon(cx, cy, color) {
  return `<g transform="translate(${cx - 14},${cy - 14})">
    <rect x="0" y="9" width="5" height="10" rx="2.5" fill="${color}"/>
    <rect x="8" y="3" width="5" height="22" rx="2.5" fill="${color}"/>
    <rect x="16" y="7" width="5" height="14" rx="2.5" fill="${color}"/>
    <rect x="24" y="10" width="5" height="8" rx="2.5" fill="${color}"/>
  </g>`;
}

function arrowRight(x, y, len, color, strokeWidth = 3.5) {
  return `<path d="M${x} ${y}H${x + len}M${x + len - 9} ${y - 8}L${x + len} ${y}L${x + len - 9} ${y + 8}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function svgWrap(w, h, bg, inner, title = '') {
  const titleEl = title ? `<title>${escapeXml(title)}</title>` : '';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
  ${titleEl}
  <rect width="${w}" height="${h}" fill="${bg}"/>
  ${inner}
</svg>
`;
}

const banners = {
  // ── 8 COURSE BANNERS (1200x675, language-neutral & German-centric) ──
  'core-a1.svg': svgWrap(
    1200,
    675,
    C.mint,
    `
    <circle cx="965" cy="390" r="265" fill="${C.signal}" opacity="0.09"/>
    <circle cx="965" cy="390" r="190" fill="${C.white}" opacity="0.5"/>
    ${gridDots(808, 66, 8, 5, 42, C.ink, 0.12)}
    ${bubbleMark(892, 232, 2.15, C.signal)}
    ${pill(72, 64, 210, 48, C.ink, C.white, 'CEFR · A1', 20)}
    ${pill(298, 64, 152, 48, C.white, C.ink, '72h · 9h', 18, 0.8)}
    <text x="64" y="420" font-family="${SANS}" font-size="296" font-weight="700" letter-spacing="-10" fill="${C.ink}">A1</text>
    <rect x="78" y="478" width="606" height="72" rx="18" fill="${C.ink}" opacity="0.1"/>
    <rect x="72" y="470" width="606" height="72" rx="18" fill="${C.white}"/>
    <circle cx="106" cy="506" r="7" fill="${C.amber}"/>
    <text x="128" y="516" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.ink}">Ich heiße … und ich wohne in …</text>
    ${waveform(72, 578, 0.56, C.ink, 0.72)}
    <text x="276" y="614" font-family="${MONO}" font-size="21" letter-spacing="1.1" fill="${C.ink}" opacity="0.88">Wort · Satz · Dialog</text>
    `,
    'A1'
  ),

  'core-a2.svg': svgWrap(
    1200,
    675,
    C.sky,
    `
    <path d="M845 -20H1220V695H745Z" fill="${C.signal}" opacity="0.08"/>
    ${gridDots(74, 526, 9, 3, 38, C.signal, 0.16)}
    ${pill(72, 64, 210, 48, C.ink, C.white, 'CEFR · A2', 20)}
    ${pill(298, 64, 152, 48, C.white, C.ink, '72h · 9h', 18, 0.8)}
    <text x="64" y="416" font-family="${SANS}" font-size="288" font-weight="700" letter-spacing="-10" fill="${C.ink}">A2</text>
    <text x="74" y="486" font-family="${MONO}" font-size="22" letter-spacing="1.1" fill="${C.ink}" opacity="0.86">Frage · Antwort · Feedback</text>
    ${bubbleShape(594, 214, 536, 130, C.white, 1)}
    <text x="642" y="292" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.ink}">Passt es am Freitag?</text>
    ${bubbleShapeRight(636, 398, 494, 82, C.ink, 1)}
    <text x="883" y="449" text-anchor="middle" font-family="${SANS}" font-size="29" font-weight="700" fill="${C.amber}">Da kann ich leider nicht.</text>
    ${waveform(840, 526, 0.84, C.signal, 0.9)}
    ${bubbleMark(1028, 72, 0.92, C.signal)}
    `,
    'A2'
  ),

  'core-b1.svg': svgWrap(
    1200,
    675,
    C.signal,
    `
    <circle cx="1070" cy="116" r="245" fill="${C.white}" opacity="0.08"/>
    <circle cx="150" cy="640" r="230" fill="${C.ink}" opacity="0.18"/>
    ${gridDots(816, 446, 8, 4, 40, C.white, 0.14)}
    ${pill(72, 64, 210, 48, C.ink, C.white, 'CEFR · B1', 20)}
    ${pill(298, 64, 178, 48, C.white, C.ink, '84h · 10.5h', 18, 0.6)}
    <text x="64" y="416" font-family="${SANS}" font-size="294" font-weight="700" letter-spacing="-10" fill="${C.white}">B1</text>
    ${waveform(708, 190, 1.28, C.amber, 1)}
    <rect x="622" y="346" width="510" height="86" rx="20" fill="${C.ink}" opacity="0.22"/>
    <rect x="616" y="338" width="510" height="86" rx="20" fill="${C.white}"/>
    <circle cx="654" cy="381" r="8" fill="${C.amber}"/>
    <text x="678" y="392" font-family="${SANS}" font-size="34" font-weight="700" fill="${C.ink}">Ich finde, dass …</text>
    <text x="74" y="502" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.mint}">Meinung · Alltag · Beruf</text>
    <text x="74" y="574" font-family="${MONO}" font-size="21" letter-spacing="1.1" fill="${C.white}" opacity="0.92">Sprechen · Schreiben · Hören</text>
    ${bubbleMark(1024, 58, 0.9, C.white)}
    `,
    'B1'
  ),

  'core-b2.svg': svgWrap(
    1200,
    675,
    C.ink,
    `
    <path d="M0 538L1200 388V675H0Z" fill="${C.inkDeep}"/>
    ${gridDots(832, 76, 8, 4, 42, C.sky, 0.13)}
    ${pill(72, 64, 210, 48, C.signal, C.white, 'CEFR · B2', 20)}
    ${pill(298, 64, 214, 48, C.mint, C.ink, 'B2.1 · B2.2', 19, 1.1)}
    <text x="64" y="416" font-family="${SANS}" font-size="294" font-weight="700" letter-spacing="-10" fill="${C.amber}">B2</text>
    <rect x="590" y="216" width="540" height="74" rx="18" fill="${C.white}"/>
    <rect x="612" y="238" width="8" height="30" rx="4" fill="${C.signal}"/>
    <text x="636" y="264" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">Einerseits spare ich Zeit,</text>
    <rect x="590" y="310" width="540" height="74" rx="18" fill="${C.sky}"/>
    <rect x="612" y="332" width="8" height="30" rx="4" fill="${C.ink}"/>
    <text x="636" y="358" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">andererseits …</text>
    ${waveform(616, 434, 0.9, C.amber, 0.98)}
    ${bubbleMark(1026, 422, 1.05, C.mint)}
    <text x="74" y="574" font-family="${MONO}" font-size="21" letter-spacing="1.2" fill="${C.mint}">B2.1 · B2.2 · 2× 48h</text>
    `,
    'B2'
  ),

  'core-c1.svg': svgWrap(
    1200,
    675,
    C.inkDeep,
    `
    <circle cx="1060" cy="130" r="270" fill="${C.signal}" opacity="0.24"/>
    <circle cx="180" cy="610" r="220" fill="${C.mint}" opacity="0.08"/>
    ${gridDots(780, 460, 8, 4, 42, C.mint, 0.14)}
    ${pill(72, 64, 210, 48, C.amber, C.ink, 'CEFR · C1', 20)}
    ${pill(298, 64, 224, 48, C.inkSoft, C.white, '84h · Hochschule', 18, 0.7)}
    <text x="64" y="408" font-family="${SANS}" font-size="280" font-weight="700" letter-spacing="-10" fill="${C.white}">C1</text>
    <!-- Academic lecture & essay visual card -->
    <g transform="translate(560, 178)">
      <rect width="568" height="248" rx="26" fill="${C.inkSoft}" stroke="${C.sky}" stroke-opacity="0.28" stroke-width="2"/>
      <rect x="28" y="28" width="512" height="72" rx="16" fill="${C.white}"/>
      <circle cx="64" cy="64" r="10" fill="${C.signal}"/>
      <text x="90" y="73" font-family="${SANS}" font-size="27" font-weight="700" fill="${C.ink}">Im Folgenden analysiere ich …</text>
      <rect x="28" y="122" width="246" height="96" rx="16" fill="${C.inkDeep}"/>
      <text x="52" y="160" font-family="${MONO}" font-size="16" fill="${C.amber}">01 · THESE</text>
      <rect x="52" y="178" width="188" height="10" rx="5" fill="${C.sky}" opacity="0.5"/>
      <rect x="52" y="196" width="136" height="10" rx="5" fill="${C.mint}" opacity="0.7"/>
      <rect x="294" y="122" width="246" height="96" rx="16" fill="${C.inkDeep}"/>
      <text x="318" y="160" font-family="${MONO}" font-size="16" fill="${C.mint}">02 · FAZIT</text>
      <rect x="318" y="178" width="188" height="10" rx="5" fill="${C.sky}" opacity="0.5"/>
      <rect x="318" y="196" width="154" height="10" rx="5" fill="${C.amber}" opacity="0.8"/>
    </g>
    ${waveform(576, 464, 0.96, C.amber, 0.96)}
    ${bubbleMark(1024, 58, 0.9, C.mint)}
    <text x="74" y="566" font-family="${MONO}" font-size="21" letter-spacing="1.2" fill="${C.mint}">Studium · TestDaF · Beruf</text>
    `,
    'C1'
  ),

  'intensive-diploma.svg': svgWrap(
    1200,
    675,
    C.signal,
    `
    <path d="M0 470L1200 280V675H0Z" fill="${C.ink}" opacity="0.94"/>
    ${gridDots(78, 520, 9, 3, 38, C.mint, 0.16)}
    ${pill(72, 64, 250, 48, C.amber, C.ink, 'A1 → B2 · 36w', 19, 0.8)}
    ${pill(338, 64, 186, 48, C.white, C.ink, '320h · Live', 18, 0.7)}
    <text x="68" y="318" font-family="${SANS}" font-size="158" font-weight="700" letter-spacing="-6" fill="${C.white}">A1–B2</text>
    <!-- 4-step ascending CEFR milestone ladder -->
    <g transform="translate(590, 170)">
      <line x1="60" y1="264" x2="490" y2="54" stroke="${C.amber}" stroke-width="5" stroke-dasharray="10 8" opacity="0.85"/>
      <g transform="translate(12, 232)"><rect width="112" height="64" rx="16" fill="${C.white}"/><text x="56" y="42" text-anchor="middle" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.ink}">A1</text></g>
      <g transform="translate(148, 162)"><rect width="112" height="64" rx="16" fill="${C.sky}"/><text x="56" y="42" text-anchor="middle" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.ink}">A2</text></g>
      <g transform="translate(284, 92)"><rect width="112" height="64" rx="16" fill="${C.mint}"/><text x="56" y="42" text-anchor="middle" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.ink}">B1</text></g>
      <g transform="translate(420, 22)"><rect width="120" height="64" rx="16" fill="${C.amber}"/><text x="60" y="42" text-anchor="middle" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.ink}">B2</text></g>
    </g>
    ${waveform(660, 496, 0.92, C.amber, 1)}
    ${bubbleMark(1024, 58, 0.88, C.white)}
    <text x="74" y="592" font-family="${MONO}" font-size="21" letter-spacing="1.2" fill="${C.mint}">9 Monate · CEFR · A1→B2</text>
    `,
    'A1-B2'
  ),

  'nursing-b2.svg': svgWrap(
    1200,
    675,
    C.mint,
    `
    <path d="M760 -20H1220V695H650Z" fill="${C.ink}" opacity="0.06"/>
    ${gridDots(74, 520, 9, 3, 38, C.ink, 0.13)}
    ${pill(72, 64, 254, 48, C.ink, C.white, 'B2 · PFLEGE', 19, 1.1)}
    ${pill(342, 64, 178, 48, C.white, C.ink, '60h · Klinik', 18, 0.7)}
    <!-- Clinical cross emblem + EKG pulse line -->
    <g transform="translate(76, 176)">
      <rect width="84" height="84" rx="22" fill="${C.signal}"/>
      <rect x="35" y="18" width="14" height="48" rx="4" fill="${C.white}"/>
      <rect x="18" y="35" width="48" height="14" rx="4" fill="${C.white}"/>
    </g>
    <text x="72" y="392" font-family="${SANS}" font-size="144" font-weight="700" letter-spacing="-5" fill="${C.ink}">Pflege</text>
    <path d="M74 446 H220 L248 412 L276 476 L306 428 L330 446 H490" fill="none" stroke="${C.signal}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${bubbleShape(596, 198, 528, 114, C.white, 1)}
    <text x="636" y="266" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">Wie geht es Ihnen heute?</text>
    ${bubbleShapeRight(636, 356, 488, 84, C.ink, 1)}
    <text x="880" y="408" text-anchor="middle" font-family="${SANS}" font-size="25" font-weight="700" fill="${C.amber}">Übergabe · Anamnese · B2</text>
    ${waveform(650, 492, 0.88, C.signal, 0.92)}
    ${bubbleMark(1024, 62, 0.9, C.ink)}
    `,
    'B2 Pflege'
  ),

  'ausbildung-career.svg': svgWrap(
    1200,
    675,
    C.paper,
    `
    <path d="M800 -20H1220V695H690Z" fill="${C.signal}" opacity="0.08"/>
    ${gridDots(74, 520, 9, 3, 38, C.signal, 0.14)}
    ${pill(72, 64, 266, 48, C.signal, C.white, 'B1–B2 · BERUF', 19, 1.0)}
    ${pill(354, 64, 198, 48, C.ink, C.white, '48h · Interview', 18, 0.6)}
    <text x="66" y="318" font-family="${SANS}" font-size="112" font-weight="700" letter-spacing="-4" fill="${C.ink}">Ausbildung</text>
    <!-- Bewerbung / CV + Interview Card -->
    <g transform="translate(658, 168)">
      <rect width="470" height="290" rx="26" fill="${C.white}" stroke="${C.ink}" stroke-opacity="0.14" stroke-width="2"/>
      <rect x="28" y="28" width="160" height="36" rx="18" fill="${C.sky}"/>
      <text x="108" y="52" text-anchor="middle" font-family="${MONO}" font-size="15" fill="${C.signal}">BEWERBUNG</text>
      ${checkBadge(422, 46, 18, C.mint, C.ink, 3)}
      <text x="28" y="112" font-family="${SANS}" font-size="26" font-weight="700" fill="${C.ink}">1. Lebenslauf &amp; Profil</text>
      <text x="28" y="162" font-family="${SANS}" font-size="26" font-weight="700" fill="${C.ink}">2. Anschreiben</text>
      <rect x="28" y="196" width="414" height="66" rx="16" fill="${C.ink}"/>
      <circle cx="60" cy="229" r="7" fill="${C.amber}"/>
      <text x="82" y="238" font-family="${SANS}" font-size="23" font-weight="700" fill="${C.white}">3. Vorstellungsgespräch</text>
    </g>
    ${waveform(74, 386, 1.02, C.signal, 0.92)}
    ${bubbleMark(1024, 62, 0.9, C.ink)}
    <text x="74" y="576" font-family="${MONO}" font-size="21" letter-spacing="1.1" fill="${C.ink}" opacity="0.82">Lebenslauf · Gespräch · Beruf</text>
    `,
    'Ausbildung'
  ),

  'speaking-lab.svg': svgWrap(
    1200,
    675,
    C.signal,
    `
    <circle cx="980" cy="540" r="295" fill="${C.ink}" opacity="0.18"/>
    ${gridDots(810, 68, 8, 3, 40, C.white, 0.14)}
    ${pill(72, 64, 224, 48, C.ink, C.amber, '01 · 02 · 03', 19, 1.4)}
    ${pill(312, 64, 210, 48, C.white, C.ink, '4× 60 min', 18, 0.8)}
    ${bubbleShape(78, 186, 718, 168, C.ink, 0.2)}
    ${bubbleShape(72, 178, 718, 168, C.white, 1)}
    <text x="122" y="278" font-family="${SANS}" font-size="54" font-weight="700" fill="${C.ink}">Passt es am Freitag?</text>
    ${waveform(72, 430, 1.45, C.amber, 1)}
    ${bubbleMark(902, 188, 1.98, C.white)}
    <rect x="640" y="468" width="488" height="78" rx="39" fill="${C.amber}"/>
    <text x="884" y="518" text-anchor="middle" font-family="${SANS}" font-size="31" font-weight="700" fill="${C.ink}">Jetzt bist du dran.</text>
    <text x="74" y="614" font-family="${MONO}" font-size="21" letter-spacing="1.2" fill="${C.white}" opacity="0.94">Frage · Antwort · Feedback</text>
    `,
    'Speaking Lab'
  ),

  'private-3.svg': svgWrap(
    1200,
    675,
    C.ink,
    `
    <path d="M0 590L1200 470V675H0Z" fill="${C.inkDeep}"/>
    ${gridDots(72, 536, 9, 3, 40, C.sky, 0.11)}
    ${pill(72, 64, 224, 48, C.signal, C.white, 'CEFR A1–B2', 19, 1.2)}
    ${pill(312, 64, 152, 48, C.mint, C.ink, '03 MAX', 18, 1.2)}
    <text x="64" y="294" font-family="${SANS}" font-size="146" font-weight="700" letter-spacing="-4" fill="${C.white}">03 MAX</text>
    <text x="74" y="362" font-family="${SANS}" font-size="32" font-weight="700" fill="${C.amber}">Fragen · Antworten · Bestätigen</text>
    ${bubbleMark(72, 418, 1.18, C.mint)}
    ${bubbleMark(226, 418, 1.18, C.white)}
    ${bubbleMark(380, 418, 1.18, C.sky)}
    <g transform="translate(670, 118)">
      <rect width="458" height="444" rx="28" fill="${C.inkSoft}" stroke="${C.sky}" stroke-opacity="0.24" stroke-width="2"/>
      <text x="38" y="64" font-family="${MONO}" font-size="20" letter-spacing="1.4" fill="${C.mint}">01 · 02 · 03</text>
      ${waveform(306, 42, 0.36, C.amber, 0.95)}
      <rect x="38" y="96" width="382" height="82" rx="16" fill="${C.mint}"/>
      <text x="62" y="146" font-family="${SANS}" font-size="23" font-weight="700" fill="${C.ink}">01  Termin anfragen</text>
      <rect x="38" y="198" width="382" height="82" rx="16" fill="${C.white}"/>
      <text x="62" y="248" font-family="${SANS}" font-size="22" font-weight="700" fill="${C.ink}">02  Alternative vorschlagen</text>
      <rect x="38" y="300" width="382" height="82" rx="16" fill="${C.amber}"/>
      <text x="62" y="350" font-family="${SANS}" font-size="23" font-weight="700" fill="${C.ink}">03  Uhrzeit bestätigen</text>
    </g>
    `,
    '03 MAX'
  ),

  'exam-prep.svg': svgWrap(
    1200,
    675,
    C.paper,
    `
    <rect x="0" y="0" width="1200" height="14" fill="${C.signal}"/>
    ${gridDots(74, 520, 9, 3, 38, C.ink, 0.08)}
    ${pill(72, 64, 304, 48, C.ink, C.white, 'Goethe · Telc · ÖSD', 18, 1)}
    <text x="70" y="238" font-family="${SANS}" font-size="78" font-weight="700" fill="${C.ink}">Sprechen ·</text>
    <text x="70" y="326" font-family="${SANS}" font-size="78" font-weight="700" fill="${C.signal}">Schreiben ·</text>
    <text x="70" y="414" font-family="${SANS}" font-size="78" font-weight="700" fill="${C.ink}">Hören.</text>
    <g transform="translate(590, 118)">
      <rect x="8" y="10" width="538" height="422" rx="28" fill="${C.ink}" opacity="0.08"/>
      <rect width="538" height="422" rx="28" fill="${C.sky}"/>
      <rect x="34" y="34" width="470" height="58" rx="14" fill="${C.white}"/>
      <text x="60" y="71" font-family="${MONO}" font-size="20" letter-spacing="1.2" fill="${C.signal}">B1–B2 · 01 · 02 · 03</text>
      <circle cx="468" cy="63" r="8" fill="${C.amber}"/>
      <text x="38" y="170" font-family="${SANS}" font-size="48" font-weight="700" fill="${C.ink}">Was meinen Sie?</text>
      <rect x="38" y="218" width="462" height="62" rx="14" fill="${C.mint}"/>
      ${checkBadge(72, 249, 16, C.ink, C.mint, 3)}
      <text x="104" y="258" font-family="${SANS}" font-size="23" font-weight="700" fill="${C.ink}">Standpunkt + Begründung</text>
      <rect x="38" y="300" width="462" height="62" rx="14" fill="${C.white}"/>
      <circle cx="72" cy="331" r="7" fill="${C.signal}"/>
      <text x="96" y="340" font-family="${SANS}" font-size="23" font-weight="700" fill="${C.ink}">Goethe · Telc · ÖSD</text>
    </g>
    ${bubbleMark(498, 496, 0.85, C.signal)}
    <text x="72" y="610" font-family="${MONO}" font-size="21" letter-spacing="1.1" fill="${C.ink}" opacity="0.86">B1–B2 · 12h · Feedback</text>
    `,
    'Goethe · Telc · ÖSD'
  ),

  'deutsch-im-alltag.svg': svgWrap(
    1200,
    675,
    C.amber,
    `
    <circle cx="1055" cy="145" r="245" fill="${C.ink}" opacity="0.06"/>
    ${gridDots(74, 586, 10, 2, 36, C.ink, 0.14)}
    ${pill(72, 64, 210, 48, C.ink, C.white, 'CEFR A1–B2', 19, 1)}
    <text x="66" y="266" font-family="${SANS}" font-size="88" font-weight="700" letter-spacing="-2" fill="${C.ink}">Deutsch</text>
    <text x="66" y="356" font-family="${SANS}" font-size="88" font-weight="700" letter-spacing="-2" fill="${C.ink}">im Alltag.</text>
    <text x="72" y="424" font-family="${SANS}" font-size="29" font-weight="700" fill="${C.ink}" opacity="0.9">Termin · Wohnung · Praxis · Beruf</text>
    ${bubbleShape(646, 174, 482, 130, C.ink, 1)}
    <text x="694" y="253" font-family="${SANS}" font-size="40" font-weight="700" fill="${C.white}">Morgen um zehn?</text>
    <rect x="652" y="376" width="476" height="82" rx="20" fill="${C.ink}" opacity="0.12"/>
    <rect x="646" y="368" width="476" height="82" rx="20" fill="${C.white}"/>
    <text x="686" y="419" font-family="${SANS}" font-size="31" font-weight="700" fill="${C.ink}">Etwas langsamer, bitte.</text>
    ${waveform(72, 484, 1.0, C.ink, 0.92)}
    <rect x="646" y="486" width="296" height="60" rx="30" fill="${C.signal}"/>
    <text x="794" y="525" text-anchor="middle" font-family="${SANS}" font-size="26" font-weight="700" fill="${C.white}">Du bist dran.</text>
    ${bubbleMark(1022, 468, 1.05, C.ink)}
    `,
    'Deutsch im Alltag'
  ),

  // ── 5 SERVICE BANNERS (1200x675, language-neutral & German-centric) ──
  'placement.svg': svgWrap(
    1200,
    675,
    C.sky,
    `
    <circle cx="980" cy="340" r="250" fill="${C.white}" opacity="0.45"/>
    ${gridDots(828, 72, 8, 5, 42, C.signal, 0.14)}
    ${pill(72, 64, 224, 48, C.ink, C.white, 'CEFR A1–B2', 19, 1.2)}
    <text x="68" y="256" font-family="${SANS}" font-size="86" font-weight="700" letter-spacing="-2" fill="${C.ink}">A1 → A2</text>
    <text x="68" y="352" font-family="${SANS}" font-size="86" font-weight="700" letter-spacing="-2" fill="${C.signal}">B1 → B2</text>
    <g transform="translate(72, 426)">
      <rect x="0" y="0" width="150" height="88" rx="18" fill="${C.mint}"/>
      <text x="75" y="56" text-anchor="middle" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.ink}">A1</text>
      ${arrowRight(156, 44, 20, C.ink, 3)}
      <rect x="182" y="0" width="150" height="88" rx="18" fill="${C.white}"/>
      <text x="257" y="56" text-anchor="middle" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.ink}">A2</text>
      ${arrowRight(338, 44, 20, C.ink, 3)}
      <rect x="364" y="0" width="150" height="88" rx="18" fill="${C.signal}"/>
      <text x="439" y="56" text-anchor="middle" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.white}">B1</text>
      ${arrowRight(520, 44, 20, C.ink, 3)}
      <rect x="546" y="0" width="150" height="88" rx="18" fill="${C.ink}"/>
      <text x="621" y="56" text-anchor="middle" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.amber}">B2</text>
    </g>
    <text x="72" y="588" font-family="${MONO}" font-size="21" letter-spacing="1.2" fill="${C.ink}" opacity="0.88">Frage · Antwort · Feedback</text>
    ${bubbleMark(900, 232, 2.08, C.signal)}
    `,
    'CEFR A1–B2'
  ),

  'speaking-club.svg': svgWrap(
    1200,
    675,
    C.ink,
    `
    <circle cx="962" cy="336" r="275" fill="${C.signal}" opacity="0.22"/>
    ${gridDots(72, 560, 8, 2, 38, C.sky, 0.14)}
    ${pill(72, 64, 224, 48, C.amber, C.ink, '01 · 02 · 03', 19, 1.4)}
    ${pill(312, 64, 224, 48, C.inkSoft, C.mint, 'CEFR A1–B2', 18, 1.1)}
    <text x="68" y="256" font-family="${SANS}" font-size="88" font-weight="700" letter-spacing="-2" fill="${C.white}">Du bist</text>
    <text x="68" y="352" font-family="${SANS}" font-size="88" font-weight="700" letter-spacing="-2" fill="${C.amber}">dran.</text>
    ${waveform(72, 418, 1.48, C.amber, 1)}
    <text x="74" y="608" font-family="${MONO}" font-size="21" letter-spacing="1.2" fill="${C.mint}">Frage · Antwort · Feedback</text>
    <rect x="650" y="458" width="474" height="68" rx="34" fill="${C.white}"/>
    <text x="887" y="501" text-anchor="middle" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.ink}">Passt es am Freitag?</text>
    <rect x="694" y="544" width="430" height="60" rx="30" fill="${C.mint}"/>
    <text x="909" y="583" text-anchor="middle" font-family="${SANS}" font-size="26" font-weight="700" fill="${C.ink}">Morgen um zehn?</text>
    ${bubbleMark(892, 182, 2.05, C.white)}
    `,
    'Du bist dran.'
  ),

  'exam-training.svg': svgWrap(
    1200,
    675,
    C.mint,
    `
    <circle cx="1010" cy="180" r="210" fill="${C.white}" opacity="0.42"/>
    ${gridDots(832, 444, 8, 4, 40, C.ink, 0.12)}
    ${pill(72, 64, 304, 48, C.ink, C.white, 'Goethe · Telc · ÖSD', 18, 1)}
    ${pill(392, 64, 148, 48, C.white, C.ink, 'B1–B2', 19, 1)}
    <text x="68" y="256" font-family="${SANS}" font-size="82" font-weight="700" letter-spacing="-2" fill="${C.ink}">Sprechen ·</text>
    <text x="68" y="348" font-family="${SANS}" font-size="82" font-weight="700" letter-spacing="-2" fill="${C.signal}">Schreiben · Hören</text>
    <rect x="78" y="426" width="664" height="86" rx="20" fill="${C.ink}" opacity="0.1"/>
    <rect x="72" y="418" width="664" height="86" rx="20" fill="${C.white}"/>
    ${checkBadge(118, 461, 18, C.ink, C.mint, 3.2)}
    <text x="154" y="472" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">Standpunkt + Begründung</text>
    <g transform="translate(72, 536)">
      <rect x="0" y="0" width="170" height="58" rx="14" fill="${C.ink}"/>
      <text x="85" y="37" text-anchor="middle" font-family="${MONO}" font-size="20" fill="${C.amber}">01 · Hören</text>
      <rect x="188" y="0" width="198" height="58" rx="14" fill="${C.signal}"/>
      <text x="287" y="37" text-anchor="middle" font-family="${MONO}" font-size="20" fill="${C.white}">02 · Sprechen</text>
      <rect x="404" y="0" width="214" height="58" rx="14" fill="${C.white}"/>
      <text x="511" y="37" text-anchor="middle" font-family="${MONO}" font-size="20" fill="${C.ink}">03 · Schreiben</text>
    </g>
    ${bubbleMark(910, 188, 1.98, C.ink)}
    `,
    'Goethe · Telc · ÖSD'
  ),

  'ai-practice.svg': svgWrap(
    1200,
    675,
    C.ink,
    `
    <rect x="0" y="655" width="1200" height="20" fill="${C.mint}"/>
    <path d="M0 540L1200 410V655H0Z" fill="${C.inkDeep}"/>
    ${pill(72, 64, 344, 48, C.mint, C.ink, '1:1 · Fokus · Feedback', 18, 0.9)}
    <text x="68" y="252" font-family="${SANS}" font-size="82" font-weight="700" letter-spacing="-2" fill="${C.white}">Wort · Satz ·</text>
    <text x="68" y="344" font-family="${SANS}" font-size="82" font-weight="700" letter-spacing="-2" fill="${C.mint}">Dialog.</text>
    <g transform="translate(72, 412)">
      <rect width="690" height="176" rx="24" fill="${C.inkSoft}" stroke="${C.mint}" stroke-opacity="0.42" stroke-width="2"/>
      ${bubbleMark(34, 32, 0.44, C.white)}
      <text x="96" y="60" font-family="${MONO}" font-size="20" letter-spacing="1.2" fill="${C.amber}">01 · 02 · 03</text>
      <text x="36" y="114" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.white}">Passt es am Freitag?</text>
      <rect x="466" y="32" width="60" height="36" rx="18" fill="${C.amber}"/>
      <text x="496" y="57" text-anchor="middle" font-family="${MONO}" font-size="16" fill="${C.ink}">+1d</text>
      <rect x="536" y="32" width="60" height="36" rx="18" fill="${C.mint}"/>
      <text x="566" y="57" text-anchor="middle" font-family="${MONO}" font-size="16" fill="${C.ink}">+3d</text>
      <rect x="606" y="32" width="60" height="36" rx="18" fill="${C.sky}"/>
      <text x="636" y="57" text-anchor="middle" font-family="${MONO}" font-size="16" fill="${C.ink}">+7d</text>
      <text x="36" y="150" font-family="${MONO}" font-size="18" fill="${C.mint}">Frage · Antwort · Feedback</text>
    </g>
    ${waveform(842, 248, 0.96, C.amber, 1)}
    ${bubbleMark(918, 392, 1.35, C.sky)}
    `,
    'Wort · Satz · Dialog'
  ),

  'student-guide.svg': svgWrap(
    1200,
    675,
    C.paper,
    `
    <rect x="0" y="0" width="1200" height="14" fill="${C.amber}"/>
    ${gridDots(74, 578, 12, 2, 36, C.ink, 0.08)}
    ${pill(72, 64, 224, 48, C.signal, C.white, '01 · 02 · 03', 19, 1.4)}
    ${pill(312, 64, 206, 48, C.ink, C.white, 'CEFR A1–B2', 18, 1.1)}
    <text x="68" y="246" font-family="${SANS}" font-size="82" font-weight="700" letter-spacing="-2" fill="${C.ink}">Wort · Satz ·</text>
    <text x="68" y="338" font-family="${SANS}" font-size="82" font-weight="700" letter-spacing="-2" fill="${C.signal}">Dialog.</text>
    <g transform="translate(72, 412)">
      <rect x="0" y="0" width="318" height="122" rx="22" fill="${C.sky}"/>
      ${clockIcon(52, 61, 20, C.ink, C.signal, 3.2)}
      <text x="92" y="54" font-family="${MONO}" font-size="18" fill="${C.signal}">01</text>
      <text x="92" y="84" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.ink}">Zeitzone</text>

      <rect x="346" y="0" width="318" height="122" rx="22" fill="${C.mint}"/>
      ${audioMiniIcon(398, 61, C.ink)}
      <text x="438" y="54" font-family="${MONO}" font-size="18" fill="${C.ink}">02</text>
      <text x="438" y="84" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.ink}">Toncheck</text>

      <rect x="692" y="0" width="364" height="122" rx="22" fill="${C.ink}"/>
      ${checkBadge(744, 61, 20, C.amber, C.ink, 3.2)}
      <text x="784" y="54" font-family="${MONO}" font-size="18" fill="${C.amber}">03</text>
      <text x="784" y="84" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.white}">Du bist dran.</text>
    </g>
    ${bubbleMark(910, 144, 1.88, C.signal)}
    `,
    '01 · 02 · 03'
  ),
};

// ── 5 BESPOKE EDITORIAL ILLUSTRATIONS (src/assets/graphics/visual-*.svg) ──
const visuals = {
  'visual-course-intro.svg': svgWrap(
    800,
    600,
    C.paper,
    `
    <circle cx="710" cy="96" r="190" fill="${C.sky}" opacity="0.72"/>
    <circle cx="88" cy="534" r="140" fill="${C.mint}" opacity="0.65"/>
    ${gridDots(56, 56, 6, 4, 34, C.ink, 0.1)}
    <g transform="translate(64, 68)">
      <rect x="10" y="14" width="672" height="464" rx="28" fill="${C.ink}" opacity="0.09"/>
      <rect width="672" height="464" rx="28" fill="${C.white}" stroke="${C.ink}" stroke-opacity="0.12" stroke-width="2"/>
      <!-- Header chrome -->
      <rect width="672" height="68" rx="28" fill="${C.ink}"/>
      <rect y="36" width="672" height="32" fill="${C.ink}"/>
      <circle cx="38" cy="34" r="7" fill="${C.amber}"/>
      <circle cx="62" cy="34" r="7" fill="${C.mint}"/>
      <circle cx="86" cy="34" r="7" fill="${C.sky}"/>
      <text x="122" y="40" font-family="${MONO}" font-size="16" letter-spacing="1.4" fill="${C.white}" opacity="0.92">CEFR A1–B2</text>
      ${pill(524, 18, 120, 32, C.signal, C.white, '01 · 02', 14, 1.2)}

      <!-- Teacher waveform + prompt -->
      <g transform="translate(36, 102)">
        <rect width="380" height="68" rx="18" fill="${C.sky}"/>
        <circle cx="36" cy="34" r="18" fill="${C.signal}"/>
        <text x="36" y="40" text-anchor="middle" font-family="${MONO}" font-size="14" fill="${C.white}">01</text>
        ${waveform(72, 13, 0.44, C.signal, 1)}
        <rect x="234" y="21" width="124" height="26" rx="13" fill="${C.white}"/>
        <text x="296" y="39" text-anchor="middle" font-family="${MONO}" font-size="12" fill="${C.ink}">Frage</text>
      </g>
      ${bubbleShape(36, 186, 428, 76, C.mint, 1)}
      <text x="70" y="234" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">Passt es am Freitag?</text>

      <!-- Learner reply -->
      ${bubbleShapeRight(194, 304, 442, 76, C.ink, 1)}
      <text x="415" y="352" text-anchor="middle" font-family="${SANS}" font-size="27" font-weight="700" fill="${C.amber}">Da kann ich leider nicht.</text>
      <circle cx="608" cy="284" r="16" fill="${C.amber}"/>
      <text x="608" y="289" text-anchor="middle" font-family="${MONO}" font-size="13" fill="${C.ink}">02</text>

      <!-- Footer bar -->
      <rect x="36" y="408" width="600" height="2" fill="${C.ink}" opacity="0.1"/>
      ${bubbleMark(36, 416, 0.34, C.signal)}
      <text x="86" y="440" font-family="${MONO}" font-size="15" letter-spacing="1" fill="${C.ink}" opacity="0.82">Wort · Satz · Dialog</text>
      <text x="636" y="440" text-anchor="end" font-family="${MONO}" font-size="15" fill="${C.signal}">Feedback</text>
    </g>
    `,
    'Passt es am Freitag?'
  ),

  'visual-course-details.svg': svgWrap(
    800,
    680,
    C.sky,
    `
    <circle cx="716" cy="590" r="180" fill="${C.signal}" opacity="0.09"/>
    ${gridDots(56, 56, 8, 3, 38, C.signal, 0.14)}

    <!-- Top card: CEFR progression ladder -->
    <g transform="translate(56, 56)">
      <rect x="8" y="10" width="688" height="248" rx="28" fill="${C.ink}" opacity="0.08"/>
      <rect width="688" height="248" rx="28" fill="${C.white}"/>
      ${pill(32, 26, 178, 38, C.ink, C.white, 'CEFR A1–B2', 15, 1.2)}
      ${pill(496, 26, 160, 38, C.mint, C.ink, 'B2.1 · B2.2', 15, 1)}

      <!-- Ascending step bars -->
      <rect x="44" y="162" width="132" height="54" rx="14" fill="${C.mint}"/>
      <text x="110" y="198" text-anchor="middle" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.ink}">A1</text>

      <rect x="200" y="138" width="132" height="78" rx="14" fill="${C.sky}"/>
      <text x="266" y="186" text-anchor="middle" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.ink}">A2</text>

      <rect x="356" y="110" width="132" height="106" rx="14" fill="${C.signal}"/>
      <text x="422" y="172" text-anchor="middle" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.white}">B1</text>

      <rect x="512" y="84" width="132" height="132" rx="14" fill="${C.ink}"/>
      <text x="578" y="158" text-anchor="middle" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.amber}">B2</text>
    </g>

    <!-- Middle card: CET / EET / UTC -->
    <g transform="translate(56, 338)">
      <rect width="688" height="178" rx="28" fill="${C.ink}"/>
      ${clockIcon(66, 89, 28, C.mint, C.amber, 4)}
      <text x="116" y="72" font-family="${MONO}" font-size="16" letter-spacing="1.2" fill="${C.mint}">CET · EET · UTC</text>
      <text x="116" y="108" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.white}">72h · 84h · 2× 48h</text>
      ${waveform(432, 48, 0.72, C.amber, 1)}
      <text x="116" y="142" font-family="${MONO}" font-size="15" fill="${C.sky}" opacity="0.9">1:1 · 03 MAX · Fokus</text>
    </g>

    <!-- Bottom cadence chips + bubbleMark -->
    <g transform="translate(56, 548)">
      <rect x="0" y="0" width="176" height="76" rx="20" fill="${C.white}"/>
      <text x="26" y="31" font-family="${MONO}" font-size="14" fill="${C.signal}">01</text>
      <text x="26" y="59" font-family="${SANS}" font-size="24" font-weight="700" fill="${C.ink}">Wort</text>

      <rect x="196" y="0" width="176" height="76" rx="20" fill="${C.mint}"/>
      <text x="222" y="31" font-family="${MONO}" font-size="14" fill="${C.ink}">02</text>
      <text x="222" y="59" font-family="${SANS}" font-size="24" font-weight="700" fill="${C.ink}">Satz</text>

      <rect x="392" y="0" width="188" height="76" rx="20" fill="${C.amber}"/>
      <text x="418" y="31" font-family="${MONO}" font-size="14" fill="${C.ink}">03</text>
      <text x="418" y="59" font-family="${SANS}" font-size="24" font-weight="700" fill="${C.ink}">Dialog</text>

      ${bubbleMark(604, -4, 0.78, C.signal)}
    </g>
    `,
    'CEFR A1–B2'
  ),

  'visual-course-learn.svg': svgWrap(
    800,
    680,
    C.paper,
    `
    <rect x="0" y="0" width="800" height="12" fill="${C.mint}"/>
    ${gridDots(586, 48, 5, 4, 38, C.ink, 0.08)}

    <!-- Header bar -->
    ${pill(56, 46, 250, 44, C.ink, C.white, 'Frage · Antwort · Feedback', 14, 0.8)}
    ${bubbleMark(676, 36, 0.64, C.signal)}

    <!-- Card 01: Flagged sentence -->
    <g transform="translate(56, 124)">
      <rect x="8" y="10" width="600" height="156" rx="24" fill="${C.ink}" opacity="0.07"/>
      <rect width="600" height="156" rx="24" fill="${C.white}" stroke="${C.ink}" stroke-opacity="0.16" stroke-width="2"/>
      ${pill(28, 24, 62, 32, C.ink, C.amber, '01', 15, 1)}
      <text x="108" y="45" font-family="${MONO}" font-size="15" letter-spacing="1" fill="${C.ink}" opacity="0.78">Korrektur</text>
      ${crossBadge(548, 42, 18, C.amber, C.ink, 3)}
      <text x="32" y="114" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}" opacity="0.62">Ich habe nach Hause gegangen.</text>
      <line x1="80" y1="104" x2="154" y2="104" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="80" y="124" width="74" height="6" rx="3" fill="${C.amber}"/>
    </g>

    <!-- Connector arrow 01 -> 02 -->
    <path d="M356 284V316M344 304L356 318L368 304" fill="none" stroke="${C.signal}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Card 02: Corrected sentence (Mint highlight) -->
    <g transform="translate(144, 324)">
      <rect x="8" y="10" width="600" height="156" rx="24" fill="${C.ink}" opacity="0.08"/>
      <rect width="600" height="156" rx="24" fill="${C.mint}" stroke="${C.ink}" stroke-width="2"/>
      ${pill(28, 24, 62, 32, C.signal, C.white, '02', 15, 1)}
      <text x="108" y="45" font-family="${MONO}" font-size="15" letter-spacing="1" fill="${C.ink}">Feedback</text>
      ${checkBadge(548, 42, 18, C.ink, C.mint, 3.2)}
      <rect x="78" y="80" width="58" height="44" rx="10" fill="${C.white}"/>
      <text x="32" y="114" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">Ich bin nach Hause gegangen.</text>
    </g>

    <!-- Curved retry loop arrow 02 -> 03 -> back -->
    <path d="M444 484V518M432 506L444 520L456 506" fill="none" stroke="${C.signal}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M744 402C780 402 780 202 668 202" fill="none" stroke="${C.signal}" stroke-width="3.5" stroke-dasharray="8 8" stroke-linecap="round" opacity="0.65"/>
    <path d="M678 193L664 202L678 211" fill="none" stroke="${C.signal}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>

    <!-- Card 03: Retry active -->
    <g transform="translate(56, 526)">
      <rect width="688" height="106" rx="24" fill="${C.ink}"/>
      ${pill(28, 35, 62, 36, C.amber, C.ink, '03', 16, 1)}
      <text x="114" y="62" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.white}">Jetzt bist du dran.</text>
      ${waveform(418, 26, 0.54, C.amber, 1)}
      ${bubbleMark(622, 30, 0.44, C.mint)}
    </g>
    `,
    'Ich bin nach Hause gegangen.'
  ),

  'visual-service-intro.svg': svgWrap(
    800,
    600,
    C.mint,
    `
    <circle cx="630" cy="246" r="210" fill="${C.white}" opacity="0.48"/>
    ${gridDots(56, 54, 6, 4, 38, C.ink, 0.11)}

    <!-- Top pill -->
    ${pill(56, 52, 204, 42, C.ink, C.white, 'CEFR A1–B2', 16, 1.2)}

    <!-- Speech-bubble 2x2 ladder grid -->
    <g transform="translate(56, 134)">
      <!-- A1 -->
      <rect x="6" y="8" width="196" height="122" rx="26" fill="${C.ink}" opacity="0.08"/>
      <path d="M0 28A28 28 0 0 1 28 0H168A28 28 0 0 1 196 28V94A28 28 0 0 1 168 122H54L24 146V122H28A28 28 0 0 1 0 94Z" fill="${C.white}"/>
      <text x="34" y="68" font-family="${SANS}" font-size="44" font-weight="700" fill="${C.ink}">A1</text>
      <circle cx="152" cy="40" r="8" fill="${C.amber}"/>
      <text x="34" y="99" font-family="${MONO}" font-size="14" fill="${C.ink}" opacity="0.72">01 · Wort</text>

      <!-- A2 -->
      <g transform="translate(226, 0)">
        <rect x="6" y="8" width="196" height="122" rx="26" fill="${C.ink}" opacity="0.08"/>
        <path d="M0 28A28 28 0 0 1 28 0H168A28 28 0 0 1 196 28V94A28 28 0 0 1 168 122H54L24 146V122H28A28 28 0 0 1 0 94Z" fill="${C.sky}"/>
        <text x="34" y="68" font-family="${SANS}" font-size="44" font-weight="700" fill="${C.ink}">A2</text>
        <circle cx="152" cy="40" r="8" fill="${C.signal}"/>
        <text x="34" y="99" font-family="${MONO}" font-size="14" fill="${C.ink}" opacity="0.72">02 · Satz</text>
      </g>

      <!-- B1 -->
      <g transform="translate(0, 174)">
        <rect x="6" y="8" width="196" height="122" rx="26" fill="${C.ink}" opacity="0.1"/>
        <path d="M0 28A28 28 0 0 1 28 0H168A28 28 0 0 1 196 28V94A28 28 0 0 1 168 122H54L24 146V122H28A28 28 0 0 1 0 94Z" fill="${C.signal}"/>
        <text x="34" y="68" font-family="${SANS}" font-size="44" font-weight="700" fill="${C.white}">B1</text>
        <circle cx="152" cy="40" r="8" fill="${C.amber}"/>
        <text x="34" y="99" font-family="${MONO}" font-size="14" fill="${C.mint}">03 · Dialog</text>
      </g>

      <!-- B2 -->
      <g transform="translate(226, 174)">
        <path d="M0 28A28 28 0 0 1 28 0H168A28 28 0 0 1 196 28V94A28 28 0 0 1 168 122H54L24 146V122H28A28 28 0 0 1 0 94Z" fill="${C.ink}"/>
        <text x="34" y="68" font-family="${SANS}" font-size="44" font-weight="700" fill="${C.amber}">B2</text>
        <circle cx="152" cy="40" r="8" fill="${C.mint}"/>
        <text x="34" y="99" font-family="${MONO}" font-size="14" fill="${C.sky}">B2.1 · B2.2</text>
      </g>
    </g>

    <!-- Hero Brand Mark -->
    ${bubbleMark(542, 168, 1.88, C.ink)}

    <!-- Bottom Ladder Bar -->
    <g transform="translate(56, 480)">
      <rect width="688" height="72" rx="22" fill="${C.ink}"/>
      <text x="34" y="45" font-family="${SANS}" font-size="24" font-weight="700" fill="${C.white}">A1 → A2 → B1 → B2</text>
      ${waveform(436, 15, 0.42, C.amber, 1)}
      ${pill(576, 18, 86, 36, C.amber, C.ink, '01–03', 14, 0.8)}
    </g>
    `,
    'A1 → A2 → B1 → B2'
  ),

  'visual-service-detail.svg': svgWrap(
    800,
    640,
    C.ink,
    `
    <path d="M0 510L800 370V640H0Z" fill="${C.inkDeep}"/>
    ${gridDots(586, 56, 5, 4, 38, C.sky, 0.12)}

    <!-- +1d / +3d / +7d card -->
    <g transform="translate(56, 56)">
      <rect width="688" height="528" rx="30" fill="${C.inkSoft}" stroke="${C.sky}" stroke-opacity="0.24" stroke-width="2"/>

      <!-- Header -->
      ${bubbleMark(36, 32, 0.46, C.white)}
      <text x="98" y="64" font-family="${MONO}" font-size="17" letter-spacing="1.2" fill="${C.mint}">Frage · Antwort · Feedback</text>
      ${pill(502, 36, 150, 38, C.signal, C.white, '1:1 · Fokus', 14, 0.8)}

      <!-- Prompt card -->
      <rect x="36" y="108" width="616" height="106" rx="22" fill="${C.white}"/>
      <text x="68" y="156" font-family="${SANS}" font-size="34" font-weight="700" fill="${C.ink}">Was meinen Sie?</text>
      <circle cx="75" cy="186" r="6" fill="${C.signal}"/>
      <text x="92" y="191" font-family="${MONO}" font-size="16" fill="${C.ink}" opacity="0.82">Standpunkt + Begründung</text>
      ${checkBadge(606, 161, 20, C.mint, C.ink, 3.2)}

      <!-- Timeline connector -->
      <line x1="126" y1="296" x2="562" y2="296" stroke="${C.sky}" stroke-opacity="0.35" stroke-width="4" stroke-linecap="round"/>

      <!-- +1d node -->
      <g transform="translate(46, 250)">
        <rect width="160" height="162" rx="24" fill="${C.amber}"/>
        <text x="80" y="68" text-anchor="middle" font-family="${SANS}" font-size="40" font-weight="700" fill="${C.ink}">+1d</text>
        ${checkBadge(80, 108, 16, C.ink, C.amber, 2.8)}
        <text x="80" y="146" text-anchor="middle" font-family="${MONO}" font-size="15" fill="${C.ink}">Wort</text>
      </g>

      <!-- +3d node -->
      <g transform="translate(264, 250)">
        <rect width="160" height="162" rx="24" fill="${C.mint}"/>
        <text x="80" y="68" text-anchor="middle" font-family="${SANS}" font-size="40" font-weight="700" fill="${C.ink}">+3d</text>
        ${checkBadge(80, 108, 16, C.ink, C.mint, 2.8)}
        <text x="80" y="146" text-anchor="middle" font-family="${MONO}" font-size="15" fill="${C.ink}">Satz</text>
      </g>

      <!-- +7d node -->
      <g transform="translate(482, 250)">
        <rect width="160" height="162" rx="24" fill="${C.sky}"/>
        <text x="80" y="68" text-anchor="middle" font-family="${SANS}" font-size="40" font-weight="700" fill="${C.ink}">+7d</text>
        ${checkBadge(80, 108, 16, C.signal, C.white, 2.8)}
        <text x="80" y="146" text-anchor="middle" font-family="${MONO}" font-size="15" fill="${C.ink}">Dialog</text>
      </g>

      <!-- Bottom waveform strip -->
      <rect x="36" y="444" width="616" height="58" rx="18" fill="${C.inkDeep}"/>
      ${waveform(58, 452, 0.42, C.amber, 1)}
      <text x="626" y="480" text-anchor="end" font-family="${MONO}" font-size="16" letter-spacing="1.1" fill="${C.white}" opacity="0.92">1:1 · Fokus · Feedback</text>
    </g>
    `,
    '+1d · +3d · +7d'
  ),
};

for (const [name, content] of Object.entries(banners)) {
  fs.writeFileSync(path.join(bannersDir, name), content, 'utf8');
}
for (const [name, content] of Object.entries(visuals)) {
  fs.writeFileSync(path.join(graphicsDir, name), content, 'utf8');
}

console.log(
  `Generated ${Object.keys(banners).length} branded SVG banners in ${bannersDir} and ${Object.keys(visuals).length} editorial visual SVGs in ${graphicsDir}`
);

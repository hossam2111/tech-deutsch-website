import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '..', 'src', 'assets', 'banners');
fs.mkdirSync(outDir, { recursive: true });

const C = {
  ink: '#132C3D',
  inkDeep: '#0D202D',
  signal: '#2855D9',
  signalDark: '#1E43B0',
  amber: '#FFBF35',
  mint: '#C9F1E3',
  paper: '#F6F4EF',
  sky: '#DFE7FF',
  white: '#FFFFFF',
};

const SANS = `'DM Sans', 'Segoe UI', Arial, sans-serif`;
const MONO = `'DM Mono', Consolas, 'Courier New', monospace`;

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

function waveform(x, y, scale, color, opacity = 1) {
  const rects = WAVE_BARS.map(
    ([bx, by, bh]) =>
      `<rect x="${bx}" y="${by}" width="11.5" height="${bh}" rx="5.75" fill="${color}"/>`
  ).join('');
  return `<g transform="translate(${x},${y}) scale(${scale})" opacity="${opacity}">${rects}</g>`;
}

function bubbleMark(x, y, scale, bodyColor, dotColor) {
  return `<g transform="translate(${x},${y}) scale(${scale})">
    <path d="M3 3H55A42 42 0 0 1 55 87H44L20 101V87H3Z M19 22H73L64 38H54V68H37V38H19Z M64 60A8 8 0 1 0 80 60A8 8 0 1 0 64 60Z" fill="${bodyColor}" fill-rule="evenodd"/>
    <circle cx="72" cy="60" r="8" fill="${dotColor}"/>
  </g>`;
}

function bubbleShape(x, y, w, h, fill, opacity = 1, stroke = 'none', strokeWidth = 0) {
  const r = h / 2;
  return `<path d="M${x} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + 62}L${x + 28} ${y + h + 26}V${y + h}H${x}Z" fill="${fill}" opacity="${opacity}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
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

function pill(x, y, w, h, bg, fg, text, fontSize = 22) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}"/>
    <text x="${x + w / 2}" y="${y + h / 2 + fontSize * 0.34}" text-anchor="middle" font-family="${MONO}" font-size="${fontSize}" font-weight="400" letter-spacing="1.5" fill="${fg}">${escapeXml(text)}</text>
  </g>`;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function svgWrap(bg, inner) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img">
  <rect width="1200" height="675" fill="${bg}"/>
  ${inner}
</svg>
`;
}

const banners = {
  // ── 8 COURSE BANNERS ───────────────────────────────────────────
  'core-a1.svg': svgWrap(
    C.mint,
    `
    ${gridDots(820, 70, 8, 5, 42, C.ink, 0.11)}
    <circle cx="965" cy="405" r="245" fill="${C.signal}" opacity="0.10"/>
    ${bubbleMark(910, 260, 2.05, C.signal, C.amber)}
    ${pill(72, 66, 338, 48, C.ink, C.white, 'TD CORE / ONLINE ONLY', 19)}
    <text x="68" y="425" font-family="${SANS}" font-size="295" font-weight="700" letter-spacing="-10" fill="${C.ink}">A1</text>
    <rect x="72" y="476" width="520" height="68" rx="16" fill="${C.white}"/>
    <text x="102" y="520" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">Ich heiße … und ich wohne in …</text>
    <text x="72" y="596" font-family="${MONO}" font-size="22" fill="${C.ink}" opacity="0.82">12 WEEKS · 72H LIVE · 9H PRACTICE</text>
    `
  ),

  'core-a2.svg': svgWrap(
    C.sky,
    `
    ${gridDots(74, 520, 10, 3, 38, C.signal, 0.15)}
    <path d="M840 -20H1220V695H740Z" fill="${C.signal}" opacity="0.09"/>
    ${pill(72, 66, 338, 48, C.ink, C.white, 'TD CORE / ONLINE ONLY', 19)}
    <text x="68" y="420" font-family="${SANS}" font-size="290" font-weight="700" letter-spacing="-10" fill="${C.ink}">A2</text>
    ${bubbleShape(590, 215, 535, 132, C.white, 1)}
    <text x="636" y="294" font-family="${SANS}" font-size="39" font-weight="700" fill="${C.ink}">Passt es am Freitag?</text>
    <rect x="650" y="405" width="470" height="74" rx="37" fill="${C.ink}"/>
    <text x="885" y="452" text-anchor="middle" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.amber}">Da kann ich leider nicht.</text>
    ${waveform(842, 515, 0.85, C.signal, 0.85)}
    <text x="72" y="486" font-family="${MONO}" font-size="22" fill="${C.ink}" opacity="0.82">12 WEEKS · 72H LIVE · 9H PRACTICE</text>
    `
  ),

  'core-b1.svg': svgWrap(
    C.signal,
    `
    <circle cx="1070" cy="120" r="240" fill="${C.white}" opacity="0.07"/>
    <circle cx="150" cy="640" r="220" fill="${C.ink}" opacity="0.16"/>
    ${gridDots(820, 440, 8, 4, 40, C.white, 0.14)}
    ${pill(72, 66, 338, 48, C.ink, C.white, 'TD CORE / ONLINE ONLY', 19)}
    <text x="68" y="418" font-family="${SANS}" font-size="295" font-weight="700" letter-spacing="-10" fill="${C.white}">B1</text>
    ${waveform(720, 198, 1.25, C.amber, 1)}
    <rect x="622" y="346" width="510" height="84" rx="20" fill="${C.white}"/>
    <text x="658" y="399" font-family="${SANS}" font-size="33" font-weight="700" fill="${C.ink}">Ich finde, dass …</text>
    <text x="72" y="502" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.amber}">Meinung · Alltag · Beruf</text>
    <text x="72" y="576" font-family="${MONO}" font-size="22" fill="${C.white}" opacity="0.9">14 WEEKS · 84H LIVE · 10.5H PRACTICE</text>
    `
  ),

  'core-b2.svg': svgWrap(
    C.ink,
    `
    <path d="M0 540L1200 390V675H0Z" fill="${C.inkDeep}" opacity="0.9"/>
    ${gridDots(830, 80, 8, 4, 42, C.sky, 0.12)}
    ${pill(72, 66, 338, 48, C.signal, C.white, 'TD CORE / ONLINE ONLY', 19)}
    ${pill(430, 66, 200, 48, C.mint, C.ink, 'B2.1 · B2.2', 19)}
    <text x="68" y="418" font-family="${SANS}" font-size="295" font-weight="700" letter-spacing="-10" fill="${C.amber}">B2</text>
    <rect x="620" y="218" width="510" height="72" rx="16" fill="${C.white}"/>
    <text x="654" y="264" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">Einerseits spare ich Zeit,</text>
    <rect x="620" y="310" width="510" height="72" rx="16" fill="${C.sky}"/>
    <text x="654" y="356" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">andererseits …</text>
    ${waveform(620, 426, 0.9, C.amber, 0.95)}
    <text x="72" y="564" font-family="${MONO}" font-size="22" fill="${C.mint}">2 UNITS · 8 WEEKS · 48H LIVE EACH</text>
    `
  ),

  'speaking-lab.svg': svgWrap(
    C.signal,
    `
    <circle cx="980" cy="540" r="290" fill="${C.ink}" opacity="0.16"/>
    ${pill(72, 66, 392, 48, C.ink, C.amber, 'TD SPEAKING LAB / ONLINE', 19)}
    ${bubbleShape(72, 178, 720, 170, C.white, 1)}
    <text x="122" y="279" font-family="${SANS}" font-size="60" font-weight="700" fill="${C.ink}">Passt es am Freitag?</text>
    ${waveform(72, 434, 1.45, C.amber, 1)}
    ${bubbleMark(910, 200, 1.9, C.ink, C.amber)}
    <rect x="640" y="472" width="480" height="76" rx="38" fill="${C.amber}"/>
    <text x="880" y="520" text-anchor="middle" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">Jetzt bist du dran.</text>
    <text x="72" y="612" font-family="${MONO}" font-size="22" fill="${C.white}" opacity="0.92">4 SESSIONS / MONTH · 60 MIN EACH</text>
    `
  ),

  'private-3.svg': svgWrap(
    C.ink,
    `
    ${gridDots(68, 490, 9, 3, 40, C.white, 0.08)}
    ${pill(72, 66, 356, 48, C.signal, C.white, 'TD PRIVATE 3 / ONLINE', 19)}
    <text x="68" y="295" font-family="${SANS}" font-size="145" font-weight="700" letter-spacing="-4" fill="${C.white}">03 MAX</text>
    <text x="72" y="362" font-family="${SANS}" font-size="32" font-weight="700" fill="${C.amber}">Fragen · Antworten · Bestätigen</text>
    ${bubbleMark(72, 430, 1.25, C.mint, C.ink)}
    ${bubbleMark(226, 430, 1.25, C.white, C.signal)}
    ${bubbleMark(380, 430, 1.25, C.amber, C.ink)}
    <g transform="translate(720, 128)">
      <rect width="408" height="432" rx="28" fill="#1B3C52" stroke="${C.sky}" stroke-opacity="0.22" stroke-width="2"/>
      <text x="38" y="68" font-family="${MONO}" font-size="20" fill="${C.mint}">ROLE ROTATION</text>
      <rect x="38" y="102" width="332" height="78" rx="16" fill="${C.mint}"/>
      <text x="62" y="150" font-family="${SANS}" font-size="25" font-weight="700" fill="${C.ink}">01  Termin anfragen</text>
      <rect x="38" y="200" width="332" height="78" rx="16" fill="${C.white}"/>
      <text x="62" y="248" font-family="${SANS}" font-size="23" font-weight="700" fill="${C.ink}">02  Alternative vorschlagen</text>
      <rect x="38" y="298" width="332" height="78" rx="16" fill="${C.amber}"/>
      <text x="62" y="346" font-family="${SANS}" font-size="25" font-weight="700" fill="${C.ink}">03  Uhrzeit bestätigen</text>
    </g>
    `
  ),

  'exam-prep.svg': svgWrap(
    C.paper,
    `
    <rect x="0" y="0" width="1200" height="14" fill="${C.signal}"/>
    ${gridDots(74, 520, 10, 3, 38, C.ink, 0.08)}
    ${pill(72, 66, 360, 48, C.ink, C.white, 'TD EXAM PREP / ONLINE', 19)}
    <text x="72" y="240" font-family="${SANS}" font-size="76" font-weight="700" fill="${C.ink}">Sprechen ·</text>
    <text x="72" y="328" font-family="${SANS}" font-size="76" font-weight="700" fill="${C.signal}">Schreiben ·</text>
    <text x="72" y="416" font-family="${SANS}" font-size="76" font-weight="700" fill="${C.ink}">Feedback.</text>
    <g transform="translate(616, 130)">
      <rect width="510" height="405" rx="28" fill="${C.sky}"/>
      <rect x="34" y="34" width="442" height="58" rx="14" fill="${C.white}"/>
      <text x="58" y="71" font-family="${MONO}" font-size="20" fill="${C.signal}">TASK SIMULATION / B1–B2</text>
      <text x="38" y="168" font-family="${SANS}" font-size="52" font-weight="700" fill="${C.ink}">Was meinen Sie?</text>
      <rect x="38" y="218" width="434" height="56" rx="12" fill="${C.mint}"/>
      <text x="60" y="255" font-family="${SANS}" font-size="24" font-weight="700" fill="${C.ink}">✓  Standpunkt + Begründung</text>
      <rect x="38" y="294" width="434" height="56" rx="12" fill="${C.white}"/>
      <text x="60" y="331" font-family="${SANS}" font-size="23" font-weight="700" fill="${C.ink}">Goethe · Telc · ÖSD Format</text>
    </g>
    <text x="72" y="608" font-family="${MONO}" font-size="21" fill="${C.ink}" opacity="0.82">12H TARGETED MODULES · TRAINING ONLY</text>
    `
  ),

  'deutsch-im-alltag.svg': svgWrap(
    C.amber,
    `
    <circle cx="1050" cy="140" r="240" fill="${C.ink}" opacity="0.06"/>
    ${pill(72, 66, 360, 48, C.ink, C.white, 'TD ALLTAG / ONLINE ONLY', 19)}
    <text x="68" y="268" font-family="${SANS}" font-size="88" font-weight="700" letter-spacing="-2" fill="${C.ink}">Deutsch</text>
    <text x="68" y="358" font-family="${SANS}" font-size="88" font-weight="700" letter-spacing="-2" fill="${C.ink}">im Alltag.</text>
    <text x="72" y="428" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}" opacity="0.85">Termin · Wohnung · Praxis · Beruf</text>
    ${bubbleShape(650, 180, 476, 130, C.ink, 1)}
    <text x="698" y="258" font-family="${SANS}" font-size="40" font-weight="700" fill="${C.white}">Morgen um zehn?</text>
    <rect x="650" y="376" width="476" height="82" rx="20" fill="${C.white}"/>
    <text x="690" y="427" font-family="${SANS}" font-size="32" font-weight="700" fill="${C.ink}">Etwas langsamer, bitte.</text>
    ${waveform(72, 496, 1.05, C.ink, 0.92)}
    <rect x="650" y="492" width="320" height="58" rx="29" fill="${C.signal}"/>
    <text x="810" y="529" text-anchor="middle" font-family="${SANS}" font-size="24" font-weight="700" fill="${C.white}">Short Modules</text>
    `
  ),

  // ── 5 SERVICE BANNERS ──────────────────────────────────────────
  'placement.svg': svgWrap(
    C.sky,
    `
    ${gridDots(840, 80, 8, 5, 42, C.signal, 0.14)}
    ${pill(72, 66, 360, 48, C.ink, C.white, 'SERVICE / PLACEMENT', 19)}
    <text x="72" y="268" font-family="${SANS}" font-size="82" font-weight="700" fill="${C.ink}">Start at the</text>
    <text x="72" y="362" font-family="${SANS}" font-size="82" font-weight="700" fill="${C.signal}">right level.</text>
    <g transform="translate(72, 438)">
      <rect x="0" y="0" width="150" height="84" rx="18" fill="${C.mint}"/>
      <text x="75" y="54" text-anchor="middle" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.ink}">A1</text>
      <rect x="174" y="0" width="150" height="84" rx="18" fill="${C.white}"/>
      <text x="249" y="54" text-anchor="middle" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.ink}">A2</text>
      <rect x="348" y="0" width="150" height="84" rx="18" fill="${C.signal}"/>
      <text x="423" y="54" text-anchor="middle" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.white}">B1</text>
      <rect x="522" y="0" width="150" height="84" rx="18" fill="${C.ink}"/>
      <text x="597" y="54" text-anchor="middle" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.amber}">B2</text>
    </g>
    ${bubbleMark(910, 250, 2.05, C.signal, C.amber)}
    `
  ),

  'speaking-club.svg': svgWrap(
    C.ink,
    `
    <circle cx="960" cy="340" r="270" fill="${C.signal}" opacity="0.22"/>
    ${pill(72, 66, 392, 48, C.amber, C.ink, 'SERVICE / SPEAKING CLUB', 19)}
    <text x="72" y="268" font-family="${SANS}" font-size="84" font-weight="700" fill="${C.white}">Speak first.</text>
    <text x="72" y="362" font-family="${SANS}" font-size="84" font-weight="700" fill="${C.amber}">Retry stronger.</text>
    ${waveform(72, 438, 1.5, C.amber, 1)}
    ${bubbleMark(900, 240, 2.0, C.white, C.signal)}
    `
  ),

  'exam-training.svg': svgWrap(
    C.mint,
    `
    ${gridDots(840, 440, 8, 4, 40, C.ink, 0.12)}
    ${pill(72, 66, 360, 48, C.ink, C.white, 'SERVICE / EXAM PREP', 19)}
    <text x="72" y="268" font-family="${SANS}" font-size="82" font-weight="700" fill="${C.ink}">Structured</text>
    <text x="72" y="360" font-family="${SANS}" font-size="82" font-weight="700" fill="${C.signal}">exam practice.</text>
    <rect x="72" y="428" width="600" height="80" rx="20" fill="${C.white}"/>
    <text x="108" y="479" font-family="${SANS}" font-size="30" font-weight="700" fill="${C.ink}">Goethe · Telc · ÖSD · Task Feedback</text>
    ${bubbleMark(910, 200, 1.9, C.ink, C.amber)}
    `
  ),

  'ai-practice.svg': svgWrap(
    C.ink,
    `
    <rect x="0" y="655" width="1200" height="20" fill="${C.mint}"/>
    ${pill(72, 66, 420, 48, C.mint, C.ink, 'OPTIONAL / BETWEEN SESSIONS', 19)}
    <text x="72" y="260" font-family="${SANS}" font-size="78" font-weight="700" fill="${C.white}">Teacher leads.</text>
    <text x="72" y="352" font-family="${SANS}" font-size="78" font-weight="700" fill="${C.mint}">AI supports.</text>
    <g transform="translate(72, 420)">
      <rect width="700" height="148" rx="24" fill="#1B3C52" stroke="${C.mint}" stroke-opacity="0.4" stroke-width="2"/>
      <text x="38" y="56" font-family="${MONO}" font-size="20" fill="${C.amber}">PRIVACY FIRST</text>
      <text x="38" y="106" font-family="${SANS}" font-size="29" font-weight="700" fill="${C.white}">Optional roleplay prompts · No student audio uploaded</text>
    </g>
    ${waveform(842, 260, 0.96, C.amber, 1)}
    `
  ),

  'student-guide.svg': svgWrap(
    C.paper,
    `
    <rect x="0" y="0" width="1200" height="14" fill="${C.amber}"/>
    ${pill(72, 66, 392, 48, C.signal, C.white, 'SERVICE / STUDENT GUIDE', 19)}
    <text x="72" y="260" font-family="${SANS}" font-size="80" font-weight="700" fill="${C.ink}">Ready for your</text>
    <text x="72" y="352" font-family="${SANS}" font-size="80" font-weight="700" fill="${C.signal}">first online class.</text>
    <g transform="translate(72, 426)">
      <rect x="0" y="0" width="290" height="92" rx="18" fill="${C.sky}"/>
      <text x="32" y="56" font-family="${MONO}" font-size="23" fill="${C.ink}">01  TIMEZONE</text>
      <rect x="314" y="0" width="290" height="92" rx="18" fill="${C.mint}"/>
      <text x="346" y="56" font-family="${MONO}" font-size="23" fill="${C.ink}">02  AUDIO TEST</text>
      <rect x="628" y="0" width="356" height="92" rx="18" fill="${C.ink}"/>
      <text x="664" y="56" font-family="${MONO}" font-size="23" fill="${C.amber}">03  ATTENDANCE NOTE</text>
    </g>
    ${bubbleMark(910, 150, 1.85, C.signal, C.amber)}
    `
  ),
};

for (const [name, content] of Object.entries(banners)) {
  fs.writeFileSync(path.join(outDir, name), content, 'utf8');
}
console.log(`Generated ${Object.keys(banners).length} branded SVG banners in ${outDir}`);

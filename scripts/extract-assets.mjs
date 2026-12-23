import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const zipPath = path.resolve(rootDir, '..', 'Tech-Deutsch-Brand-Kit (1).zip');
const assetsDir = path.join(rootDir, 'src', 'assets');

if (!fs.existsSync(zipPath)) {
  console.error(`Missing brand kit archive: ${zipPath}`);
  process.exit(1);
}

const dirs = ['fonts', 'logos', 'graphics'].map((d) => path.join(assetsDir, d));
for (const dir of dirs) {
  fs.mkdirSync(dir, { recursive: true });
}

const wanted = [
  // Fonts (7 TTFs)
  { entry: 'Tech-Deutsch-2.1/05_Fonts/DM-Mono/DMMono_400Regular.ttf', dest: 'fonts/DMMono_400Regular.ttf' },
  { entry: 'Tech-Deutsch-2.1/05_Fonts/DM-Sans/DMSans_400Regular.ttf', dest: 'fonts/DMSans_400Regular.ttf' },
  { entry: 'Tech-Deutsch-2.1/05_Fonts/DM-Sans/DMSans_700Bold.ttf', dest: 'fonts/DMSans_700Bold.ttf' },
  { entry: 'Tech-Deutsch-2.1/05_Fonts/Noto/NotoKufiArabic-Regular.ttf', dest: 'fonts/NotoKufiArabic-Regular.ttf' },
  { entry: 'Tech-Deutsch-2.1/05_Fonts/Noto/NotoKufiArabic-Bold.ttf', dest: 'fonts/NotoKufiArabic-Bold.ttf' },
  { entry: 'Tech-Deutsch-2.1/05_Fonts/Noto/NotoSansArabic-Regular.ttf', dest: 'fonts/NotoSansArabic-Regular.ttf' },
  { entry: 'Tech-Deutsch-2.1/05_Fonts/Noto/NotoSansArabic-Bold.ttf', dest: 'fonts/NotoSansArabic-Bold.ttf' },
  // Logos
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-ar-OnDark.svg', dest: 'logos/TD-ar-OnDark.svg' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-en-OnDark.svg', dest: 'logos/TD-en-OnDark.svg' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-ar-Primary.svg', dest: 'logos/TD-ar-Primary.svg' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-en-Primary.svg', dest: 'logos/TD-en-Primary.svg' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-dual-OnDark.svg', dest: 'logos/TD-dual-OnDark.svg' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-dual-Primary.svg', dest: 'logos/TD-dual-Primary.svg' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-ar-Reverse.svg', dest: 'logos/TD-ar-Reverse.svg' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-en-Reverse.svg', dest: 'logos/TD-en-Reverse.svg' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-mark-Primary.svg', dest: 'logos/TD-mark-Primary.svg' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-mark-OnDark.svg', dest: 'logos/TD-mark-OnDark.svg' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-App-32.png', dest: 'logos/TD-App-32.png' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-App-180.png', dest: 'logos/TD-App-180.png' },
  { entry: 'Tech-Deutsch-2.1/01_Logos/TD-App-512.png', dest: 'logos/TD-App-512.png' },
  // Graphics & UI Icons
  { entry: 'Tech-Deutsch-2.1/02_Graphics/Voice.svg', dest: 'graphics/Voice.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/Pattern.svg', dest: 'graphics/Pattern.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/Conversation-01.png', dest: 'graphics/Conversation-01.png' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/Conversation-02.png', dest: 'graphics/Conversation-02.png' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/calendar.svg', dest: 'graphics/calendar.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/check.svg', dest: 'graphics/check.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/group.svg', dest: 'graphics/group.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/letter.svg', dest: 'graphics/letter.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/listen.svg', dest: 'graphics/listen.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/next-rtl.svg', dest: 'graphics/next-rtl.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/online.svg', dest: 'graphics/online.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/read.svg', dest: 'graphics/read.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/review.svg', dest: 'graphics/review.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/talk.svg', dest: 'graphics/talk.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/voice.svg', dest: 'graphics/icon-voice.svg' },
  { entry: 'Tech-Deutsch-2.1/02_Graphics/write.svg', dest: 'graphics/write.svg' },
];

// Notice case-insensitive filesystem on Windows: Voice.svg vs voice.svg would collide!
// Mapping 02_Graphics/voice.svg -> graphics/icon-voice.svg keeps both cleanly!

const manifestPath = path.join(rootDir, 'scripts', '.extract-manifest.json');
fs.writeFileSync(manifestPath, JSON.stringify({ zipPath, assetsDir, wanted }, null, 2), 'utf8');

const psScript = `
Add-Type -AssemblyName System.IO.Compression.FileSystem
$m = Get-Content -Raw -Encoding UTF8 '${manifestPath.replace(/'/g, "''")}' | ConvertFrom-Json
$zip = [System.IO.Compression.ZipFile]::OpenRead($m.zipPath)
$missing = @()
$extracted = 0
try {
  foreach ($item in $m.wanted) {
    $entry = $zip.Entries | Where-Object { $_.FullName -ceq $item.entry } | Select-Object -First 1
    if (-not $entry) {
      $missing += $item.entry
      continue
    }
    $target = Join-Path $m.assetsDir $item.dest
    $parent = Split-Path -Parent $target
    if (-not (Test-Path $parent)) { New-Item -ItemType Directory -Force -Path $parent | Out-Null }
    $inStream = $entry.Open()
    $outStream = [System.IO.File]::Create($target)
    try {
      $inStream.CopyTo($outStream)
    } finally {
      $inStream.Close()
      $outStream.Close()
    }
    $extracted++
  }
} finally {
  $zip.Dispose()
}
Write-Output "Extracted $extracted / $($m.wanted.Count) assets."
if ($missing.Count -gt 0) {
  Write-Error ("Missing entries: " + ($missing -join ", "))
  exit 1
}
`;

try {
  const output = execFileSync('pwsh', ['-NoProfile', '-Command', psScript], { encoding: 'utf8' });
  console.log(output.trim());
} finally {
  if (fs.existsSync(manifestPath)) fs.unlinkSync(manifestPath);
}

for (const item of wanted) {
  const full = path.join(assetsDir, item.dest);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    console.error(`Validation failed for ${item.dest}`);
    process.exit(1);
  }
}
console.log('All extracted assets verified non-empty.');

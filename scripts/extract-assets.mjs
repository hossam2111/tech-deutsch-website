import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const zipCandidates = [
  '../archives/Tech-Deutsch-Brand-Kit.zip',
  '../Tech-Deutsch-Brand-Kit.zip',
  '../Tech-Deutsch-Brand-Kit (1).zip',
].map((rel) => path.resolve(rootDir, rel));

const zipPath = zipCandidates.find((candidate) => fs.existsSync(candidate));
const assetsDir = path.join(rootDir, 'src', 'assets');

if (!zipPath) {
  console.error('Missing brand kit archive. Checked:\n' + zipCandidates.map((p) => `  - ${p}`).join('\n'));
  process.exit(1);
}
console.log(`Using brand kit archive: ${zipPath}`);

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

const photoConversions = [
  { src: 'graphics/Conversation-01.png', dst: 'graphics/Conversation-01.jpg', size: 960, maxBytes: 160000 },
  { src: 'graphics/Conversation-01.png', dst: 'graphics/Conversation-01-640.jpg', size: 640, maxBytes: 80000 },
  { src: 'graphics/Conversation-02.png', dst: 'graphics/Conversation-02.jpg', size: 960, maxBytes: 160000 },
  { src: 'graphics/Conversation-02.png', dst: 'graphics/Conversation-02-640.jpg', size: 640, maxBytes: 80000 },
];
const tempPngs = ['graphics/Conversation-01.png', 'graphics/Conversation-02.png'];

const manifestPath = path.join(rootDir, 'scripts', '.extract-manifest.json');
fs.writeFileSync(
  manifestPath,
  JSON.stringify({ zipPath, assetsDir, wanted, photoConversions, tempPngs }, null, 2),
  'utf8'
);

const psScript = `
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.Drawing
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

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' } | Select-Object -First 1
$qualities = @(84, 82, 80, 78, 76, 74, 70, 66, 62)

foreach ($job in $m.photoConversions) {
  $srcPath = Join-Path $m.assetsDir $job.src
  $dstPath = Join-Path $m.assetsDir $job.dst
  $orig = [System.Drawing.Image]::FromFile($srcPath)
  try {
    $bmp = New-Object System.Drawing.Bitmap([int]$job.size, [int]$job.size, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    try {
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      try {
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $g.InterpolationMode  = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode      = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode    = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $attrs = New-Object System.Drawing.Imaging.ImageAttributes
        try {
          $attrs.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)
          $destRect = New-Object System.Drawing.Rectangle(0, 0, [int]$job.size, [int]$job.size)
          $g.DrawImage($orig, $destRect, 0, 0, $orig.Width, $orig.Height, [System.Drawing.GraphicsUnit]::Pixel, $attrs)
        } finally {
          $attrs.Dispose()
        }
      } finally {
        $g.Dispose()
      }
      $chosenQ = 84
      foreach ($q in $qualities) {
        $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
        $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [int64]$q)
        try {
          $bmp.Save($dstPath, $jpegCodec, $ep)
        } finally {
          $ep.Dispose()
        }
        $chosenQ = $q
        if ((Get-Item $dstPath).Length -le [int]$job.maxBytes) { break }
      }
      $bytes = (Get-Item $dstPath).Length
      if ($bytes -gt [int]$job.maxBytes) {
        throw "Optimized JPG exceeded limit: $($job.dst) ($bytes > $($job.maxBytes) bytes)"
      }
      $chk = [System.Drawing.Image]::FromFile($dstPath)
      try {
        if ($chk.Width -ne [int]$job.size -or $chk.Height -ne [int]$job.size) {
          throw "Dimension mismatch for $($job.dst): $($chk.Width)x$($chk.Height)"
        }
        Write-Output ("Optimized {0}: {1}x{2} q={3} bytes={4}" -f $job.dst, $chk.Width, $chk.Height, $chosenQ, $bytes)
      } finally {
        $chk.Dispose()
      }
    } finally {
      $bmp.Dispose()
    }
  } finally {
    $orig.Dispose()
  }
}

foreach ($relPng in $m.tempPngs) {
  $pngPath = Join-Path $m.assetsDir $relPng
  if (Test-Path $pngPath) {
    Remove-Item -Path $pngPath -Force
    Write-Output "Removed temporary PNG: $relPng"
  }
}
`;

try {
  const output = execFileSync('pwsh', ['-NoProfile', '-Command', psScript], { encoding: 'utf8' });
  console.log(output.trim());
} finally {
  if (fs.existsSync(manifestPath)) fs.unlinkSync(manifestPath);
}

const tempPngSet = new Set(tempPngs);
for (const item of wanted) {
  if (tempPngSet.has(item.dest)) continue;
  const full = path.join(assetsDir, item.dest);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    console.error(`Validation failed for ${item.dest}`);
    process.exit(1);
  }
}
for (const job of photoConversions) {
  const full = path.join(assetsDir, job.dst);
  if (!fs.existsSync(full)) {
    console.error(`Missing optimized JPG: ${job.dst}`);
    process.exit(1);
  }
  const size = fs.statSync(full).size;
  if (size === 0 || size > job.maxBytes) {
    console.error(`Invalid JPG size for ${job.dst}: ${size} bytes (max ${job.maxBytes})`);
    process.exit(1);
  }
}
for (const relPng of tempPngs) {
  if (fs.existsSync(path.join(assetsDir, relPng))) {
    console.error(`Temporary PNG was not removed: ${relPng}`);
    process.exit(1);
  }
}
console.log('All extracted assets and optimized JPGs verified.');

# Tech Deutsch 2.1 Website — موقع تيك دويتش

موقع متعدد اللغات (**العربية RTL** على `/`، **الإنجليزية LTR** على `/en/`، **الألمانية LTR** على `/de/`) مبني بتقنية Static Site Generation بدون أي اعتمادات خارجية (Zero-Dependency)، ومطابق لهوية **Tech Deutsch 2.1** وقواعد التشغيل **«أونلاين فقط»**.

## التشغيل السريع / Quick Start

أسرع طريقتين لفتح الموقع على ويندوز:
1. اضغط مرتين على [OPEN-WEBSITE.bat](OPEN-WEBSITE.bat) — سيشغّل السيرفر المحلي ويفتح المتصفح تلقائيًا على `http://127.0.0.1:4173/`.
2. أو افتح [dist/index.html](dist/index.html) مباشرةً من File Explorer (Open with Chrome/Edge) — يعمل بدون سيرفر تمامًا لأن كل الروابط والأصول نسبية.

أو عبر سطر الأوامر:

```bash
cd "J:\Tech Deutsch\website"
npm run build    # توليد جميع الصفحات الـ 78 داخل مجلد dist/
npm run verify   # فحص الروابط، اللغات، قواعد الهوية، ومنع الدومين القديم
npm run serve    # تشغيل معاينة محلية على http://127.0.0.1:4173
```

## أين أعدّل الروابط والقنوات الرسمية؟

ملف واحد فقط يتحكم في كل الروابط الخارجية (واتساب، تيليجرام، بوابة الطالب، البريد، حسابات التواصل الاجتماعي):
- [site-config.js](src/data/site-config.js)

> **تنبيه تشغيلي:** لا تضف الدومين القديم المتوقّف، ولا تنشر أي رابط أو سعر قبل التأكد من ملكية القناة واختبارها من الهاتف.

## تحديث البرامج والخدمات والمقالات

- البرامج الثمانية: [courses.js](src/data/courses.js)
- الخدمات الخمس: [services.js](src/data/services.js)
- المقالات الستة: [articles.js](src/data/articles.js)
- نصوص الواجهة والترجمات (AR / EN / DE): [i18n.js](src/data/i18n.js)
- الألوان والخطوط والوضع الليلي: [tokens.css](src/assets/css/tokens.css)
- إعادة استخراج الأصول الرسمية من الأرشيف: `npm run extract-assets`
- إعادة توليد أغلفة البرامج والخدمات SVG: `npm run generate-banners`

## النشر / Deployment

ارفع محتويات مجلد `dist/` مباشرةً على **Cloudflare Pages** أو **Netlify** أو **Vercel** (كـ Static Site بدون أمر build أو مع أمر البناء `node scripts/build.mjs` و Output Directory `dist`).

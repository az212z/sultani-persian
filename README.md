# مطعم سلطاني — Sultani Persian Restaurant (جدة)

موقع تعريفي فاخر، عربي RTL، صفحة واحدة (HTML/CSS/JS بدون أي إطار عمل) لمطعم إيراني فارسي في جدة.

## الرابط المباشر (بعد النشر)
`https://az212z.github.io/sultani-persian/`

## النشاط
- **الاسم:** مطعم سلطاني · Sultani Persian Restaurant
- **المدينة:** جدة
- **المطبخ:** إيراني / فارسي (كباب كوبيده، جوجه كباب، أرز بالزعفران، يخنات فارسية، حلويات)
- **التقييم:** 4.5 على خرائط قوقل (أكثر من 2,247 تقييم) — مذكور في الموقع
- **الهاتف:** 0505188282
- **واتساب:** 966505188282
- **الخريطة:** https://www.google.com/maps/search/?api=1&query=Sultani%20Persian%20Restaurant%20Jeddah

## حالة الـ Backend
لا يوجد backend. نموذج الحجز **تجريبي للعرض**:
- يتحقق من المدخلات.
- يحفظ نسخة محليًا في `localStorage` (تجربة فقط).
- يفتح واتساب على الرقم `966505188282` برسالة حجز جاهزة، ويعرض إشعارًا (toast).

## مصدر الصور
صور حقيقية للمطعم من خرائط قوقل، عولِجت بمكتبة Pillow (قصّ ذكي + تدرّج لوني متّسق) — بدون أي توليد بالذكاء الاصطناعي. التفاصيل في `IMAGE-NOTES.md`. كل صورة في `assets/img/`.

## الملفات
- `index.html` — الصفحة الرئيسية (كل الأقسام + JSON-LD + OG/Twitter).
- `404.html` — صفحة خطأ عربية بهوية المطعم.
- `assets/css/style.css` — التصميم الكامل (Persian Royal palette).
- `assets/js/main.js` — الموشن والتفاعلات والنموذج (vanilla).
- `assets/img/` — الصور المعالجة (`hero.jpg`, `g1…g7.jpg`).
- `favicon.svg` — نجمة فارسية ثمانية.
- `tests/site.spec.ts` + `playwright.config.ts` — اختبارات.
- `DESIGN-QUALITY-REPORT.md` — تقرير الجودة والتصميم.
- `sales-message.md` — رسالة عرض للعميل عبر واتساب.

## التشغيل محليًا
```bash
npx http-server -p 4173 -c-1 .
# ثم افتح http://localhost:4173
```

## الاختبارات
```bash
npx playwright test
```

## الخطوط
El Messiri + Reem Kufi (عناوين) و Tajawal (نصوص) — من Google Fonts عبر preconnect + `display=swap`.

## ملاحظات تقنية
- RTL كامل، خط عربي نظيف (بلا حدود/خطوط تزيينية على النص).
- قائمة جوال ملء الشاشة (100vw/100dvh) بزر إغلاق واضح.
- موشن كامل مع دعم `prefers-reduced-motion`.
- إمكانية وصول: تباين ≥ 4.5:1، `:focus-visible`، `aria-label`، أيقونات SVG.

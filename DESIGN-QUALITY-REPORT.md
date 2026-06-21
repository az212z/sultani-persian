# DESIGN-QUALITY-REPORT — مطعم سلطاني (Sultani Persian, جدة)

## Design Read
Persian/Iranian fine-dining landing for Jeddah diners. Language: **Persian Royal (Isfahan tilework)** — jewel-toned, opulent, refined. Vanilla HTML/CSS/JS static site (GitHub Pages). Dials applied: **DESIGN_VARIANCE 7 / MOTION_INTENSITY 6 / VISUAL_DENSITY 4**.

## المهارات المُستدعاة وكيف طُبّقت
| المهارة | كيف استُخدمت |
|---|---|
| `ui-ux-pro-max` (+ `search.py --design-system`) | شغّلت `search.py "persian iranian fine dining elegant" --design-system`. أخرج نمط "Feature-Rich Showcase" + checklist (no-emoji, contrast 4.5:1, focus, reduced-motion, responsive breakpoints) — طُبّق بالكامل. اقتراح الخط كان يابانيًا (غير مناسب للعربية)، فاستُبدل بخطوط البريف العربية (El Messiri/Reem Kufi + Tajawal) مع الحفاظ على باقي قواعد الـ design-system. |
| `design-taste-frontend` | Design Read مُعلن، Anti-Default: لا AI-purple، لا 3 كروت متطابقة كنمط وحيد، hero ≤ سطرين + sub قصير + CTAs ظاهرة بلا scroll، eyebrow واحد فقط في الهيرو، تنويع تخطيط الأقسام (menu grid / gallery bento / story split / form split / map split / centered CTA = 6 عائلات)، صفر em-dash، قفل لون/شكل موحّد، صور حقيقية فقط. |
| `emil-design-eng` | منحنيات easing مخصّصة `cubic-bezier(.16,1,.3,1)`، أزرار `scale(.97)` عند الضغط، لا animation من `scale(0)` (نبدأ من translateY/opacity)، مدد ميكرو ≤300ms، transform/opacity فقط، sheen على CTA، stagger معتدل، count-up، draw للنقشة. |
| `high-end-visual-design` | مساحات تنفّس واسعة (`py` كبيرة)، ظلال ملوّنة بدرجة الخلفية (teal-tinted) لا أسود فاقع، أزرار pill + button-in-button (سهم داخل دائرة)، نقشة فارسية مرسومة، توهّج يتنفّس في الـ final CTA. |

## مخرجات design-system (Palette / Type)
**Palette — Persian Royal:**
- خلفية: paper `#fbf6ec` / cream `#f7efe2`
- نص: ink `#21201b` (تباين عالٍ على الكريمي)
- العلامة: teal-900 `#082e2f` / teal-800 `#0b3b3c` / teal-600 `#15605f`
- إبراز: gold `#d9a441` / gold-deep `#bd8526` / terracotta `#c4622d`

**Typography:** El Messiri (عناوين)، Reem Kufi (وردمارك/أرقام)، Tajawal (نصوص). عناوين 600–700، نص 400، line-height 1.75. **بلا** `-webkit-text-stroke`، بلا outlines، بلا إطارات حول النص، بلا ظلال نص ثقيلة، بلا letter-spacing مبالغ — ألوان صلبة نظيفة (CLIENT-MANDATED).

## قرارات UI/UX الأساسية
- Hero بصورة حقيقية (الطبق الأقوى) + scrim متدرّج لضمان تباين النص الأبيض.
- Trust bar بالتقييم الحقيقي 4.5/2247 (مُقتبس نصًّا) + chips.
- Menu: 6 أطباق ببطاقات صور، **بلا أسعار مخترعة** ("حسب القائمة").
- Gallery bento + lightbox (مع trap focus بسيط + Esc + click-outside).
- Story split مع count-up.
- نموذج حجز → `wa.me/966505188282` برسالة جاهزة + `localStorage` (تجريبي) + toast، تحقّق inline والخطأ تحت الحقل.
- Visit: موقع + ساعات + خريطة مدمجة + أزرار واتساب/خريطة.
- FABs عائمة: واتساب + اتصال + خريطة.

## لماذا هذه الألوان/الخطوط
الفيروزي العميق والذهب الزعفراني والطين الأحمر هي ألوان بلاط أصفهان والمطبخ الفارسي (الزعفران، النحاس). El Messiri/Reem Kufi تعطيان طابعًا ملكيًا عربيًا أنيقًا مع رندرة عربية نظيفة، وTajawal نص واضح عالي القراءة.

## الموشن (Signature + Ambient + Choreography + Micro)
- **توقيعي:** نقشة فارسية (نجمة ثمانية + دوائر) تُرسم عبر `stroke-dashoffset` خلف العنوان وتدور ببطء (90s)؛ حبوب زعفران/برباريس ذهبية وطينية تتساقط؛ بخار ناعم يتصاعد.
- **محيطي:** بارالاكس مؤشر/سكول على الهيرو (≤12px، معطّل على اللمس)، توهّج يتنفّس في الـ final CTA.
- **كوريغرافيا:** scroll-reveal زنبركي متدرّج عبر IntersectionObserver + fallback 2.5s.
- **ميكرو:** أزرار مغناطيسية + sheen + `scale(.97)`، رفع البطاقات + parallax صورة عند الهوفر، خط سفلي متحرك للروابط، count-up للتقييم/العدد، رسم المونوغرام في الـ preloader.
- 60fps (transform/opacity فقط)، ≤2–3 مجموعات متحركة/شاشة، **fallback كامل** تحت `prefers-reduced-motion` (يلغي الحبوب/البخار/الدوران ويثبّت الكل).

## تطبيق Accessibility
- تباين ≥ 4.5:1 لكل أزواج النص (أبيض/كريمي على teal، ink على paper، gold على teal-900).
- `:focus-visible` ظاهر (outline ذهبي 3px) على كل تفاعلي.
- HTML سيمانتيك (header/nav/main/section/footer)، تدرّج h1→h3 بلا قفز.
- كل صورة لها `alt` عربي وصفي + `width`/`height` + `loading=lazy` لغير الهيرو + `decoding=async`.
- كل زر أيقونة له `aria-label`؛ أيقونات SVG inline (لا emoji كأيقونات بنية).
- skip-link، toast بـ `aria-live="polite"`، lightbox `role=dialog aria-modal` + استرجاع التركيز.
- أهداف لمس ≥ 48px، لا تمرير أفقي عند 390px، `min-h:100dvh`.

## تطبيق Hooked / Taste (Impeccable)
- يبدو فاخرًا وفارسيًا ومناسبًا للنشاط، يقنع خلال 3 ثوانٍ (هيرو واضح + CTA + تقييم).
- لا يشبه قالبًا مجانيًا (نقشة مرسومة، bento، palette جوهرية، موشم توقيعي).
- المسافات/الصور/الأزرار/الحركة متناسقة؛ قفل لون وشكل (radius) موحّد.

## مراجعة النصوص العربية (Proofread)
رُوجِعت كل النصوص: العناوين، الأزرار (احجز/اطلب/تواصل — محايدة جندريًا)، تسميات النموذج، الأقسام، الفوتر، 404. لا أخطاء إملائية/نحوية، صياغة سعودية طبيعية، لا إنجليزية متبقية، لا lorem، لا وعود مبالغ، لا أسعار مخترعة.

## Pre-Flight (ملخّص)
صفر em-dash ✓ · ثيم واحد ✓ · accent موحّد ✓ · radius موحّد ✓ · تباين أزرار ✓ · هيرو ضمن الـ viewport ✓ · eyebrow واحد بالهيرو ✓ · تنويع تخطيط ≥4 عائلات ✓ · صور حقيقية بأبعاد+alt ✓ · موشن مُبرّر + reduced-motion ✓ · قائمة جوال ملء الشاشة ✓ · JSON-LD Restaurant/Persian/4.5/2247 ✓.

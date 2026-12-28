# دليل النشر التقني والهيكلة الجديدة — فلو | Flow

## 1. هيكلة المسارات المستقلة (Multi-Site SPA)
يضم التطبيق الآن بوابة رئيسية وموقعين مستقلين تحت نفس النطاق:
- `/` — بوابة الاختيار «فلو | Flow» (توجّه لكل من فلو تك وفلو ديزاين).
- `/flow-tech` — موقع **فلو تك** (الصيانة والتشغيل، خطوات العمل، القطاعات، شريط «أعمال سابقة»، ومساعد «اسأل مهندس أحمد»).
- `/flow-design` — موقع **فلو ديزاين** (معرض «منتجاتنا» بثماني فئات بتصوّرات ثلاثية الأبعاد توضيحية، الخدمات، شجرة النمو، النماذج والرؤى، ومساعد «اسأل مستشار فلو ديزاين»).
- `/privacy` — سياسة الخصوصية.
- `/disclaimer` — إخلاء المسؤولية.

## 2. قاعدة SPA Fallback عند النشر المستقبلي
التطبيق يعمل الآن عبر خادم Express (`server.ts`) الذي يقدّم `dist/index.html` تلقائياً لجميع المسارات غير الـ`/api` (مثل التحديث المباشر على `/flow-tech` أو `/flow-design`).
إذا نُشرت ملفات `dist/` على استضافة ملفات ثابتة مستقبلاً، أضف قاعدة إعادة توجيه داخلية (fallback) إلى `index.html`:
- **Nginx:** `try_files $uri $uri/ /index.html;`
- **Netlify (`_redirects`):** `/* /index.html 200`
- **Vercel (`vercel.json`):** `rewrites: [{ "source": "/(.*)", "destination": "/index.html" }]`
- **Apache (`.htaccess`):** إعادة توجيه أي طلب لا يطابق ملفاً حقيقياً إلى `index.html`.

## 3. تشغيل المساعدين الذكيين (`GEMINI_API_KEY`)
يتصل صندوقا «اسأل مهندس أحمد» و«اسأل مستشار فلو ديزاين» بالمسار `/api/assistant` من جهة الخادم فقط (`server.ts`) باستخدام نموذج `gemini-helium` عبر `@google/genai` مع `store: false` (دون تخزين محادثات أو كشف المفتاح في المتصفح).
- أضف متغير البيئة `GEMINI_API_KEY` في إعدادات الاستضافة (Secrets / Environment Variables) عند النشر.
- في حال عدم ضبط المفتاح أو تعذّر الاتصال، يظهر للمستخدم تنبيه صريح وتُعرض إجابة إرشادية من الأسئلة الشائعة المعتمدة فقط دون اختراع أسعار أو وعود.

## 4. ربط النطاق الرسمي (Domain) وخريطة الموقع (`sitemap.xml`)
افتح `src/data/flowData.ts` واملأ الثابت `SITE_URL` بالنطاق الرسمي دون شرطة مائلة في النهاية:
```ts
export const SITE_URL = 'https://your-domain.com';
```
عند ملء `SITE_URL`:
- يتم تحديث `<link rel="canonical">` و`<meta property="og:url">` تلقائياً لكل مسار (`/`, `/flow-tech`, `/flow-design`, `/privacy`, `/disclaimer`).
- فعّل سطر `Sitemap:` داخل `public/robots.txt` وأنشئ `public/sitemap.xml` يشمل المسارات الخمسة المذكورة أعلاه فقط (لا تُدرج أي روابط وهمية قبل ربط النطاق).

## 5. الصور المضغوطة (WebP) والحسابات الاجتماعية
- جميع الصور المحلية محفوظة بصيغة **WebP** مع نسخ متجاوبة `600w` / `960w` (والبطل `768w` / `1376w`) و`loading="lazy"` أسفل الطيّة، مع نسخة JPG مضغوطة واحدة فقط لتوافق `og:image`.
- صور «منتجاتنا» داخل `/flow-design` لا تُحمّل إلا عند فتح الفئة المختارة، وجميعها موسومة صراحةً بأنها «تصوّرات ثلاثية الأبعاد توضيحية».
- **Threads وسناب شات**: معروضان حالياً كـ «قريباً» غير قابلين للنقر للشركتين حتى اكتمال إنشائهما.

## 6. تعدد اللغات (7 لغات) وروابط `hreflang` وإضافة لغة جديدة
يدعم التطبيق **العربية (ar، الافتراضية)، English (en)، हिन्दी (hi)، اردو (ur)، Français (fr)، Español (es)، Italiano (it)** عبر تقسيم كود مستقل لكل قاموس (`src/i18n/locales/*.ts`):
- اختيار اللغة يتبع الأولوية: `?lang=<code>` ← `localStorage.flow_lang` ← لغة المتصفح ← `ar`.
- تُحدَّث ديناميكياً الوسوم: `<html lang dir>` (مع سكربت فوري في `index.html` يمنع وميض الاتجاه)، `title`، `meta description`، `og:locale`، `og:title/description/image:alt`، `twitter:*`، و`JSON-LD` (`Organization` + `FAQPage`).
- يتم توليد 7 روابط `<link rel="alternate" hreflang="..." />` + `x-default` (يشير إلى `ar`) باستخدام `?lang=` للمسار النشط: نسبية طالما `SITE_URL` فارغ، وكاملة تلقائياً عند ملء `SITE_URL`.
- **الخطوط**: العربية تستخدم `Cairo` و`IBM Plex Sans Arabic` المحليين بلا طلبات إضافية. وتُحمَّل `Noto Nastaliq Urdu` (للأردية)، `Noto Sans Devanagari` (للهندية)، و`Plus Jakarta Sans` (للغات اللاتينية) عند الطلب فقط.
- **لإضافة لغة جديدة مستقبلاً**:
  1. أضف رمزها وبياناتها (`dir`, `ogLocale`, `hreflang`, `script`, `nativeName`) إلى `SUPPORTED_LANGS` و`LANG_META` في `src/i18n/config.ts`.
  2. أنشئ قاموسها الكامل في `src/i18n/locales/<code>.ts` مطابقاً للنوع `SiteDictionary` (`src/i18n/types.ts`).
  3. أضف مسار الاستيراد الديناميكي (`import('./locales/<code>')`) داخل `src/i18n/index.ts`.
  4. أضف اسم اللغة والردود الاحتياطية (fallback) في `src/data/assistantFacts.ts` وأضف خريطة اتجاهها في السكربت المضمّن داخل `index.html`.


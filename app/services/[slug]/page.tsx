import type { Metadata } from "next";
import { notFound } from "next/navigation";

const SITE = "https://www.flow-sd.com";
const PHONE_DISPLAY = "0592351040";
const PHONE_INTL = "+966592351040";

type Service = {
  slug: string;
  company: string;
  companyPath: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  scopeTitle: string;
  scope: string[];
  audience: string;
  steps: string[];
  faqs: { q: string; a: string }[];
  cta: string;
};

const SERVICES: Service[] = [
  {
    slug: "facility-maintenance-riyadh",
    company: "فلو تك",
    companyPath: "/flow-tech",
    title: "صيانة وتشغيل مرافق في المملكة العربية السعودية | فلو تك — إحدى شركات فلو القابضة",
    description: "صيانة وتشغيل المرافق في المملكة العربية السعودية من فلو تك، إحدى شركات فلو القابضة: صيانة وقائية وتصحيحية للتكييف والكهرباء والسباكة وأنظمة السلامة، مع معاينة وعرض سعر واضح وضمان مكتوب. اتصل 0592351040.",
    h1: "صيانة وتشغيل مرافق في المملكة العربية السعودية",
    intro: "تتولى فلو تك، إحدى شركات فلو القابضة، صيانة وتشغيل المرافق السكنية والتجارية والصناعية في المملكة العربية السعودية بعقود واضحة النطاق: فحص دوري، صيانة وقائية تقلل الأعطال المفاجئة، ومعالجة تصحيحية عند الحاجة، مع تقارير موثقة لما تم تنفيذه.",
    scopeTitle: "ماذا تشمل صيانة المرافق؟",
    scope: [
      "صيانة وقائية وتصحيحية لأنظمة التكييف والتهوية HVAC",
      "الأعمال الكهربائية: لوحات التوزيع والإضاءة واكتشاف الأعطال",
      "السباكة والصرف: التسربات والمضخات والخزانات",
      "أنظمة مكافحة الحريق والسلامة والفحص الدوري لها",
      "الأعمال المدنية والتشطيبات البسيطة داخل المنشأة",
      "خطط صيانة مجدولة وتقارير حالة للمنشأة",
    ],
    audience: "تناسب الخدمة ملاك ومديري المباني السكنية والمجمعات والمكاتب والمستودعات والمنشآت التجارية والصناعية في المملكة العربية السعودية التي تريد جهة واحدة مسؤولة عن تشغيل مرافقها بدل التعامل مع فنيين متفرقين.",
    steps: [
      "تواصل معنا هاتفيًا أو عبر واتساب على 0592351040 واشرح طبيعة المنشأة.",
      "نرتب معاينة للموقع وحصر الأنظمة والأعطال القائمة.",
      "تستلم عرضًا يوضح النطاق والتكلفة قبل بدء العمل.",
      "ننفذ خطة الصيانة ونتابعها بتقارير دورية وضمان مكتوب على الأعمال.",
    ],
    faqs: [
      { q: "ما الفرق بين الصيانة الوقائية والتصحيحية؟", a: "الصيانة الوقائية فحص وخدمة مجدولة قبل حدوث العطل لتقليل التوقفات، أما التصحيحية فهي إصلاح عطل قائم. تجمع عقود فلو تك بين النوعين بحسب حالة المنشأة." },
      { q: "هل تشمل الخدمة التكييف والكهرباء والسباكة معًا؟", a: "نعم، تشمل صيانة المرافق لدى فلو تك أنظمة التكييف والكهرباء والسباكة وأنظمة السلامة ومكافحة الحريق ضمن نطاق واحد يحدد في العرض." },
      { q: "كيف أحصل على عرض سعر لصيانة منشأتي في المملكة العربية السعودية؟", a: "اتصل أو راسلنا واتساب على 0592351040، ونرتب معاينة للموقع ثم نقدم عرضًا واضح النطاق والتكلفة قبل التنفيذ." },
      { q: "هل يوجد ضمان على أعمال الصيانة؟", a: "نعم، تقدم فلو تك ضمانًا مكتوبًا على الأعمال المنفذة، وتوضح شروطه في العرض والعقد." },
    ],
    cta: "مرحبًا فلو تك، أرغب في عرض سعر لصيانة وتشغيل مرافق في المملكة العربية السعودية.",
  },
  {
    slug: "emergency-maintenance-riyadh",
    company: "فلو تك",
    companyPath: "/flow-tech",
    title: "صيانة طارئة في المملكة العربية السعودية على مدار الساعة | فلو تك — فلو القابضة",
    description: "خدمة صيانة طارئة في المملكة العربية السعودية من فلو تك، إحدى شركات فلو القابضة، لمعالجة أعطال التكييف والكهرباء وتسربات المياه على مدار الساعة. اتصل أو واتساب 0592351040.",
    h1: "صيانة طارئة في المملكة العربية السعودية على مدار الساعة",
    intro: "عندما يتعطل التكييف في ذروة الحر، أو ينقطع التيار، أو يبدأ تسرب مياه يهدد الممتلكات، تحتاج إلى استجابة سريعة لا تنتظر الدوام. توفر فلو تك، إحدى شركات فلو القابضة، خدمة صيانة طارئة في المملكة العربية السعودية على مدار الساعة لتشخيص العطل ومعالجته أو احتوائه بأمان.",
    scopeTitle: "أعطال طارئة نتعامل معها",
    scope: [
      "توقف أنظمة التكييف أو ضعف تبريدها المفاجئ",
      "انقطاع الكهرباء أو فصل القواطع المتكرر وأعطال اللوحات",
      "تسربات المياه وانفجار المواسير ومشكلات الصرف الطارئة",
      "أعطال المضخات والخزانات التي تقطع إمداد المياه",
      "أعطال أنظمة السلامة ومكافحة الحريق التي تتطلب تدخلًا فوريًا",
    ],
    audience: "الخدمة موجهة للمنازل والمباني السكنية والمكاتب والمتاجر والمستودعات والمنشآت في المملكة العربية السعودية التي لا تحتمل توقف أنظمتها الأساسية، سواء كان لديها عقد صيانة معنا أم لا.",
    steps: [
      "اتصل فورًا على 0592351040 أو أرسل وصف العطل وصورة عبر واتساب.",
      "نرشدك إلى خطوات أمان فورية مثل فصل الماء أو الكهرباء عند الحاجة.",
      "يصل الفني لتشخيص السبب وتحديد الإصلاح المطلوب وتكلفته.",
      "ننفذ الإصلاح أو الاحتواء المؤقت الآمن، مع ضمان مكتوب على العمل.",
    ],
    faqs: [
      { q: "هل خدمة الصيانة الطارئة متاحة ليلًا وفي الإجازات؟", a: "نعم، خدمة الطوارئ لدى فلو تك متاحة على مدار الساعة في المملكة العربية السعودية. اتصل على 0592351040 في أي وقت." },
      { q: "ماذا أفعل قبل وصول الفني عند تسرب المياه؟", a: "أغلق محبس المياه الرئيسي إن أمكن بأمان، وافصل الكهرباء عن المنطقة المتأثرة، ثم اتصل بنا على 0592351040 وسنرشدك بحسب الحالة." },
      { q: "هل أحتاج عقد صيانة للاستفادة من خدمة الطوارئ؟", a: "لا، يمكنك طلب الصيانة الطارئة دون عقد سابق، ويوضح لك الفني الإصلاح المطلوب وتكلفته قبل التنفيذ." },
      { q: "هل تشمل الطوارئ أعطال التكييف والكهرباء معًا؟", a: "نعم، نتعامل مع طوارئ التكييف والكهرباء والسباكة والمضخات وأنظمة السلامة في المملكة العربية السعودية." },
    ],
    cta: "مرحبًا فلو تك، لدي عطل طارئ في المملكة العربية السعودية وأحتاج صيانة عاجلة.",
  },
  {
    slug: "spare-parts-supply",
    company: "فلو تك",
    companyPath: "/flow-tech",
    title: "توريد قطع غيار أصلية ومطابقة | فلو تك — إحدى شركات فلو القابضة",
    description: "توريد قطع غيار لأنظمة التكييف والكهرباء والسباكة والمضخات من فلو تك، إحدى شركات فلو القابضة في المملكة العربية السعودية: قطع أصلية أو مطابقة للمواصفات مع إمكانية التركيب. 0592351040.",
    h1: "توريد قطع غيار أصلية ومطابقة للمواصفات",
    intro: "كثير من الأعطال يتأخر إصلاحها بسبب قطعة غيار غير متوفرة أو غير مطابقة. توفر فلو تك، إحدى شركات فلو القابضة، خدمة توريد قطع الغيار لأنظمة المباني في المملكة العربية السعودية، مع التحقق من مطابقة القطعة للمعدة قبل التوريد وإمكانية تركيبها واختبارها بواسطة فنيينا.",
    scopeTitle: "قطع غيار نوفرها",
    scope: [
      "قطع غيار أنظمة التكييف والتهوية: ضواغط ومحركات ومراوح وحساسات",
      "المكونات الكهربائية: قواطع ولوحات وكابلات ووحدات تحكم",
      "قطع السباكة: مضخات وصمامات ووصلات وخزانات",
      "قطع أنظمة مكافحة الحريق والسلامة",
      "قطع أصلية من الوكيل أو بدائل مطابقة للمواصفات بحسب طلب العميل",
    ],
    audience: "تناسب الخدمة مديري المرافق والمقاولين وملاك المباني والمنشآت الصناعية والتجارية التي تحتاج قطعًا صحيحة من أول مرة، مع خيار التوريد فقط أو التوريد والتركيب معًا.",
    steps: [
      "أرسل صورة لوحة بيانات المعدة أو رقم القطعة عبر واتساب 0592351040.",
      "نتحقق من المطابقة والتوفر ونقدم السعر ومدة التوريد.",
      "بعد اعتمادك نوفر القطعة الأصلية أو المطابقة المتفق عليها.",
      "يمكننا تركيب القطعة واختبار تشغيل النظام مع ضمان مكتوب على العمل.",
    ],
    faqs: [
      { q: "كيف أتأكد أن قطعة الغيار مطابقة لمعدتي؟", a: "أرسل صورة لوحة بيانات المعدة أو رقم القطعة القديمة عبر واتساب 0592351040، وسنتحقق من المطابقة قبل التوريد." },
      { q: "هل توفرون قطعًا أصلية أم بديلة؟", a: "نوفر القطع الأصلية، وعند طلب العميل بدائل مطابقة للمواصفات، مع توضيح النوع والسعر في العرض قبل الاعتماد." },
      { q: "هل يمكنكم تركيب القطعة بعد توريدها؟", a: "نعم، يمكن لفنيي فلو تك تركيب القطعة واختبار تشغيل النظام، مع ضمان مكتوب على أعمال التركيب." },
      { q: "لأي أنظمة توفرون قطع الغيار؟", a: "لأنظمة التكييف والكهرباء والسباكة والمضخات وأنظمة مكافحة الحريق والسلامة في المباني والمنشآت." },
    ],
    cta: "مرحبًا فلو تك، أرغب في الاستفسار عن توريد قطعة غيار.",
  },
  {
    slug: "interior-design-execution-riyadh",
    company: "فلو ديزاين",
    companyPath: "/flow-design",
    title: "تصميم داخلي وتنفيذ في المملكة العربية السعودية | فلو ديزاين — فلو القابضة",
    description: "تصميم داخلي وتنفيذ متكامل في المملكة العربية السعودية من فلو ديزاين، إحدى شركات فلو القابضة: فلل وشقق ومكاتب ومطاعم ومقاهٍ، من الفكرة والمخططات حتى التسليم. اتصل 0592351040.",
    h1: "تصميم داخلي وتنفيذ في المملكة العربية السعودية",
    intro: "تجمع فلو ديزاين، إحدى شركات فلو القابضة، بين التصميم الداخلي والتنفيذ تحت جهة واحدة في المملكة العربية السعودية، فلا يضيع التصميم بين المصمم والمقاول. نبدأ بفهم احتياجك وميزانيتك، ثم نحول الفكرة إلى مخططات ومواد محددة، وننفذها بمتابعة موثقة حتى التسليم.",
    scopeTitle: "ماذا تشمل الخدمة؟",
    scope: [
      "تصميم داخلي للفلل والشقق والمجالس وغرف النوم والمطابخ",
      "تصميم وتنفيذ المكاتب ومساحات العمل",
      "تصميم وتنفيذ المطاعم والمقاهي والمحلات التجارية",
      "مخططات تنفيذية واختيار المواد والتشطيبات والأثاث",
      "إشراف على التنفيذ ومتابعة الجودة والجدول الزمني حتى التسليم",
    ],
    audience: "تناسب الخدمة ملاك الفلل والشقق وأصحاب المكاتب والمطاعم والمقاهي في المملكة العربية السعودية الذين يريدون تصميمًا مدروسًا وتنفيذًا مطابقًا له، بعرض واضح يوضح النطاق والتكلفة قبل البدء.",
    steps: [
      "تواصل معنا على 0592351040 أو واتساب وشاركنا طبيعة المشروع ومساحته.",
      "نرتب معاينة للموقع ومناقشة الأسلوب والميزانية المستهدفة.",
      "نقدم التصميم والمخططات وعرض تنفيذ يوضح المواد والتكلفة.",
      "بعد الاعتماد ننفذ ونتابع التقدم معك حتى التسليم النهائي.",
    ],
    faqs: [
      { q: "هل تقدمون التصميم فقط أم التصميم والتنفيذ معًا؟", a: "تقدم فلو ديزاين التصميم الداخلي والتنفيذ معًا تحت جهة واحدة، ويمكن الاتفاق على نطاق الخدمة بحسب احتياج المشروع." },
      { q: "ما أنواع المشاريع التي تصممونها وتنفذونها في المملكة العربية السعودية؟", a: "الفلل والشقق والمكاتب والمطاعم والمقاهي والمحلات التجارية، من الفكرة والمخططات حتى التسليم." },
      { q: "كيف يتم تحديد تكلفة التصميم والتنفيذ؟", a: "بعد معاينة الموقع وفهم النطاق والمواد المطلوبة، نقدم عرضًا يوضح بنود العمل والتكلفة قبل بدء التنفيذ." },
      { q: "كيف أبدأ مشروعي مع فلو ديزاين؟", a: "اتصل أو راسلنا واتساب على 0592351040 وشاركنا نوع المشروع وموقعه في المملكة العربية السعودية، وسنرتب معاينة ومناقشة أولية." },
    ],
    cta: "مرحبًا فلو ديزاين، أرغب في تصميم داخلي وتنفيذ مشروع في المملكة العربية السعودية.",
  },
];

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const url = SITE + "/services/" + s.slug;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title: s.title, description: s.description, url, siteName: "فلو القابضة", locale: "ar_SA", type: "website" },
    twitter: { card: "summary", title: s.title, description: s.description },
  };
}

const css = {
  page: { background: "#f7efe2", color: "#173b3a", fontFamily: "'Segoe UI', Tahoma, Arial, sans-serif", lineHeight: 1.9 } as const,
  wrap: { maxWidth: 920, margin: "0 auto", padding: "24px 20px 64px" } as const,
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" as const, padding: "8px 0 20px" },
  brand: { fontWeight: 800, fontSize: 22, color: "#173b3a", textDecoration: "none" } as const,
  nav: { display: "flex", gap: 18, flexWrap: "wrap" as const } as const,
  navLink: { color: "#173b3a", textDecoration: "none", fontWeight: 600 } as const,
  hero: { background: "#173b3a", color: "#f7efe2", borderRadius: 20, padding: "40px 32px" } as const,
  kicker: { color: "#e0a458", fontWeight: 700, margin: 0 } as const,
  h1: { fontSize: 36, lineHeight: 1.4, margin: "8px 0 12px" } as const,
  ctas: { display: "flex", gap: 12, flexWrap: "wrap" as const, marginTop: 24 } as const,
  btnPrimary: { background: "#c46a3a", color: "#fff", padding: "12px 26px", borderRadius: 999, textDecoration: "none", fontWeight: 800 } as const,
  btnGhost: { border: "2px solid #f7efe2", color: "#f7efe2", padding: "10px 24px", borderRadius: 999, textDecoration: "none", fontWeight: 700 } as const,
  card: { background: "#fffdf8", borderRadius: 16, padding: "28px 32px", marginTop: 24, boxShadow: "0 2px 14px rgba(23,59,58,.08)" } as const,
  h2: { fontSize: 25, margin: "0 0 12px" } as const,
  faq: { borderTop: "1px solid #e8dcc6", padding: "14px 0" } as const,
  related: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14, marginTop: 16 } as const,
  relLink: { background: "#fffdf8", borderRadius: 14, padding: "18px 20px", color: "#173b3a", textDecoration: "none", fontWeight: 700, boxShadow: "0 2px 14px rgba(23,59,58,.08)" } as const,
  footer: { marginTop: 40, fontSize: 15, color: "#4c5f5e" } as const,
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const url = SITE + "/services/" + s.slug;
  const wa = "https://wa.me/966592351040?text=" + encodeURIComponent(s.cta);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": url + "#service",
        name: s.h1,
        description: s.description,
        url,
        serviceType: s.h1,
        areaServed: { "@type": "Country", name: "المملكة العربية السعودية" },
        provider: {
          "@type": "Organization",
          name: s.company,
          url: SITE + s.companyPath,
          telephone: PHONE_INTL,
          parentOrganization: { "@type": "Organization", name: "فلو القابضة", url: SITE + "/", telephone: PHONE_INTL },
          contactPoint: { "@type": "ContactPoint", telephone: PHONE_INTL, contactType: "customer service", areaServed: "SA", availableLanguage: ["ar", "en"] },
        },
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "فلو القابضة", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: s.company, item: SITE + s.companyPath },
          { "@type": "ListItem", position: 3, name: s.h1, item: url },
        ],
      },
    ],
  };
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  return (
    <div style={css.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div style={css.wrap}>
        <header style={css.header}>
          <a href="/" style={css.brand}>فلو القابضة</a>
          <nav style={css.nav} aria-label="التنقل الرئيسي">
            <a href="/" style={css.navLink}>الرئيسية</a>
            <a href="/flow-tech" style={css.navLink}>فلو تك</a>
            <a href="/flow-design" style={css.navLink}>فلو ديزاين</a>
            <a href={"tel:" + PHONE_INTL} style={css.navLink} dir="ltr">{PHONE_DISPLAY}</a>
          </nav>
        </header>
        <main>
          <section style={css.hero}>
            <p style={css.kicker}>{s.company} — إحدى شركات فلو القابضة</p>
            <h1 style={css.h1}>{s.h1}</h1>
            <p style={{ margin: 0, fontSize: 18 }}>{s.intro}</p>
            <div style={css.ctas}>
              <a href={wa} style={css.btnPrimary} target="_blank" rel="noopener">تواصل واتساب {PHONE_DISPLAY}</a>
              <a href={"tel:" + PHONE_INTL} style={css.btnGhost}>اتصال {PHONE_DISPLAY}</a>
            </div>
          </section>
          <section style={css.card}>
            <h2 style={css.h2}>{s.scopeTitle}</h2>
            <ul>
              {s.scope.map((item) => (<li key={item}>{item}</li>))}
            </ul>
            <h2 style={css.h2}>لمن تناسب هذه الخدمة؟</h2>
            <p>{s.audience}</p>
          </section>
          <section style={css.card}>
            <h2 style={css.h2}>خطوات العمل</h2>
            <ol>
              {s.steps.map((step) => (<li key={step}>{step}</li>))}
            </ol>
            <p>للاستفسار أو طلب الخدمة: <a href={"tel:" + PHONE_INTL}>{PHONE_DISPLAY}</a> أو عبر <a href={wa} target="_blank" rel="noopener">واتساب</a>. تعرف أيضًا على <a href={s.companyPath}>{s.company}</a> إحدى شركات <a href="/">فلو القابضة</a>.</p>
          </section>
          <section style={css.card}>
            <h2 style={css.h2}>الأسئلة الشائعة</h2>
            {s.faqs.map((f) => (
              <details key={f.q} style={css.faq}>
                <summary style={{ fontWeight: 700, cursor: "pointer" }}>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>
          <section>
            <h2 style={{ ...css.h2, marginTop: 36 }}>خدمات أخرى من فلو القابضة</h2>
            <div style={css.related}>
              {others.map((o) => (
                <a key={o.slug} href={"/services/" + o.slug} style={css.relLink}>{o.h1}</a>
              ))}
            </div>
          </section>
        </main>
        <footer style={css.footer}>
          <p>{s.company} — إحدى شركات فلو القابضة، المملكة العربية السعودية. الهاتف وواتساب: <a href={"tel:" + PHONE_INTL}>{PHONE_DISPLAY}</a></p>
        </footer>
      </div>
    </div>
  );
}

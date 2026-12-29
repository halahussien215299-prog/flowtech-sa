/**
 * =============================================================================
 * الملف المركزي للبيانات — «فلو القابضة | Flow Holding» (المنصة المؤسسية وشجرة النمو التفاعلية)
 * =============================================================================
 * كل النصوص، الألوان، الشعارات، الروابط، الصور، حسابات التواصل الاجتماعي،
 * عقد الشجرة التفاعلية، القطاعات، النماذج التوضيحية، مقالات SEO،
 * والصفحات القانونية (الخصوصية وإخلاء المسؤولية) تُدار من هذا الملف فقط.
 * =============================================================================
 */

export type FlowCompanyKey = 'core' | 'tech' | 'design';
export type TreeNodeCategory = 'core' | 'company' | 'service' | 'sector' | 'seo' | 'social';
export type AppPageView = 'gateway' | 'tech' | 'design' | 'privacy' | 'disclaimer';

export type SocialPlatformId =
  | 'x'
  | 'instagram'
  | 'tiktok'
  | 'linkedin'
  | 'facebook'
  | 'youtube'
  | 'threads'
  | 'snapchat'
  | 'whatsapp';

export interface MediaAsset {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface TreeNodeData {
  id: string;
  parentId: string | null;
  title: string;
  subtitle: string;
  company: FlowCompanyKey;
  category: TreeNodeCategory;
  categoryLabel: string;
  description: string;
  highlights: string[];
  keywords: string[];
  ctaLabel: string;
  whatsappMessage: string;
  imageKey?: keyof typeof MEDIA_ASSETS;
}

export interface CompanyProfile {
  id: 'tech' | 'design';
  nodeId: string;
  nameAr: string;
  nameEn: string;
  slogan: string;
  handle: string;
  shortDesc: string;
  focusConcept: string;
  color: string;
  imageKey: keyof typeof MEDIA_ASSETS;
  whatsappText: string;
  ctaLabel: string;
  services: {
    index: string;
    title: string;
    summary: string;
    keyword: string;
    targetNodeId: string;
  }[];
}

export interface CapabilityIndicator {
  label: string;
  value: string;
  detail: string;
}

export interface SectorItem {
  id: string;
  title: string;
  summary: string;
  techFocus: string;
  designFocus: string;
  imageKey: keyof typeof MEDIA_ASSETS;
  targetNodeId: string;
}

export interface ShowcaseModelItem {
  id: string;
  title: string;
  company: 'فلو تك' | 'فلو ديزاين' | 'فلو القابضة';
  label: string;
  description: string;
  capabilities: string[];
  imageKey: keyof typeof MEDIA_ASSETS;
  targetNodeId: string;
}

export interface SeoPlanItem {
  keyword: string;
  owner: 'فلو تك' | 'فلو ديزاين' | 'مشترك';
  intent: string;
  contentAngle: string;
  targetSection: string;
  targetNodeId: string;
}

export interface SocialAccountGroup {
  company: 'tech' | 'design';
  nameAr: string;
  nameEn: string;
  handle: string;
  tagline: string;
  links: {
    platform: SocialPlatformId;
    name: string;
    url?: string;
    status: 'active' | 'coming_soon';
    handleDisplay: string;
    ariaLabel: string;
  }[];
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocumentData {
  id: 'privacy' | 'disclaimer';
  title: string;
  subtitle: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  relatedCompany: string;
}

export type PortfolioCategory = 'contracting' | 'maintenance';

export interface PortfolioItem {
  id: string;
  index: string;
  name: string;
  category: PortfolioCategory;
  categoryLabel: string;
  /** رابط الشعار الرسمي (يُترك فارغاً إذا لم يتوفر ملف شعار رسمي موثّق) */
  logoUrl?: string;
  /** معرّف شعار SVG رسمي مضمّن من الموقع الرسمي نفسه */
  inlineLogoId?: 'kia-aljabr';
  /** النص البديل العربي للشعار الرسمي */
  logoAlt?: string;
  /** خلفية لوحة الشعار لتحقيق أفضل تباين: dark للشعارات البيضاء، light للشعارات الداكنة */
  logoBg?: 'dark' | 'light';
  /** رابط الموقع الرسمي للجهة (يفتح في نافذة جديدة بأمان) */
  websiteUrl?: string;
}

/* -------------------------------------------------------------------------- */
/* 1. ألوان الهوية البصرية (أصلية لفلو)                                       */
/* -------------------------------------------------------------------------- */
export const SITE_THEME = {
  plum: '#22102B',
  plumSoft: '#341A42',
  plumDeep: '#170A1F',
  sand: '#FBECE0',
  blushBg: '#FBE7D3',
  card: '#FFF3E2',
  ivoryText: '#FFF1DC',
  ivorySoft: '#FFE8C7',
  sageBg: '#EDF4EE',
  skyBg: '#E9F2F1',
  sandTint: '#F2DCC6',
  line: '#E3CCB5',
  ink: '#2B1B2E',
  body: '#4A374C',
  muted: '#634E65',
  coral: '#B64324',
  coralBright: '#C7512F',
  coralHover: '#9A371B',
  coralText: '#A23D20',
  saffron: '#E9A13B',
  saffronText: '#8B570B',
  blush: '#D98E73',
  teal: '#0E7C7B',
  tealHover: '#0B6A69',
  tealText: '#0A6160',
  tealLight: '#7AD3CE',
  whatsapp: '#1B7051',
} as const;

/* -------------------------------------------------------------------------- */
/* 1-أ. النطاق الرسمي (canonical و og:url)                                     */
/* -------------------------------------------------------------------------- */
/**
 * املأه عند ربط النطاق الرسمي (مثال: 'https://example.com' بدون شرطة مائلة أخيرة).
 * طالما هو فارغ، لن يُخرج الموقع أي رابط canonical أو og:url وهمي أو مكسور.
 */
export const SITE_URL = 'https://www.flow-sd.com';

/* -------------------------------------------------------------------------- */
/* 2. بيانات التواصل والمملكة العربية السعودية                                                   */
/* -------------------------------------------------------------------------- */
export const CONTACT_INFO = {
  city: 'المملكة العربية السعودية',
  country: 'المملكة العربية السعودية',
  locationLine: 'مقرّنا الرياض — نخدم مشاريع في جميع أنحاء المملكة العربية السعودية، تواصل للتأكد من نطاق موقعك',
  phoneDisplay: '0592351040',
  phoneIntl: '+966592351040',
  whatsappBaseUrl: 'https://wa.me/966592351040',
  /** ملاحظة عامة حول قدرة البلاغات العاجلة (بدون التزام رقمي غير موثق) */
  emergencyNote: 'بلاغات عاجلة عبر واتساب',
  /** ساعات العمل — اتركها فارغة حتى يتم تأكيدها من العميل ولن تُعرض وهي فارغة */
  workingHours: '',
  /** البريد الإلكتروني — اتركه فارغاً حتى يتم تأكيده من العميل ولن يُعرض وهو فارغ */
  email: '',
  floatingCtaLabel: 'اطلب صيانة عبر واتساب',
  defaultWhatsappMessage:
    'السلام عليكم فريق فلو في المملكة العربية السعودية، أود الاستفسار عن خدمات فلو تك وفلو ديزاين.',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || CONTACT_INFO.defaultWhatsappMessage);
  return `${CONTACT_INFO.whatsappBaseUrl}?text=${text}`;
}

/* -------------------------------------------------------------------------- */
/* 3. الأصول البصرية الأصلية (9 صور مولدة محلياً متناسقة مع هوية فلو)         */
/* إرشاد ضغط عند النشر: WebP/AVIF — البطل ≤ 200KB وباقي الصور ≤ 120KB        */
/* مع توفير srcset متجاوب (راجع ملف SEO_NOTES.md)                             */
/* -------------------------------------------------------------------------- */
export const MEDIA_ASSETS = {
  heroFacade: {
    src: '/src/assets/images/hero_riyadh_facade_1798409330558.webp',
    srcSet:
      '/src/assets/images/hero_riyadh_facade_1798409330558-768.webp 768w, /src/assets/images/hero_riyadh_facade_1798409330558.webp 1376w',
    sizes: '100vw',
    alt: 'واجهة مبنى تجاري سعودي حديث في المملكة العربية السعودية بطراز معماري معاصر يجمع بين الحجر العاجي والزجاج الكحلي ولمسات النحاس الدافئ',
    caption: 'عمارة معاصرة في المملكة العربية السعودية توازن بين جمال الواجهة وسهولة الصيانة',
    width: 1376,
    height: 768,
  },
  techEngineer: {
    src: '/src/assets/images/flow_tech_engineer_1798409329615.webp',
    srcSet:
      '/src/assets/images/flow_tech_engineer_1798409329615-600.webp 600w, /src/assets/images/flow_tech_engineer_1798409329615.webp 960w',
    sizes: '(max-width: 1024px) 100vw, 50vw',
    alt: 'مهندس صيانة وتشغيل مرافق محترف بالزي الكحلي يفحص لوحة تحكم ذكية لأنظمة التكييف في مبنى حديث بالمملكة العربية السعودية',
    caption: 'فلو تك — تشغيل ذكي وصيانة وقائية وطارئة بمعايير منظمة',
    width: 960,
    height: 717,
  },
  designInterior: {
    src: '/src/assets/images/flow_design_interior_1798409330870.webp',
    srcSet:
      '/src/assets/images/flow_design_interior_1798409330870-600.webp 600w, /src/assets/images/flow_design_interior_1798409330870.webp 960w',
    sizes: '(max-width: 1024px) 100vw, 50vw',
    alt: 'تصميم داخلي دافئ وراقٍ يجمع بين الكحلي الغامق والطيني النحاسي والخشب الطبيعي والرخام في مساحة استقبال بالمملكة العربية السعودية',
    caption: 'فلو ديزاين — مساحات داخلية تُنفَّذ لتدوم وتبقى سهلة الصيانة',
    width: 960,
    height: 717,
  },
  landscapeHardscape: {
    src: '/src/assets/images/flow_landscape_hardscape_1798409331097.webp',
    srcSet:
      '/src/assets/images/flow_landscape_hardscape_1798409331097-600.webp 600w, /src/assets/images/flow_landscape_hardscape_1798409331097.webp 960w',
    sizes: '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
    alt: 'مساحة خضراء وهارد سكيب معماري لفيلا حديثة في المملكة العربية السعودية بممرات حجرية وإضاءة أرضية دافئة وأواني طينية وأشجار زيتون',
    caption: 'مساحات خضراء وهارد سكيب متكامل مع الإضاءة والري الذكي',
    width: 960,
    height: 717,
  },
  officeHq: {
    src: '/src/assets/images/sector_modern_office_1798409704482.webp',
    srcSet:
      '/src/assets/images/sector_modern_office_1798409704482-600.webp 600w, /src/assets/images/sector_modern_office_1798409704482.webp 960w',
    sizes: '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
    alt: 'مقر شركات ومكاتب فاخرة في المملكة العربية السعودية بجدران خشبية مضلعة وجلسات كحلية وألواح صوتية طينية وإطلالة على أفق المدينة',
    caption: 'قطاع المكاتب — بيئات عمل هادئة ومدروسة تشغيلياً',
    width: 960,
    height: 717,
  },
  hospitalityLounge: {
    src: '/src/assets/images/sector_hospitality_lounge_1798409705149.webp',
    srcSet:
      '/src/assets/images/sector_hospitality_lounge_1798409705149-600.webp 600w, /src/assets/images/sector_hospitality_lounge_1798409705149.webp 960w',
    sizes: '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
    alt: 'بهو ضيافة ومطعم بوتيك راقٍ في المملكة العربية السعودية بأقواس حجرية دافئة ومقاعد كحلية وإضاءات معلقة طينية',
    caption: 'قطاع الضيافة — فخامة هادئة وخامات تتحمل التشغيل المستمر',
    width: 960,
    height: 717,
  },
  commercialPlaza: {
    src: '/src/assets/images/sector_commercial_plaza_1798409705447.webp',
    srcSet:
      '/src/assets/images/sector_commercial_plaza_1798409705447-600.webp 600w, /src/assets/images/sector_commercial_plaza_1798409705447.webp 960w',
    sizes: '(max-width: 768px) 100vw, 50vw',
    alt: 'مركز تجاري وبلازا عصرية راقية في المملكة العربية السعودية وقت الغسق بواجهات حجرية وزجاجية كحلية وكاسرات نحاسية',
    caption: 'القطاع التجاري — واجهات وممرات تجذب الزوار وتسهل صيانتها',
    width: 960,
    height: 717,
  },
  rarePartsLab: {
    src: '/src/assets/images/showcase_rare_parts_lab_1798409705843.webp',
    srcSet:
      '/src/assets/images/showcase_rare_parts_lab_1798409705843-600.webp 600w, /src/assets/images/showcase_rare_parts_lab_1798409705843.webp 960w',
    sizes: '(max-width: 768px) 100vw, 50vw',
    alt: 'مستودع هندسي منظم لقطع الغيار الأصلية وصمامات التكييف ومكونات التحكم الكهربائية على أرفف كحلية في المملكة العربية السعودية',
    caption: 'منظومة التوريد وتوريد قطع الغيار والقطع النادرة',
    width: 960,
    height: 717,
  },
  villaFacade: {
    src: '/src/assets/images/showcase_luxury_villa_facade_1798409705841.webp',
    srcSet:
      '/src/assets/images/showcase_luxury_villa_facade_1798409705841-600.webp 600w, /src/assets/images/showcase_luxury_villa_facade_1798409705841.webp 960w',
    sizes: '(max-width: 768px) 100vw, 50vw',
    alt: 'واجهة فيلا سكنية سعودية حديثة في المملكة العربية السعودية بالحجر النجدي الدافئ وكاسرات ألمنيوم كحلية ومظلة نحاسية وأشجار زيتون',
    caption: 'القطاع السكني — واجهات معمارية وفناء خارجي يعيش لسنوات',
    width: 960,
    height: 717,
  },
  renderKitchen: {
    src: '/src/assets/images/design_3d_kitchen_1798416251512.webp',
    srcSet:
      '/src/assets/images/design_3d_kitchen_1798416251512-600.webp 600w, /src/assets/images/design_3d_kitchen_1798416251512.webp 960w',
    sizes: '(max-width: 768px) 100vw, 50vw',
    alt: 'تصوّر ثلاثي الأبعاد توضيحي لمطبخ سكني عصري في المملكة العربية السعودية بجزيرة رخام ترافرتين دافئ وخزائن جوز مضلعة وإضاءة مخفية',
    caption: 'تصوّر ثلاثي الأبعاد توضيحي — مطبخ عصري بخامات عملية سهلة الصيانة',
    width: 960,
    height: 717,
  },
  renderPool: {
    src: '/src/assets/images/design_3d_pool_1798416252088.webp',
    srcSet:
      '/src/assets/images/design_3d_pool_1798416252088-600.webp 600w, /src/assets/images/design_3d_pool_1798416252088.webp 960w',
    sizes: '(max-width: 768px) 100vw, 50vw',
    alt: 'تصوّر ثلاثي الأبعاد توضيحي لمسبح فيلا معاصرة في المملكة العربية السعودية وقت الغسق بمياه فيروزية هادئة وتكسية حجرية دافئة وأشجار زيتون',
    caption: 'تصوّر ثلاثي الأبعاد توضيحي — مسبح فناء هادئ بتكسية حجرية آمنة',
    width: 960,
    height: 717,
  },
  renderGarden: {
    src: '/src/assets/images/design_3d_garden_1798416252557.webp',
    srcSet:
      '/src/assets/images/design_3d_garden_1798416252557-600.webp 600w, /src/assets/images/design_3d_garden_1798416252557.webp 960w',
    sizes: '(max-width: 768px) 100vw, 50vw',
    alt: 'تصوّر ثلاثي الأبعاد توضيحي لحديقة منزلية في المملكة العربية السعودية ببرجولة خشبية وممرات حجرية وأواني طينية ونباتات ملائمة للمناخ',
    caption: 'تصوّر ثلاثي الأبعاد توضيحي — حديقة منزلية مظللة بنباتات ملائمة لمناخ المملكة العربية السعودية',
    width: 960,
    height: 717,
  },
  renderFountain: {
    src: '/src/assets/images/design_3d_fountain_1798416252920.webp',
    srcSet:
      '/src/assets/images/design_3d_fountain_1798416252920-600.webp 600w, /src/assets/images/design_3d_fountain_1798416252920.webp 960w',
    sizes: '(max-width: 768px) 100vw, 50vw',
    alt: 'تصوّر ثلاثي الأبعاد توضيحي لنافورة حجرية منحوتة بطراز نجدي حديث مع حوض انعكاس بازلتي وإضاءة مسائية دافئة',
    caption: 'تصوّر ثلاثي الأبعاد توضيحي — نافورة فناء معمارية بلمسة نجدية معاصرة',
    width: 960,
    height: 717,
  },
  renderHardscape: {
    src: '/src/assets/images/design_3d_hardscape_1798416251813.webp',
    srcSet:
      '/src/assets/images/design_3d_hardscape_1798416251813-600.webp 600w, /src/assets/images/design_3d_hardscape_1798416251813.webp 960w',
    sizes: '(max-width: 768px) 100vw, 50vw',
    alt: 'تصوّر ثلاثي الأبعاد توضيحي لتراس وممرات هاردسكيب هندسية بالحجر الرملي والبازلت وجلسة حجرية مدمجة بإضاءة مخفية',
    caption: 'تصوّر ثلاثي الأبعاد توضيحي — هاردسكيب هندسي يجمع الحجر والبازلت والإضاءة الخطية',
    width: 960,
    height: 717,
  },
} as const satisfies Record<string, MediaAsset>;

/* -------------------------------------------------------------------------- */
/* 4. النواة والهوية ومؤشرات القدرات (بدون أرقام إنجاز مخترعة)                */
/* -------------------------------------------------------------------------- */
export const BRAND_CORE = {
  nameAr: 'فلو',
  nameEn: 'Flow',
  fullTitle: 'فلو القابضة | Flow Holding',
  slogan: 'نصمم ليعيش، ونصون ليدوم',
  heroEyebrow: 'المملكة العربية السعودية · منظومة التصميم والتشغيل المتكاملة',
  heroHeadline: 'منصّة واحدة تصنع المكان ليعيش وتصون قيمته ليدوم',
  heroSubtitle:
    'في قلب المملكة العربية السعودية، تتكامل فلو تك وفلو ديزاين في شجرة نمو واحدة: نبتكر وننفّذ المساحات الداخلية والواجهات والهارد سكيب بمفهوم «تصميم يُصان»، ونحفظ استمرارية المباني بإدارة المرافق والصيانة والتشغيل وتوريد قطع الغيار والقطع النادرة.',
  navLinks: [
    { label: 'عوالم فلو', href: '#worlds' },
    { label: 'أعمال سابقة', href: '#portfolio' },
    { label: 'شجرة النمو', href: '#tree' },
    { label: 'القطاعات', href: '#sectors' },
    { label: 'النماذج والرؤى', href: '#insights' },
    { label: 'الاستدامة', href: '#sustainability' },
  ],
  headerCtaLabel: 'واتساب 0592351040',
} as const;

export const HERO_CAPABILITIES: CapabilityIndicator[] = [
  {
    label: 'نطاق الخدمة',
    value: 'نخدم مشاريع في المملكة العربية السعودية',
    detail: 'تواصل معنا للتأكد من نطاق موقعك ونوع المشروع',
  },
  {
    label: 'البلاغات العاجلة',
    value: 'بلاغات عاجلة عبر واتساب',
    detail: 'تنسيق مباشر للأعطال التشغيلية حسب نطاق التعاقد',
  },
  {
    label: 'القطاعات المخدومة',
    value: 'سكني · تجاري · مكاتب · ضيافة · منشآت',
    detail: 'حلول مصممة وفق طبيعة الاستخدام وكثافة التشغيل',
  },
  {
    label: 'هيكل المنظومة',
    value: 'شركتان في شجرة واحدة',
    detail: 'فلو ديزاين للتصميم والتنفيذ وفلو تك للصيانة والتوريد',
  },
];

/* -------------------------------------------------------------------------- */
/* 5. الكلمات المفتاحية الأساسية لـ SEO                                        */
/* -------------------------------------------------------------------------- */
export const SEO_KEYWORDS = [
  'صيانة وتشغيل',
  'التوريد',
  'توريد قطع الغيار',
  'توريد القطع النادرة',
  'مقاولات',
  'تصميم وتنفيذ',
  'استشارات',
  'واجهات',
  'مساحات خضراء',
  'هارد سكيب',
] as const;

/* -------------------------------------------------------------------------- */
/* 6. عوالم فلو: فلو تك وفلو ديزاين                                            */
/* -------------------------------------------------------------------------- */
export const COMPANIES: CompanyProfile[] = [
  {
    id: 'tech',
    nodeId: 'flow-tech',
    nameAr: 'فلو تك',
    nameEn: 'Flow Tech',
    handle: '@flowtechsd',
    slogan: 'فلو تك، صيانة تدوم وراحة بالك علينا',
    shortDesc:
      'ذراع إدارة المرافق والصيانة الوقائية والطارئة والتشغيل الذكي والتوريد الهندسي في المملكة العربية السعودية، مع مسار متخصص لتوريد قطع الغيار والقطع النادرة.',
    focusConcept: 'صيانة تحفظ قيمة التصميم',
    color: SITE_THEME.teal,
    imageKey: 'techEngineer',
    whatsappText: 'السلام عليكم فلو تك، أرغب في طلب خدمة صيانة أو توريد قطع غيار في المملكة العربية السعودية.',
    ctaLabel: 'اطلب صيانة عبر واتساب',
    services: [
      {
        index: '01',
        title: 'إدارة المرافق وصيانة وتشغيل',
        summary: 'عقود تشغيل شاملة للمباني السكنية والتجارية والمكتبية بتقارير واضحة وجداول منتظمة.',
        keyword: 'صيانة وتشغيل',
        targetNodeId: 'tech-fm',
      },
      {
        index: '02',
        title: 'الصيانة الوقائية والطارئة',
        summary: 'فحوصات استباقية تمنع الأعطال المفاجئة وفرق طوارئ سريعة للأعطال الكهربائية والميكانيكية والتكييف.',
        keyword: 'صيانة وتشغيل',
        targetNodeId: 'tech-preventive',
      },
      {
        index: '03',
        title: 'التشغيل الذكي وكفاءة الطاقة',
        summary: 'ضبط أنظمة التكييف والإنارة والمضخات والري لتخفيف الهدر التشغيلي وإطالة عمر الأصول.',
        keyword: 'صيانة وتشغيل',
        targetNodeId: 'tech-smart',
      },
      {
        index: '04',
        title: 'التوريد وتوريد قطع الغيار والقطع النادرة',
        summary: 'تأمين القطع الأصلية والمستهلكة وتتبع القطع النادرة أو المتوقفة عن الإنتاج بعد التأكيد الفني.',
        keyword: 'توريد القطع النادرة',
        targetNodeId: 'tech-supply',
      },
    ],
  },
  {
    id: 'design',
    nodeId: 'flow-design',
    nameAr: 'فلو ديزاين',
    nameEn: 'Flow Design',
    handle: '@flowdesignsd',
    slogan: 'فلو ديزاين، نصمم ليعيش وننفذ ليُصان',
    shortDesc:
      'استوديو تصميم داخلي وتنفيذ ومقاولات واستشارات في المملكة العربية السعودية يعمل بمفهوم «تصميم يُصان» للواجهات والمساحات الداخلية والخضراء والهارد سكيب.',
    focusConcept: 'تصميم يُصان',
    color: SITE_THEME.coral,
    imageKey: 'designInterior',
    whatsappText: 'السلام عليكم فلو ديزاين، أود حجز استشارة تصميم داخلي وتنفيذ أو واجهات في المملكة العربية السعودية.',
    ctaLabel: 'احجز استشارة تصميم',
    services: [
      {
        index: '01',
        title: 'تصميم وتنفيذ داخلي متكامل',
        summary: 'فراغات مدروسة من المخططات التنفيذية وحتى التسليم الكامل بخامات عملية تعيش طويلاً.',
        keyword: 'تصميم وتنفيذ',
        targetNodeId: 'design-interior',
      },
      {
        index: '02',
        title: 'استشارات التصميم القابل للصيانة',
        summary: 'مراجعة الخامات والإنارة ونقاط الوصول للتكييف والكهرباء قبل البدء في التنفيذ لتلافي الهدر.',
        keyword: 'استشارات',
        targetNodeId: 'design-consult',
      },
      {
        index: '03',
        title: 'المقاولات وتصميم الواجهات',
        summary: 'تنفيذ وتطوير واجهات معمارية سعودية معاصرة تلائم مناخ المملكة العربية السعودية وتحفظ رونق المبنى.',
        keyword: 'واجهات',
        targetNodeId: 'design-facades',
      },
      {
        index: '04',
        title: 'مساحات خضراء وهارد سكيب',
        summary: 'حدائق متكيفة، ممرات حجرية، مظلات، مسطحات مائية، وإضاءة خارجية مع أنظمة ري ذكية.',
        keyword: 'مساحات خضراء',
        targetNodeId: 'design-landscape',
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* 7. شجرة النمو التفاعلية                                                     */
/* -------------------------------------------------------------------------- */
export const TREE_NODES: TreeNodeData[] = [
  {
    id: 'flow-root',
    parentId: null,
    title: 'فلو القابضة | Flow Holding',
    subtitle: 'نصمم ليعيش، ونصون ليدوم',
    company: 'core',
    category: 'core',
    categoryLabel: 'النواة المركزية',
    description:
      'نقطة الانطلاق لفلو القابضة في المملكة العربية السعودية: تكامل استراتيجي يجمع بين التصميم الهندسي الذكي والتشغيل الصائن طويل الأمد. بدلاً من فصل المصمم عن فريق الصيانة، تنمو فلو في مسارين مترابطين يرفعان قيمة كل عقار.',
    highlights: [
      'رؤية موحدة: تصميم يُصان + صيانة تحفظ قيمة التصميم',
      'نقطة تواصل واحدة في المملكة العربية السعودية عبر واتساب 0592351040',
      'تكامل كامل يخفض تكلفة التشغيل والأعطال المستقبلية',
    ],
    keywords: ['فلو', 'صيانة وتشغيل', 'تصميم وتنفيذ', 'المملكة العربية السعودية'],
    ctaLabel: 'تواصل مع فلو القابضة',
    whatsappMessage: 'السلام عليكم، أود التعرف أكثر على فلو القابضة (فلو تك وفلو ديزاين) في المملكة العربية السعودية.',
    imageKey: 'heroFacade',
  },
  {
    id: 'flow-tech',
    parentId: 'flow-root',
    title: 'فلو تك — Flow Tech',
    subtitle: 'صيانة تدوم وراحة بالك علينا',
    company: 'tech',
    category: 'company',
    categoryLabel: 'الشركة الأولى',
    description:
      'الشركة المتخصصة في إدارة المرافق، الصيانة الوقائية والطارئة، التشغيل الذكي، والتوريد الهندسي بما يشمل قطع الغيار والقطع النادرة للمباني والمشاريع في المملكة العربية السعودية.',
    highlights: [
      'فرق فنية متخصصة للأنظمة الكهربائية والميكانيكية والتكييف والسباكة',
      'توثيق كامل لكل بلاغ وزيارة صيانة مع توصيات استباقية',
      'مسار توريد مخصص لتأمين القطع الأصلية والنادرة بعد الفحص الفني',
    ],
    keywords: ['صيانة وتشغيل', 'التوريد', 'توريد قطع الغيار', 'توريد القطع النادرة'],
    ctaLabel: 'اطلب صيانة عبر واتساب',
    whatsappMessage: 'السلام عليكم فلو تك، أرغب في طلب خدمة صيانة أو استعراض عقود إدارة المرافق.',
    imageKey: 'techEngineer',
  },
  {
    id: 'flow-design',
    parentId: 'flow-root',
    title: 'فلو ديزاين — Flow Design',
    subtitle: 'نصمم ليعيش وننفذ ليُصان',
    company: 'design',
    category: 'company',
    categoryLabel: 'الشركة الثانية',
    description:
      'الشركة المتخصصة في التصميم الداخلي والتنفيذ، الاستشارات الهندسية، المقاولات، تصميم وتطوير الواجهات، والمساحات الخضراء والهارد سكيب وفق مفهوم عملي يراعي سهولة الصيانة المستقبلية.',
    highlights: [
      'اختيار خامات وتفاصيل تتحمل الاستخدام اليومي ومناخ المملكة العربية السعودية',
      'دراسة نقاط الوصول للصيانة داخل الأسقف والجدران قبل التنفيذ',
      'إشراف وتنفيذ متكامل من الفكرة حتى التسليم النهائي',
    ],
    keywords: ['تصميم وتنفيذ', 'مقاولات', 'استشارات', 'واجهات', 'مساحات خضراء', 'هارد سكيب'],
    ctaLabel: 'احجز استشارة تصميم',
    whatsappMessage: 'السلام عليكم فلو ديزاين، أود حجز استشارة لمشروع تصميم وتنفيذ في المملكة العربية السعودية.',
    imageKey: 'designInterior',
  },
  {
    id: 'tech-fm',
    parentId: 'flow-tech',
    title: 'إدارة المرافق وصيانة وتشغيل',
    subtitle: 'عقود تشغيل يومية ودورية للمباني',
    company: 'tech',
    category: 'service',
    categoryLabel: 'خدمة · فلو تك',
    description:
      'إدارة شاملة لجميع أنظمة المنشأة والمبنى عبر خطط صيانة وتشغيل مجدولة ترفع عمر الأصول وتمنح الملاك ومديري المشاريع راحة بال كاملة.',
    highlights: [
      'صيانة وتشغيل التكييف والكهرباء والسباكة وأنظمة السلامة',
      'جدولة زيارات شهرية وربع سنوية بتقارير حالة واضحة',
      'إشراف ميداني ومراقبة جودة مستمرة في المملكة العربية السعودية',
    ],
    keywords: ['صيانة وتشغيل', 'إدارة المرافق'],
    ctaLabel: 'اطلب عرض صيانة وتشغيل',
    whatsappMessage: 'السلام عليكم فلو تك، أرغب في عرض سعر لعقد إدارة مرافق وصيانة وتشغيل.',
    imageKey: 'techEngineer',
  },
  {
    id: 'tech-preventive',
    parentId: 'flow-tech',
    title: 'الصيانة الوقائية والطارئة',
    subtitle: 'منع الأعطال قبل وقوعها واستجابة سريعة',
    company: 'tech',
    category: 'service',
    categoryLabel: 'خدمة · فلو تك',
    description:
      'برامج فحص وقائي منتظمة لاكتشاف مؤشرات الإجهاد في المعدات مبكراً، إلى جانب فرق طوارئ جاهزة للتدخل السريع عند الأعطال الحرجة.',
    highlights: [
      'قوائم فحص هندسية للأنظمة الميكانيكية والكهربائية',
      'تغطية سريعة للأعطال الطارئة في مختلف مدن ومناطق المملكة العربية السعودية',
      'تخفيض تكاليف الإصلاحات الكبرى عبر التدخل المبكر',
    ],
    keywords: ['صيانة وتشغيل', 'صيانة وقائية'],
    ctaLabel: 'أبلغ عن عطل أو اطلب زيارة',
    whatsappMessage: 'السلام عليكم فلو تك، أحتاج زيارة صيانة طارئة أو وقائية في المملكة العربية السعودية.',
  },
  {
    id: 'tech-smart',
    parentId: 'flow-tech',
    title: 'التشغيل الذكي وكفاءة الطاقة',
    subtitle: 'مراقبة الأداء وخفض الهدر التشغيلي',
    company: 'tech',
    category: 'service',
    categoryLabel: 'خدمة · فلو تك',
    description:
      'تحديث وضبط أنظمة التحكم والإنارة والتكييف والري الذكي لتحقيق توازن بين الراحة الحرارية وتقليل فواتير الطاقة والمياه في بيئة المملكة العربية السعودية.',
    highlights: [
      'ضبط جداول تشغيل التكييف والإضاءة حسب أوقات الإشغال',
      'تحسين كفاءة المضخات والري للحدائق والمرافق',
      'تحليل أنماط الأعطال المتكررة لمعالجة جذورها',
    ],
    keywords: ['صيانة وتشغيل', 'تشغيل ذكي'],
    ctaLabel: 'استشر فريق التشغيل الذكي',
    whatsappMessage: 'السلام عليكم فلو تك، أود الاستفسار عن حلول التشغيل الذكي ورفع كفاءة المبنى.',
  },
  {
    id: 'tech-supply',
    parentId: 'flow-tech',
    title: 'التوريد وقطع الغيار والقطع النادرة',
    subtitle: 'بحث متخصص وتأمين القطع الأصلية',
    company: 'tech',
    category: 'seo',
    categoryLabel: 'توريد وSEO · فلو تك',
    description:
      'وحدة توريد هندسي متخصصة في تأمين مستلزمات الصيانة والتشغيل، توريد قطع الغيار الأصلية، وتتبع وتوريد القطع النادرة أو المتوقفة عن الإنتاج بعد مراجعة المواصفات وتأكيد التوفر.',
    highlights: [
      'التوريد المباشر للمشاريع والمنشآت التجارية والسكنية',
      'توريد قطع الغيار المعتمدة لأنظمة التكييف والكهرباء والسباكة',
      'توريد القطع النادرة عبر شبكة موردين محليين ودوليين بعد التحقق من التوفر',
    ],
    keywords: ['التوريد', 'توريد قطع الغيار', 'توريد القطع النادرة'],
    ctaLabel: 'اطلب تسعير قطعة غيار',
    whatsappMessage: 'السلام عليكم فلو تك، أرغب في الاستفسار عن توريد قطع غيار / قطعة نادرة.',
    imageKey: 'rarePartsLab',
  },
  {
    id: 'tech-sectors',
    parentId: 'flow-tech',
    title: 'قطاعات فلو تك',
    subtitle: 'منشآت · مكاتب · تجاري · ضيافة · سكني',
    company: 'tech',
    category: 'sector',
    categoryLabel: 'قطاعات · فلو تك',
    description:
      'تخدم فلو تك خمسة قطاعات رئيسية في المملكة العربية السعودية بحلول تشغيل مخصصة تختلف باختلاف طبيعة الاستخدام وكثافة الإشغال.',
    highlights: [
      'مكاتب ومقرات شركات تتطلب استمرارية تشغيلية كاملة',
      'منشآت تجارية ومعارض وقطاع ضيافة بمعايير راحة عالية',
      'فلل ومجمعات سكنية بعقود صيانة سنوية مريحة',
    ],
    keywords: ['صيانة وتشغيل', 'إدارة المرافق'],
    ctaLabel: 'ناقش عقد قطاعك',
    whatsappMessage: 'السلام عليكم فلو تك، أود الاستفسار عن عقود الصيانة الخاصة بقطاعنا في المملكة العربية السعودية.',
  },
  {
    id: 'tech-social',
    parentId: 'flow-tech',
    title: 'مسارات انتشار فلو تك',
    subtitle: 'نصائح صيانة · قبل/بعد · خرائط محلية',
    company: 'tech',
    category: 'social',
    categoryLabel: 'انتشار اجتماعي · فلو تك',
    description:
      'استراتيجية محتوى عملي على حسابات @flowtechsd تبني الثقة وتُظهر الخبرة الميدانية عبر مقاطع قصيرة وتوثيق واقعي وظهور في بحث وخرائط المملكة العربية السعودية.',
    highlights: [
      'نصائح صيانة موسمية قصيرة تناسب صيف وأجواء المملكة العربية السعودية',
      'توثيق قبل/بعد لحالات الأعطال وتوفير قطع الغيار',
      'تعزيز الظهور في خرائط البحث المحلي بعبارات الصيانة والتوريد',
    ],
    keywords: ['صيانة وتشغيل', 'توريد قطع الغيار', 'خرائط وبحث محلي'],
    ctaLabel: 'تواصل مع فلو تك',
    whatsappMessage: 'السلام عليكم فلو تك، تواصلت معكم بعد الاطلاع على مسارات المحتوى في شجرة فلو.',
  },
  {
    id: 'design-interior',
    parentId: 'flow-design',
    title: 'تصميم وتنفيذ داخلي',
    subtitle: 'فراغات تعكس الهوية وتعيش طويلاً',
    company: 'design',
    category: 'service',
    categoryLabel: 'خدمة · فلو ديزاين',
    description:
      'رحلة تصميم داخلي وتنفيذ متكاملة تجمع بين الذوق الهادئ والتوظيف الدقيق للمساحة، مع اختيار خامات متينة سهلة التنظيف والاستبدال مستقبلاً.',
    highlights: [
      'تصور معماري ومخططات تنفيذية ثلاثية الأبعاد واضحة',
      'مفهوم «تصميم يُصان» في اختيار الدهانات والأرضيات والإنارة',
      'تنفيذ دقيق وإشراف موقعي حتى التسليم النهائي',
    ],
    keywords: ['تصميم وتنفيذ', 'تصميم يُصان'],
    ctaLabel: 'ابدأ مشروع التصميم والتنفيذ',
    whatsappMessage: 'السلام عليكم فلو ديزاين، أود مناقشة مشروع تصميم داخلي وتنفيذ في المملكة العربية السعودية.',
    imageKey: 'designInterior',
  },
  {
    id: 'design-consult',
    parentId: 'flow-design',
    title: 'استشارات التصميم والمقاولات',
    subtitle: 'قرارات ذكية قبل الصب والتشطيب',
    company: 'design',
    category: 'seo',
    categoryLabel: 'استشارات ومقاولات · فلو ديزاين',
    description:
      'جلسات استشارات هندسية وتصميمية تساعد الملاك والمستثمرين على اختيار الحل الأنسب للميزانية، ومراجعة مخططات المقاولات والتمديدات لتلافي تكاليف التعديل والصيانة اللاحقة.',
    highlights: [
      'تقييم فني للمخططات وتوزيع الإضاءة والتكييف قبل التنفيذ',
      'توصيات خامات عملية تقلل كلفة الصيانة الدورية',
      'متابعة ومقاولات منظمة بمراحل تسليم واضحة',
    ],
    keywords: ['استشارات', 'مقاولات', 'تصميم وتنفيذ'],
    ctaLabel: 'احجز جلسة استشارات',
    whatsappMessage: 'السلام عليكم فلو ديزاين، أرغب في حجز جلسة استشارات تصميم ومقاولات في المملكة العربية السعودية.',
  },
  {
    id: 'design-facades',
    parentId: 'flow-design',
    title: 'واجهات ومقاولات معمارية',
    subtitle: 'هوية بصرية تقاوم شمس المملكة العربية السعودية وغبارها',
    company: 'design',
    category: 'seo',
    categoryLabel: 'واجهات · فلو ديزاين',
    description:
      'تصميم وتنفيذ وتجديد واجهات المباني السكنية والتجارية والمكتبية بخطوط معاصرة مستلهمة من العمارة السعودية الحديثة وبمواد تتحمل العوامل المناخية.',
    highlights: [
      'معالجات واجهات عازلة للحرارة وسهلة الغسيل والصيانة',
      'توظيف الحجر والألمنيوم والكاسرات والإنارة المعمارية الهادئة',
      'أعمال مقاولات كاملة لتطوير الواجهات القائمة والجديدة',
    ],
    keywords: ['واجهات', 'مقاولات', 'تصميم وتنفيذ'],
    ctaLabel: 'استشرنا في تصميم واجهتك',
    whatsappMessage: 'السلام عليكم فلو ديزاين، أود الاستفسار عن تصميم وتنفيذ واجهات في المملكة العربية السعودية.',
    imageKey: 'villaFacade',
  },
  {
    id: 'design-landscape',
    parentId: 'flow-design',
    title: 'مساحات خضراء وهارد سكيب',
    subtitle: 'حدائق وممرات وإضاءة خارجية متناغمة',
    company: 'design',
    category: 'seo',
    categoryLabel: 'خارجي · فلو ديزاين',
    description:
      'تطوير المساحات الخارجية للمنازل والمجمعات والمنشآت بالدمج بين المساحات الخضراء المتكيفة مع مناخ المملكة العربية السعودية وأعمال الهارد سكيب من ممرات وجلسات ومسطحات مائية.',
    highlights: [
      'توزيع مدروس للنباتات المحلية وأنظمة الري الموفرة للمياه',
      'أعمال هارد سكيب: حجر طبيعي، درج معماري، مظلات، وجلسات خارجية',
      'إضاءة خارجية دافئة وتصريف سليم يسهل صيانته مع فلو تك',
    ],
    keywords: ['مساحات خضراء', 'هارد سكيب', 'تصميم وتنفيذ'],
    ctaLabel: 'صمّم مساحتك الخارجية',
    whatsappMessage: 'السلام عليكم فلو ديزاين، أود الاستفسار عن تصميم وتنفيذ مساحات خضراء وهارد سكيب.',
    imageKey: 'landscapeHardscape',
  },
  {
    id: 'design-sectors',
    parentId: 'flow-design',
    title: 'قطاعات فلو ديزاين',
    subtitle: 'سكني · ضيافة · تجاري · مكاتب · منشآت',
    company: 'design',
    category: 'sector',
    categoryLabel: 'قطاعات · فلو ديزاين',
    description:
      'تصمم فلو ديزاين مساحات تعيش مع المستخدمين في الفلل السكنية، المكاتب الحديثة، المطاعم والفنادق، والمعارض التجارية في مختلف أنحاء المملكة العربية السعودية.',
    highlights: [
      'بيئة عمل مريحة وهوية مكانية متماسكة للمكاتب والشركات',
      'تجربة ضيافة وتجارة جذابة بمواد تتحمل كثافة الزوار',
      'مساكن وفلل عصرية بواجهات وهارد سكيب هادئ وقابل للصيانة',
    ],
    keywords: ['تصميم وتنفيذ', 'استشارات', 'واجهات'],
    ctaLabel: 'استفسر عن تصميم قطاعك',
    whatsappMessage: 'السلام عليكم فلو ديزاين، أود الاستفسار عن خدمات التصميم لمشروعنا في المملكة العربية السعودية.',
  },
  {
    id: 'design-social',
    parentId: 'flow-design',
    title: 'مسارات انتشار فلو ديزاين',
    subtitle: 'جولات تصميم · قبل/بعد · شهادات عملاء',
    company: 'design',
    category: 'social',
    categoryLabel: 'انتشار اجتماعي · فلو ديزاين',
    description:
      'قصة بصرية مستمرة على حسابات @flowdesignsd تُظهر الفارق بين التصميم الاستعراضي والتصميم الذي يُصان، عبر جولات مصورة ومقارنات قبل/بعد.',
    highlights: [
      'جولات تصميم تشرح لماذا اخترنا كل خامة وتفصيل',
      'محتوى قصير يعرض تحول الواجهات والمساحات الخضراء قبل/بعد',
      'توثيق التجارب الواقعية التي تربط جودة التنفيذ بسهولة الصيانة',
    ],
    keywords: ['تصميم وتنفيذ', 'واجهات', 'هارد سكيب'],
    ctaLabel: 'تواصل معنا لمشروعك القادم',
    whatsappMessage: 'السلام عليكم فلو ديزاين، أعجبتني تفاصيل شجرة النمو وأود التواصل بشأن مشروع جديد.',
  },
];

/* -------------------------------------------------------------------------- */
/* 8. القطاعات / أسلوب الحياة (بطاقات صور كبيرة أصلية)                        */
/* -------------------------------------------------------------------------- */
export const SECTORS: SectorItem[] = [
  {
    id: 'residential',
    title: 'سكني',
    summary: 'الفلل والقصور والمجمعات السكنية الحديثة في المملكة العربية السعودية بتناغم بين الواجهة والحديقة والصيانة.',
    techFocus: 'عقود صيانة وقائية وطارئة للأنظمة والتكييف والري.',
    designFocus: 'تصميم داخلي، واجهات، مساحات خضراء وهارد سكيب يعيش لسنوات.',
    imageKey: 'villaFacade',
    targetNodeId: 'design-landscape',
  },
  {
    id: 'commercial',
    title: 'تجاري',
    summary: 'المعارض، البلازات، المراكز التجارية، والمتاجر ذات الحركة اليومية العالية.',
    techFocus: 'صيانة وتشغيل سريع وتوريد قطع الغيار لتجنب توقف العمل.',
    designFocus: 'واجهات جاذبة وتنفيذ داخلي عملي يتحمل كثافة الزوار.',
    imageKey: 'commercialPlaza',
    targetNodeId: 'design-facades',
  },
  {
    id: 'offices',
    title: 'مكاتب',
    summary: 'مقرات الشركات، المساحات الإدارية، وبيئات العمل المعاصرة الهادئة.',
    techFocus: 'تشغيل ذكي وإدارة مرافق ترفع راحة الفرق وكفاءة الطاقة.',
    designFocus: 'استشارات وتصميم داخلي يوازن بين الهدوء الصوتي والمرونة.',
    imageKey: 'officeHq',
    targetNodeId: 'tech-smart',
  },
  {
    id: 'hospitality',
    title: 'ضيافة',
    summary: 'الفنادق البوتيك، المطاعم، والمقاهي الراقية بهوية مكانية دافئة.',
    techFocus: 'بلاغات عاجلة عبر واتساب وتوريد قطع الغيار والقطع النادرة للمعدات.',
    designFocus: 'خامات متينة سهلة التنظيف والتجديد تحفظ روح الضيافة.',
    imageKey: 'hospitalityLounge',
    targetNodeId: 'tech-supply',
  },
  {
    id: 'facilities',
    title: 'منشآت',
    summary: 'المرافق الخدمية والتعليمية والمستودعات والمشاريع الكبرى في المملكة العربية السعودية.',
    techFocus: 'إدارة مرافق شاملة، جداول صيانة وتشغيل، والتوريد المستمر.',
    designFocus: 'مقاولات وتأهيل فراغات ومناطق خارجية وهارد سكيب مطابق للمعايير.',
    imageKey: 'techEngineer',
    targetNodeId: 'tech-fm',
  },
];

/* -------------------------------------------------------------------------- */
/* 9. نماذج قدرات توضيحية (مصرّح بأنها ليست مشاريع منفذة موثقة)               */
/* -------------------------------------------------------------------------- */
export const SHOWCASE_MODELS: ShowcaseModelItem[] = [
  {
    id: 'model-villa-exterior',
    title: 'منظومة واجهة وفناء سكني معاصر',
    company: 'فلو ديزاين',
    label: 'نموذج قدرات توضيحي',
    description:
      'تصوّر يوضح قدرة فلو ديزاين على توحيد الحجر النجدي مع الكاسرات الكحلية والإنارة الدافئة وأعمال الهارد سكيب والنباتات المحلية سهلة الصيانة.',
    capabilities: ['واجهات', 'مساحات خضراء', 'هارد سكيب'],
    imageKey: 'landscapeHardscape',
    targetNodeId: 'design-landscape',
  },
  {
    id: 'model-exec-interior',
    title: 'تصور فراغ استقبال ومكاتب تنفيذية',
    company: 'فلو ديزاين',
    label: 'نموذج قدرات توضيحي',
    description:
      'نموذج يبرز مفهوم «تصميم يُصان» عبر دمج الأخشاب المضلعة والأقمشة العملية وتسهيل الوصول لنقاط التكييف والإنارة المخفية.',
    capabilities: ['تصميم وتنفيذ', 'استشارات', 'مقاولات'],
    imageKey: 'designInterior',
    targetNodeId: 'design-interior',
  },
  {
    id: 'model-rare-supply',
    title: 'منظومة إدارة المخزون وتوريد القطع النادرة',
    company: 'فلو تك',
    label: 'نموذج قدرات توضيحي',
    description:
      'عرض لمنهجية فلو تك في تنظيم قطع الغيار الأصلية وفحص الأرقام التسلسلية والبحث المخصص لتوريد القطع النادرة بعد التحقق من توفرها.',
    capabilities: ['التوريد', 'توريد قطع الغيار', 'توريد القطع النادرة'],
    imageKey: 'rarePartsLab',
    targetNodeId: 'tech-supply',
  },
  {
    id: 'model-smart-fm',
    title: 'نموذج إدارة وتشغيل المرافق الذكية',
    company: 'فلو القابضة',
    label: 'نموذج قدرات توضيحي',
    description:
      'تكامل الفحص الوقائي للوحات التحكم والتكييف مع التصميم المسبق لممرات الخدمة داخل المباني التجارية والإدارية.',
    capabilities: ['صيانة وتشغيل', 'إدارة المرافق', 'تشغيل ذكي'],
    imageKey: 'heroFacade',
    targetNodeId: 'tech-fm',
  },
];

/* -------------------------------------------------------------------------- */
/* 10. الجودة والاستدامة / لماذا فلو؟                                          */
/* -------------------------------------------------------------------------- */
export const WHY_FLOW = {
  title: 'الجودة والاستدامة: تصميم يُصان وصيانة تحفظ القيمة',
  subtitle:
    'معظم المشاريع تخسر جزءاً من رونقها بسبب انفصال المصمم عن الواقع التشغيلي. تجمع فلو بين التخطيط الهندسي طويل الأمد والتشغيل المستدام في المملكة العربية السعودية.',
  pillars: [
    {
      index: '01',
      title: 'تصميم قابل للصيانة',
      owner: 'فلو ديزاين',
      description:
        'نختار الخامات والدهانات ونقاط الوصول والتمديدات بعين المهندس الذي سيصون المكان بعد سنوات، لتجنب التكسير والتكاليف غير المتوقعة.',
      outcome: 'انخفاض تكاليف التعديلات والتلفيات المبكرة بعد التسليم.',
    },
    {
      index: '02',
      title: 'صيانة تحفظ قيمة التصميم',
      owner: 'فلو تك',
      description:
        'نحافظ على تناغم الإضاءة وجودة التشطيب وكفاءة التكييف ونؤمّن قطع الغيار المطابقة والنادرة حتى لا يفقد المكان هويته الأولى.',
      outcome: 'إطالة عمر الأصول واستقرار الأداء التشغيلي.',
    },
    {
      index: '03',
      title: 'كفاءة الطاقة والمياه في مناخ المملكة العربية السعودية',
      owner: 'فلو تك + فلو ديزاين',
      description:
        'توظيف النباتات المحلية، أنظمة الري الموفرة، عزل الواجهات، وجداول التشغيل الذكية للحد من الهدر وخفض أثر التشغيل.',
      outcome: 'بيئة أكثر استدامة وكلفة تشغيلية أكثر اتزاناً.',
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* 11. خطة المحتوى والرؤى وكلمات SEO                                           */
/* -------------------------------------------------------------------------- */
export const SEO_CONTENT_PLAN: SeoPlanItem[] = [
  {
    keyword: 'صيانة وتشغيل',
    owner: 'فلو تك',
    intent: 'تجاري / عقود',
    contentAngle: 'دليل اختيار عقد إدارة مرافق وصيانة وتشغيل مناسب للمباني في المملكة العربية السعودية.',
    targetSection: 'صفحة خدمة + مقالة',
    targetNodeId: 'tech-fm',
  },
  {
    keyword: 'التوريد',
    owner: 'فلو تك',
    intent: 'B2B / منشآت',
    contentAngle: 'كيف تضبط سلسلة التوريد الهندسي ومستلزمات التشغيل دون تأخير للمشروع.',
    targetSection: 'صفحة التوريد',
    targetNodeId: 'tech-supply',
  },
  {
    keyword: 'توريد قطع الغيار',
    owner: 'فلو تك',
    intent: 'طلب مباشر',
    contentAngle: 'قائمة القطع الأساسية لأنظمة التكييف والكهرباء والسباكة ومواصفات القطع الأصلية.',
    targetSection: 'بطاقة خدمة + بحث محلي',
    targetNodeId: 'tech-supply',
  },
  {
    keyword: 'توريد القطع النادرة',
    owner: 'فلو تك',
    intent: 'طلب متخصص',
    contentAngle: 'منهجية تتبع وتأمين القطع النادرة للمعدات المتوقفة بعد التأكيد الفني للتوفر.',
    targetSection: 'رؤية + فيديو قصير',
    targetNodeId: 'tech-supply',
  },
  {
    keyword: 'مقاولات',
    owner: 'فلو ديزاين',
    intent: 'مقارنة وتنفيذ',
    contentAngle: 'خطوات استلام أعمال المقاولات والتشطيبات دون أخطاء خفية تؤثر على الصيانة.',
    targetSection: 'صفحة المقاولات',
    targetNodeId: 'design-consult',
  },
  {
    keyword: 'تصميم وتنفيذ',
    owner: 'فلو ديزاين',
    intent: 'استشارة',
    contentAngle: 'لماذا يختصر مسار التصميم والتنفيذ الموحد الوقت ويحفظ ميزانية المشروع.',
    targetSection: 'الصفحة الرئيسية + جولة تصميم',
    targetNodeId: 'design-interior',
  },
  {
    keyword: 'استشارات',
    owner: 'فلو ديزاين',
    intent: 'معرفي / حجز جلسة',
    contentAngle: 'متى تحتاج استشارة تصميم قابلة للصيانة قبل توقيع عقد التنفيذ؟',
    targetSection: 'صفحة الاستشارات',
    targetNodeId: 'design-consult',
  },
  {
    keyword: 'واجهات',
    owner: 'فلو ديزاين',
    intent: 'بصري / طلب عرض',
    contentAngle: 'مقارنة خامات الواجهات الحديثة في المملكة العربية السعودية من حيث العزل وسهولة التنظيف.',
    targetSection: 'معرض قبل/بعد',
    targetNodeId: 'design-facades',
  },
  {
    keyword: 'مساحات خضراء',
    owner: 'فلو ديزاين',
    intent: 'تصميم خارجي',
    contentAngle: 'أفضل النباتات والمساحات الخضراء المتكيفة مع حرارة المملكة العربية السعودية وقليلة الاستهلاك للمياه.',
    targetSection: 'مقالة + ريلز قصير',
    targetNodeId: 'design-landscape',
  },
  {
    keyword: 'هارد سكيب',
    owner: 'فلو ديزاين',
    intent: 'تنفيذ خارجي',
    contentAngle: 'أساسيات تنفيذ الهارد سكيب: الممرات الحجرية، الإضاءة الأرضية، وتصريف المياه.',
    targetSection: 'نموذج قدرات + معرض صور',
    targetNodeId: 'design-landscape',
  },
];

/* -------------------------------------------------------------------------- */
/* 12. حسابات ومنصات التواصل الاجتماعي (للهويتين — قابلة للتعديل بسهولة)       */
/* -------------------------------------------------------------------------- */
export const SOCIAL_ACCOUNTS: SocialAccountGroup[] = [
  {
    company: 'tech',
    nameAr: 'فلو تك',
    nameEn: 'Flow Tech',
    handle: '@flowtechsd',
    tagline: 'صيانة تدوم وراحة بالك علينا',
    links: [
      {
        platform: 'x',
        name: 'X (تويتر)',
        url: 'https://x.com/flowtechsd',
        status: 'active',
        handleDisplay: '@flowtechsd',
        ariaLabel: 'تابع فلو تك على منصة إكس',
      },
      {
        platform: 'instagram',
        name: 'إنستغرام',
        url: 'https://instagram.com/flowtechsd',
        status: 'active',
        handleDisplay: '@flowtechsd',
        ariaLabel: 'تابع فلو تك على إنستغرام',
      },
      {
        platform: 'tiktok',
        name: 'تيك توك',
        url: 'https://tiktok.com/@flowtechsd',
        status: 'active',
        handleDisplay: '@flowtechsd',
        ariaLabel: 'تابع فلو تك على تيك توك',
      },
      {
        platform: 'linkedin',
        name: 'لينكدإن',
        url: 'https://linkedin.com/company/flowtechsd',
        status: 'active',
        handleDisplay: 'flowtechsd',
        ariaLabel: 'تابع فلو تك على لينكدإن',
      },
      {
        platform: 'facebook',
        name: 'فيسبوك',
        url: 'https://facebook.com/flowtechsd',
        status: 'active',
        handleDisplay: 'flowtechsd',
        ariaLabel: 'تابع فلو تك على فيسبوك',
      },
      {
        platform: 'youtube',
        name: 'يوتيوب',
        url: 'https://youtube.com/@flowtechsd',
        status: 'active',
        handleDisplay: '@flowtechsd',
        ariaLabel: 'تابع قناة فلو تك على يوتيوب',
      },
      {
        platform: 'threads',
        name: 'Threads',
        status: 'coming_soon',
        handleDisplay: 'قريباً',
        ariaLabel: 'حساب فلو تك على Threads قيد الإنشاء',
      },
      {
        platform: 'snapchat',
        name: 'سناب شات',
        status: 'coming_soon',
        handleDisplay: 'قريباً',
        ariaLabel: 'حساب فلو تك على سناب شات قيد الإنشاء',
      },
      {
        platform: 'whatsapp',
        name: 'واتساب',
        url: 'https://wa.me/966592351040?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D9%81%D9%84%D9%88%20%D8%AA%D9%83%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%B7%D9%84%D8%A8%20%D8%B5%D9%8A%D8%A7%D9%86%D8%A9%20%D8%A3%D9%88%20%D9%82%D8%B7%D8%B9%20%D8%BA%D9%8A%D8%A7%D8%B1.',
        status: 'active',
        handleDisplay: '0592351040',
        ariaLabel: 'تواصل مع فلو تك عبر واتساب',
      },
    ],
  },
  {
    company: 'design',
    nameAr: 'فلو ديزاين',
    nameEn: 'Flow Design',
    handle: '@flowdesignsd',
    tagline: 'نصمم ليعيش وننفذ ليُصان',
    links: [
      {
        platform: 'x',
        name: 'X (تويتر)',
        url: 'https://x.com/flowdesignsd',
        status: 'active',
        handleDisplay: '@flowdesignsd',
        ariaLabel: 'تابع فلو ديزاين على منصة إكس',
      },
      {
        platform: 'instagram',
        name: 'إنستغرام',
        url: 'https://instagram.com/flowdesignsd',
        status: 'active',
        handleDisplay: '@flowdesignsd',
        ariaLabel: 'تابع فلو ديزاين على إنستغرام',
      },
      {
        platform: 'tiktok',
        name: 'تيك توك',
        url: 'https://tiktok.com/@flowdesignsd',
        status: 'active',
        handleDisplay: '@flowdesignsd',
        ariaLabel: 'تابع فلو ديزاين على تيك توك',
      },
      {
        platform: 'linkedin',
        name: 'لينكدإن',
        url: 'https://linkedin.com/company/flowdesignsd',
        status: 'active',
        handleDisplay: 'flowdesignsd',
        ariaLabel: 'تابع فلو ديزاين على لينكدإن',
      },
      {
        platform: 'facebook',
        name: 'فيسبوك',
        url: 'https://facebook.com/flowdesignsd',
        status: 'active',
        handleDisplay: 'flowdesignsd',
        ariaLabel: 'تابع فلو ديزاين على فيسبوك',
      },
      {
        platform: 'youtube',
        name: 'يوتيوب',
        url: 'https://youtube.com/@flowdesignsd',
        status: 'active',
        handleDisplay: '@flowdesignsd',
        ariaLabel: 'تابع قناة فلو ديزاين على يوتيوب',
      },
      {
        platform: 'threads',
        name: 'Threads',
        status: 'coming_soon',
        handleDisplay: 'قريباً',
        ariaLabel: 'حساب فلو ديزاين على Threads قيد الإنشاء',
      },
      {
        platform: 'snapchat',
        name: 'سناب شات',
        status: 'coming_soon',
        handleDisplay: 'قريباً',
        ariaLabel: 'حساب فلو ديزاين على سناب شات قيد الإنشاء',
      },
      {
        platform: 'whatsapp',
        name: 'واتساب',
        url: 'https://wa.me/966592351040?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D9%81%D9%84%D9%88%20%D8%AF%D9%8A%D8%B2%D8%A7%D9%8A%D9%86%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9%20%D8%AA%D8%B5%D9%85%D9%8A%D9%85%20%D9%88%D8%AA%D9%86%D9%81%D9%8A%D8%B0.',
        status: 'active',
        handleDisplay: '0592351040',
        ariaLabel: 'تواصل مع فلو ديزاين عبر واتساب',
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* 13. الصفحات القانونية المستقلة (الخصوصية + إخلاء المسؤولية)                 */
/* -------------------------------------------------------------------------- */
export const LEGAL_DOCUMENTS: Record<'privacy' | 'disclaimer', LegalDocumentData> = {
  privacy: {
    id: 'privacy',
    title: 'سياسة الخصوصية',
    subtitle: 'كيف تتعامل فلو القابضة (Flow Tech / Flow Design) مع بيانات التواصل والخصوصية',
    lastUpdated: 'ديسمبر 2026',
    intro:
      'نلتزم في فلو القابضة | Flow Holding باحترام خصوصية زوارنا وعملائنا في المملكة العربية السعودية. توضح هذه السياسة كيفية جمع البيانات واستخدامها وحمايتها عند تصفح الموقع أو التواصل معنا عبر واتساب أو الهاتف.',
    sections: [
      {
        heading: '1. البيانات التي قد نجمعها عند التواصل',
        paragraphs: [
          'لا يطلب هذا الموقع إنشاء حساب أو تسجيل دخول أو إدخال بيانات دفع. يتم تزويدنا بالبيانات فقط بمبادرة طوعية منك عند التواصل معنا عبر واتساب أو الهاتف:',
        ],
        bullets: [
          'الاسم الكامل أو اسم المنشأة والصفة الوظيفية (عند تقديمها).',
          'رقم الجوال أو وسيلة التواصل المفضلة.',
          'تفاصيل الطلب أو المشروع مثل الموقع داخل المملكة العربية السعودية، نوع الخدمة (صيانة وتشغيل، توريد قطع غيار، تصميم وتنفيذ)، أو صور الأعطال والمخططات التي تشاركها طوعاً.',
        ],
      },
      {
        heading: '2. الغرض من استخدام البيانات',
        paragraphs: [
          'تُستخدم المعلومات المقدمة حصراً لتحقيق الأغراض المهنية التالية:',
        ],
        bullets: [
          'الرد على الاستفسارات وتقديم العروض الفنية والمالية المخصصة.',
          'تنسيق المعاينات الميدانية وأعمال الصيانة أو الاستشارات التصميمية في المملكة العربية السعودية.',
          'البحث والتحقق من توفر قطع الغيار أو القطع النادرة المطلوبة والتواصل بشأنها.',
          'تحسين جودة الخدمة وتوثيق متطلبات العقود الرسمية بعد الاتفاق.',
        ],
      },
      {
        heading: '3. عدم بيع البيانات أو مشاركتها غير المصرح بها',
        paragraphs: [
          'لا نقوم ببيع أو تأجير أو المتاجرة ببياناتك الشخصية لأي طرف ثالث. قد تتم مشاركة الحد الأدنى اللازم فقط مع شركاء التنفيذ أو الموردين المعتمدين داخل نطاق طلبك وتحت التزام السرية، أو عند وجود متطلب نظامي ملزم في المملكة العربية السعودية.',
        ],
      },
      {
        heading: '4. ملفات تعريف الارتباط والتحليلات',
        paragraphs: [
          'لا يقوم هذا النموذج حالياً بتفعيل ملفات تعريف ارتباط إعلانية أو تتبع سلوكي خارجي داخل المتصفح. في حال تفعيل أدوات تحليل أداء مستقبلية، فستكون بهدف تحسين تجربة التصفح والأداء العام فقط، وسيتم تحديث هذه الصفحة للإفصاح عنها بوضوح.',
          'يرجى ملاحظة أن النقر على روابط المنصات الخارجية (مثل واتساب أو منصات التواصل الاجتماعي) ينقلك إلى خدمات تخضع لسياسات الخصوصية الخاصة بتلك المنصات.',
        ],
      },
      {
        heading: '5. حقوق المستخدم',
        paragraphs: [
          'يحق لك في أي وقت طلب الاطلاع على البيانات التي شاركتها معنا، أو تصحيحها، أو طلب حذفها ما لم يوجد التزام تعاقدي أو نظامي يستوجب الاحتفاظ بها.',
        ],
      },
      {
        heading: '6. التواصل بشأن الخصوصية',
        paragraphs: [
          CONTACT_INFO.email
            ? `لأي استفسار أو طلب متعلق بسياسة الخصوصية أو بياناتك، يمكنك التواصل معنا مباشرة في المملكة العربية السعودية عبر واتساب أو الهاتف على الرقم ${CONTACT_INFO.phoneDisplay} أو البريد الإلكتروني ${CONTACT_INFO.email}.`
            : `لأي استفسار أو طلب متعلق بسياسة الخصوصية أو بياناتك، يمكنك التواصل معنا مباشرة في المملكة العربية السعودية عبر واتساب أو الهاتف على الرقم ${CONTACT_INFO.phoneDisplay}.`,
        ],
      },
    ],
  },
  disclaimer: {
    id: 'disclaimer',
    title: 'إخلاء المسؤولية',
    subtitle: 'ضوابط الاستخدام والطبيعة التعريفية للمحتوى والنماذج المعروضة',
    lastUpdated: 'ديسمبر 2026',
    intro:
      'باستخدامك لموقع فلو القابضة | Flow Holding التفاعلي، فإنك تقرّ بالاطلاع على بنود إخلاء المسؤولية التالية والمتعلقة بالمعلومات والصور والعروض الفنية والروابط الخارجية.',
    sections: [
      {
        heading: '1. المحتوى تعريفي فقط',
        paragraphs: [
          'جميع النصوص والوصف التفصيلي للعقد والخدمات في هذا الموقع مقدّمة لأغراض تعريفية وإرشادية عامة حول قدرات فلو تك وفلو ديزاين، ولا تُعد استشارة هندسية ملزمة أو عرضاً تعاقدياً نهائياً أو ضماناً لنتائج محددة قبل المعاينة الفنية الرسمية.',
        ],
      },
      {
        heading: '2. الصور والنماذج التوضيحية',
        paragraphs: [
          'تُعرض الصور المعمارية والهندسية وبطاقات قسم «نماذج قدرات توضيحية» لأغراض التصور البصري وإيضاح أسلوب العمل ومفهوم «تصميم يُصان» فقط، ولا تُمثل بالضرورة مشاريع منفذة موثقة أو نتائج مطابقة حرفياً لكل موقع أو ميزانية.',
        ],
      },
      {
        heading: '3. الأسعار والمواعيد والعروض الرسمية',
        paragraphs: [
          'لا يتضمن الموقع أي أسعار ثابتة أو جداول زمنية ملزمة. تُحدَّد جميع التكاليف والمدد التنفيذية وشروط الضمان ومواعيد التسليم بموجب عرض سعر رسمي مكتوب وعقد معتمد يصدر بعد المعاينة الميدانية ودراسة نطاق العمل الفعلي.',
        ],
      },
      {
        heading: '4. توفر قطع الغيار والقطع النادرة',
        paragraphs: [
          'على الرغم من تخصيص فلو تك لمسار «توريد قطع الغيار وتوريد القطع النادرة»، فإن ذكر هذه الخدمة لا يُشكل ضماناً مسبقاً لتوفر أي قطعة معينة أو مدة شحنها أو سعرها. يخضع كل طلب لفحص الرقم التسلسلي والمواصفات الفنية وتأكيد التوفر الفعلي من الموردين المحليين أو الدوليين.',
        ],
      },
      {
        heading: '5. الروابط الخارجية ومنصات التواصل',
        paragraphs: [
          'يتضمن الموقع روابط خارجية إلى واتساب وحسابات التواصل الاجتماعي النشطة (X، إنستغرام، تيك توك، لينكدإن، فيسبوك، يوتيوب). تُوفَّر هذه الروابط لسهولة الوصول فقط، ولا تتحمل فلو أي مسؤولية عن سياسات الخصوصية أو التوفر الفني أو التغييرات الخاصة بتلك المنصات الخارجية.',
        ],
      },
      {
        heading: '6. حقوق الملكية الفكرية',
        paragraphs: [
          'جميع المحتويات النصية والهيكلة التفاعلية لشجرة النمو والهوية البصرية والعلامات التجارية الخاصة بـ فلو القابضة | Flow Holding وFlow Tech وFlow Design محفوظة لأصحابها. يُحظر نسخ أو إعادة استخدام أي جزء من المحتوى أو التصاميم لأغراض تجارية دون إذن خطي مسبق.',
        ],
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/* 14. الأسئلة الشائعة                                                         */
/* -------------------------------------------------------------------------- */
export const FAQS: FaqItem[] = [
  {
    id: 'faq-difference',
    question: 'ما الفرق بين فلو تك وفلو ديزاين؟ وهل يمكن التعامل مع إحداهما فقط؟',
    answer:
      'نعم، يمكنك التعاقد مع كل شركة بشكل مستقل أو الاستفادة من المنظومة المتكاملة. فلو تك تتولى إدارة المرافق والصيانة الوقائية والطارئة والتشغيل الذكي وتوريد قطع الغيار والقطع النادرة، بينما تتولى فلو ديزاين التصميم الداخلي والتنفيذ والاستشارات والمقاولات والواجهات والمساحات الخضراء والهارد سكيب.',
    relatedCompany: 'فلو القابضة | Flow Holding',
  },
  {
    id: 'faq-design-maintainable',
    question: 'ماذا تقصدون بمفهوم «تصميم يُصان» في فلو ديزاين؟',
    answer:
      'يعني أن كل قرار جمالي يمر باختبار عملي قبل التنفيذ: هل الخامة تتحمل أجواء المملكة العربية السعودية؟ هل يسهل الوصول إلى نقاط التكييف والكهرباء دون تكسير؟ هل قطع الإنارة والإكسسوارات متوفرة مستقبلاً؟ هذا يخفض تكلفة التشغيل لسنوات.',
    relatedCompany: 'فلو ديزاين',
  },
  {
    id: 'faq-rare-parts',
    question: 'هل توفر فلو تك ضماناً مسبقاً لتوفر القطع النادرة؟',
    answer:
      'لا يُعد الإعلان ضماناً مسبقاً لتوفر أي قطعة قبل الفحص، لكننا نراجع الرقم التسلسلي ومواصفات القطعة مع فريقنا الفني ونبحث عنها عبر شبكة موردين محليين ودوليين أو نقترح البديل الهندسي المعتمد ونؤكد التوفر والمدة رسمياً قبل التعميد.',
    relatedCompany: 'فلو تك',
  },
  {
    id: 'faq-riyadh-coverage',
    question: 'هل تشمل الخدمات موقع مشروعي في المملكة العربية السعودية؟',
    answer:
      'نخدم مشاريع في المملكة العربية السعودية عبر فرق ميدانية مجدولة وزيارات معاينة فنية واستشارية. تواصل معنا عبر واتساب مع ذكر الحي ونوع المشروع للتأكد من نطاق موقعك وإمكانية الخدمة.',
    relatedCompany: 'المملكة العربية السعودية',
  },
  {
    id: 'faq-how-to-start',
    question: 'كيف أبدأ وأطلب عرض سعر أو معاينة؟',
    answer:
      'أسرع طريقة هي الضغط على زر واتساب والتواصل على الرقم 0592351040 مع ذكر نوع المشروع (صيانة وتشغيل، توريد قطع غيار، تصميم وتنفيذ، واجهات، أو هارد سكيب) وسيتم توجيهك للمختص المناسب وتقديم عرض رسمي بعد دراسة النطاق.',
    relatedCompany: 'التواصل السريع',
  },
];

/* -------------------------------------------------------------------------- */
/* 15. بيانات التذييل                                                          */
/* -------------------------------------------------------------------------- */
export const FOOTER_COPY = {
  brandBlurb:
    'منظومة سعودية أصلية في المملكة العربية السعودية تجمع بين فلو تك لإدارة المرافق والصيانة والتوريد، وفلو ديزاين للتصميم الداخلي والتنفيذ والواجهات والمساحات الخضراء والهارد سكيب.',
  copyright: `© ${new Date().getFullYear()} فلو القابضة | Flow Holding — جميع الحقوق محفوظة.`,
  disclaimerShort: 'جميع النماذج والصور توضيحية لأغراض العرض التعريفي.',
} as const;

/* -------------------------------------------------------------------------- */
/* 16. قسم «أعمال سابقة» (شريط شعارات رسمية + شارات نصية للجهات بدون شعار)    */
/* ملاحظة: لا تُدرج هذه الأسماء ضمن البيانات المنظمة JSON-LD.                   */
/* -------------------------------------------------------------------------- */
export const PREVIOUS_WORK_COPY = {
  eyebrow: 'المقاولات · الصيانة والتشغيل',
  title: 'أعمال سابقة',
  subtitle: 'أسماء وردت ضمن أعمال سابقة في المقاولات والصيانة والتشغيل.',
  marqueeHint: 'يتوقف الشريط عند التمرير أو اللمس أو التركيز بلوحة المفاتيح.',
  tabs: [
    { id: 'all' as const, label: 'الكل' },
    { id: 'contracting' as const, label: 'المقاولات' },
    { id: 'maintenance' as const, label: 'الصيانة والتشغيل' },
  ],
} as const;

export const PREVIOUS_WORK_ITEMS: PortfolioItem[] = [
  {
    id: 'pw-01',
    index: '01',
    name: 'رزيق الجدراوي',
    category: 'contracting',
    categoryLabel: 'مقاولات',
    logoUrl: 'https://algedrawy.com/wp-content/uploads/2022/09/logo-3.png',
    logoAlt: 'شعار رزيق الجدراوي الرسمي',
    logoBg: 'light',
    websiteUrl: 'https://algedrawy.com/ar/',
  },
  {
    id: 'pw-02',
    index: '02',
    name: 'روشن — مشروع ريتال المطار',
    category: 'contracting',
    categoryLabel: 'مقاولات',
    logoUrl: 'https://www.roshngroup.com/images/ar-roshan-logo-rebrand.svg',
    logoAlt: 'شعار مجموعة روشن الرسمي',
    logoBg: 'dark',
    websiteUrl: 'https://www.roshngroup.com/ar',
  },
  {
    id: 'pw-03',
    index: '03',
    name: 'شركة الجبر التجارية',
    category: 'maintenance',
    categoryLabel: 'صيانة وتشغيل',
  },
  {
    id: 'pw-04',
    index: '04',
    name: 'كيا الجبر',
    category: 'maintenance',
    categoryLabel: 'صيانة وتشغيل',
    inlineLogoId: 'kia-aljabr',
    logoAlt: 'شعار كيا الجبر الرسمي',
    logoBg: 'dark',
    websiteUrl: 'https://www.kia.com/aljabr/ar/main.html',
  },
  {
    id: 'pw-05',
    index: '05',
    name: 'لينك آند كو',
    category: 'maintenance',
    categoryLabel: 'صيانة وتشغيل',
    logoUrl: 'https://lynkco-sa.com/wp-content/uploads/2023/03/Lynkco_Logo_White-300x43.png',
    logoAlt: 'شعار لينك آند كو الرسمي',
    logoBg: 'dark',
    websiteUrl: 'https://lynkco-sa.com/ar/',
  },
  {
    id: 'pw-06',
    index: '06',
    name: 'JMC الجبر',
    category: 'maintenance',
    categoryLabel: 'صيانة وتشغيل',
    logoUrl: 'https://www.jmcaljabr.com/sites/default/files/logo.svg',
    logoAlt: 'شعار JMC الجبر الرسمي',
    logoBg: 'dark',
    websiteUrl: 'https://www.jmcaljabr.com/',
  },
  {
    id: 'pw-07',
    index: '07',
    name: 'شاورما رغيد',
    category: 'maintenance',
    categoryLabel: 'صيانة وتشغيل',
  },
  {
    id: 'pw-08',
    index: '08',
    name: 'شاورما سقراط الباحة',
    category: 'maintenance',
    categoryLabel: 'صيانة وتشغيل',
  },
];

/* -------------------------------------------------------------------------- */
/* 17. بيانات المسارات المستقلة (بوابة /، فلو تك /flow-tech، فلو ديزاين)     */
/* -------------------------------------------------------------------------- */
export interface RouteMetaInfo {
  path: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  themeColor: string;
}

export const ROUTE_META: Record<AppPageView, RouteMetaInfo> = {
  gateway: {
    path: '/',
    title: 'فلو القابضة | Flow Holding — فلو تك وفلو ديزاين في المملكة العربية السعودية',
    description:
      'اختر مسارك تحت مظلة فلو القابضة في المملكة العربية السعودية: فلو تك للصيانة والتشغيل والمقاولات وتوريد القطع، أو فلو ديزاين للتصميم والتنفيذ والواجهات والمساحات الخارجية.',
    ogImage: '/src/assets/images/hero_riyadh_facade_1798409330558.jpg',
    ogImageAlt: 'واجهة معمارية حديثة في المملكة العربية السعودية تمثل فلو القابضة تك وفلو ديزاين',
    themeColor: '#22102B',
  },
  tech: {
    path: '/flow-tech',
    title: 'فلو تك | Flow Tech — صيانة وتشغيل ومقاولات وتوريد قطع غيار بالمملكة العربية السعودية',
    description:
      'فلو تك في المملكة العربية السعودية: إدارة المرافق، الصيانة الوقائية والطارئة، التشغيل الذكي، المقاولات الفنية، وتوريد قطع الغيار والقطع النادرة مع مساعد إرشادي وطلب عبر واتساب.',
    ogImage: '/src/assets/images/hero_riyadh_facade_1798409330558.jpg',
    ogImageAlt: 'فلو تك للصيانة والتشغيل وإدارة المرافق والمقاولات في المملكة العربية السعودية',
    themeColor: '#0E7C7B',
  },
  design: {
    path: '/flow-design',
    title: 'فلو ديزاين | Flow Design — تصميم داخلي وواجهات ومطابخ ومسابح بالمملكة العربية السعودية',
    description:
      'فلو ديزاين في المملكة العربية السعودية: تصميم داخلي وخارجي، واجهات، لاندسكيب، هاردسكيب، مطابخ، مسابح، حدائق ونوافير بمفهوم «تصميم يُصان» ومعارض ثلاثية الأبعاد توضيحية.',
    ogImage: '/src/assets/images/hero_riyadh_facade_1798409330558.jpg',
    ogImageAlt: 'فلو ديزاين للتصميم الداخلي والواجهات والمساحات الخارجية في المملكة العربية السعودية',
    themeColor: '#B64324',
  },
  privacy: {
    path: '/privacy',
    title: 'سياسة الخصوصية | فلو القابضة | Flow Holding',
    description: 'سياسة الخصوصية لمنصة فلو القابضة | Flow Holding في المملكة العربية السعودية — لا نخزن المحادثات ولا نجمع بيانات شخصية دون موافقتك.',
    ogImage: '/src/assets/images/hero_riyadh_facade_1798409330558.jpg',
    ogImageAlt: 'فلو القابضة | Flow Holding — سياسة الخصوصية',
    themeColor: '#22102B',
  },
  disclaimer: {
    path: '/disclaimer',
    title: 'إخلاء المسؤولية | فلو القابضة | Flow Holding',
    description: 'إخلاء المسؤولية لمنصة فلو القابضة | Flow Holding — جميع الصور والنماذج والمحادثات الإرشادية لأغراض العرض التعريفي.',
    ogImage: '/src/assets/images/hero_riyadh_facade_1798409330558.jpg',
    ogImageAlt: 'فلو القابضة | Flow Holding — إخلاء المسؤولية',
    themeColor: '#22102B',
  },
};

/* -------------------------------------------------------------------------- */
/* 18. خطوات العمل ومنهجية التشغيل في فلو تك (/flow-tech)                    */
/* -------------------------------------------------------------------------- */
export const TECH_WORKFLOW_STEPS = [
  {
    index: '01',
    title: 'استلام الطلب وتحديد النطاق',
    summary: 'تواصل عبر واتساب مع ذكر الحي ونوع العقار ووصف الحاجة (صيانة، تشغيل، مقاولة، أو قطعة غيار).',
  },
  {
    index: '02',
    title: 'معاينة فنية أو مراجعة الرقم التسلسلي',
    summary: 'نفحص الموقع والأنظمة ميدانياً أو نراجع لوحة الجهاز والرقم التسلسلي لتأكيد المواصفات الدقيقة.',
  },
  {
    index: '03',
    title: 'عرض رسمي واضح قبل التنفيذ',
    summary: 'نقدّم نطاق العمل المكتوب والبدائل المعتمدة والمدة المتوقعة بوضوح قبل أي تعميد.',
  },
  {
    index: '04',
    title: 'تنفيذ منظم ومتابعة تشغيلية',
    summary: 'تُنفّذ الأعمال أو التوريد وفق جدول محدد مع توثيق الملاحظات الفنية لتقليل الأعطال المتكررة.',
  },
] as const;

/* -------------------------------------------------------------------------- */
/* 19. معرض «منتجاتنا» لفلو ديزاين (/flow-design) — 8 فئات بتصوّرات 3D       */
/* -------------------------------------------------------------------------- */
export type DesignProductCategoryId =
  | 'interior'
  | 'exterior'
  | 'landscape'
  | 'hardscape'
  | 'kitchens'
  | 'pools'
  | 'gardens'
  | 'fountains';

export interface DesignProductItem {
  id: string;
  title: string;
  style: string;
  description: string;
  imageKey: keyof typeof MEDIA_ASSETS;
  disclosure: string;
}

export interface DesignProductCategory {
  id: DesignProductCategoryId;
  label: string;
  summary: string;
  items: DesignProductItem[];
}

export const DESIGN_PRODUCT_CATEGORIES: DesignProductCategory[] = [
  {
    id: 'interior',
    label: 'تصميم داخلي',
    summary: 'مساحات استقبال ومجالس ومكاتب وضيافة تجمع الدفء البصري بسهولة الصيانة.',
    items: [
      {
        id: 'int-1',
        title: 'ردهة استقبال معاصرة بخامات دافئة',
        style: 'تصميم داخلي · معاصر هادئ',
        description: 'توزيع متوازن بين الخشب الطبيعي والرخام وإضاءة مريحة تُبرز التفاصيل وتسهّل الوصول للصيانة.',
        imageKey: 'designInterior',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
      {
        id: 'int-2',
        title: 'بيئة عمل ومقر شركات هادئ',
        style: 'تصميم داخلي · مكاتب',
        description: 'جدران خشبية مضلعة ومعالجات صوتية ناعمة توفر تركيزاً يومياً ومظهراً مؤسسياً مريحاً.',
        imageKey: 'officeHq',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
      {
        id: 'int-3',
        title: 'بهو ضيافة بأقواس حجرية وإضاءة معلّقة',
        style: 'تصميم داخلي · ضيافة',
        description: 'خامات مختارة تتحمل التشغيل المستمر مع تناغم لوني دافئ يرحّب بالزوار.',
        imageKey: 'hospitalityLounge',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
    ],
  },
  {
    id: 'exterior',
    label: 'تصميم خارجي وواجهات',
    summary: 'واجهات حجرية وزجاجية مصمّمة لتتحمل شمس المملكة العربية السعودية وتحافظ على حضورها المعماري.',
    items: [
      {
        id: 'ext-1',
        title: 'واجهة فيلا سكنية بالحجر النجدي وكاسرات شمس',
        style: 'واجهات · سكني',
        description: 'كتل معمارية نظيفة ومظلات مدروسة لتخفيف الحرارة المباشرة وإبراز المساء بإضاءة دافئة.',
        imageKey: 'villaFacade',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
      {
        id: 'ext-2',
        title: 'واجهة مبنى تجاري بحجر عاجي ولمسات معدنية',
        style: 'واجهات · تجاري',
        description: 'خطوط معاصرة تجمع بين الفخامة المعمارية وسهولة تنظيف وصيانة الواجهة.',
        imageKey: 'heroFacade',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
      {
        id: 'ext-3',
        title: 'مجمع تجاري وبلازا خارجية وقت الغسق',
        style: 'واجهات · بلازا',
        description: 'ممرات واسعة وكاسرات ظل توجه حركة الزوار وتُبرز هوية المكان ليلاً ونهاراً.',
        imageKey: 'commercialPlaza',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
    ],
  },
  {
    id: 'landscape',
    label: 'لاندسكيب',
    summary: 'تنسيق مساحات خضراء بنباتات ملائمة لمناخ المملكة العربية السعودية مع ري وإضاءة خارجية مدروسة.',
    items: [
      {
        id: 'lnd-1',
        title: 'فناء متكامل بالخضرة والممرات الحجرية',
        style: 'لاندسكيب · سكني',
        description: 'أشجار زيتون وأواني طينية مع توزيع إضاءة أرضية يمنح الفناء روحاً هادئة مساءً.',
        imageKey: 'landscapeHardscape',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
      {
        id: 'lnd-2',
        title: 'توزيع نباتات صحراوية وزراعة متدرجة',
        style: 'لاندسكيب · مستدام',
        description: 'اختيار أصناف قليلة الاستهلاك للمياه وتنسيقها حول الجلسات المظللة والممرات.',
        imageKey: 'renderGarden',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
    ],
  },
  {
    id: 'hardscape',
    label: 'هاردسكيب',
    summary: 'أعمال حجرية وصلبة تشمل الممرات والمدرجات والجلسات المدمجة والإضاءة الخطية.',
    items: [
      {
        id: 'hrd-1',
        title: 'تراس هندسي بالحجر الرملي والبازلت الداكن',
        style: 'هاردسكيب · معاصر',
        description: 'جلسة حجرية مدمجة ودرجات بإضاءة خطية مخفية تضبط الإيقاع البصري والحركي للفناء.',
        imageKey: 'renderHardscape',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
      {
        id: 'hrd-2',
        title: 'ممرات حجرية طبيعية مرتبطة بالمبنى',
        style: 'هاردسكيب · خارجي',
        description: 'ربط بصري وعملي بين مداخل الفيلا والحديقة بخامات مقاومة للحرارة والاستخدام.',
        imageKey: 'landscapeHardscape',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
    ],
  },
  {
    id: 'kitchens',
    label: 'مطابخ',
    summary: 'مطابخ عصرية تجمع كفاءة الحركة اليومية مع خامات متينة وتخزين مدروس.',
    items: [
      {
        id: 'kit-1',
        title: 'مطبخ مفتوح بجزيرة ترافرتين وخزائن جوز مضلعة',
        style: 'مطابخ · دافئ معاصر',
        description: 'أسطح حجرية مقاومة للاستخدام اليومي، تخزين رأسي مخفي، وإضاءة مهام دافئة تحت الخزائن.',
        imageKey: 'renderKitchen',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
    ],
  },
  {
    id: 'pools',
    label: 'مسابح',
    summary: 'مسابح وأحواض انعكاس بتكسية حجرية آمنة ومحيط هادئ سهل التشغيل والصيانة.',
    items: [
      {
        id: 'pool-1',
        title: 'مسبح فناء هادئ بتكسية حجرية وأشجار زيتون',
        style: 'مسابح · معاصر',
        description: 'حواف منخفضة آمنة وإضاءة مائية خافتة مع مساحة مخصصة للجلوس والوصول السهل للمضخات.',
        imageKey: 'renderPool',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
    ],
  },
  {
    id: 'gardens',
    label: 'حدائق',
    summary: 'حدائق منزلية مظللة بالبرجولات الخشبية وأحواض نباتية تمنح خصوصية وهدوءاً.',
    items: [
      {
        id: 'grd-1',
        title: 'حديقة منزلية ببرجولة خشبية وجلسة غسق',
        style: 'حدائق · نجدي حديث',
        description: 'ظل معماري مريح مع ممرات حجرية منحنية وإضاءة دافئة تحوّل الفناء لمجلس مسائي.',
        imageKey: 'renderGarden',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
    ],
  },
  {
    id: 'fountains',
    label: 'نوافير',
    summary: 'نوافير وعناصر مائية معمارية تضيف هدوءاً صوتياً وجمالياً للأفنية والمداخل.',
    items: [
      {
        id: 'fnt-1',
        title: 'نافورة حجرية منحوتة بطراز نجدي معاصر',
        style: 'نوافير · فناء رئيسي',
        description: 'حوض ترافرتين متدرج يصب بهدوء فوق حوض بازلتي عاكس مع إضاءة مسائية مخفية.',
        imageKey: 'renderFountain',
        disclosure: 'تصوّر ثلاثي الأبعاد توضيحي',
      },
    ],
  },
];


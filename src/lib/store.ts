import fs from 'fs';
import path from 'path';
import { getDb } from './mongodb';
import {
  InspectionRequest,
  CMSContent,
  SEOSetting,
  AdminUser,
  SiteSettings,
  TrackingSettings,
  ServiceItem,
  ProjectItem,
  ProjectsSettings,
} from './types';

export interface StoreData {
  requests: InspectionRequest[];
  cms: CMSContent;
  seo: SEOSetting[];
  user: AdminUser;
  settings: SiteSettings;
  tracking: TrackingSettings;
  services: ServiceItem[];
  projects: ProjectItem[];
  projectsSettings: ProjectsSettings;
}

const DATA_FILE = path.join(process.cwd(), 'data', 'db.json');

const INITIAL_PROJECTS_SETTINGS: ProjectsSettings = {
  enabled: true, // Master toggle to show/hide the projects section on homepage & nav links
  sectionBadge: 'أعمالنا ومشاريعنا المعتمدة بالرياض',
  sectionTitle: 'سجل حافل بالانضباط التشغيلي في كبرى منشآت العاصمة',
  sectionSubtitle: 'نماذج واقعية من مشاريع إدارة المرافق والصيانة الوقائية والعقود السنوية التي نشرف عليها في الرياض.',
};

const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'prj-101',
    title: 'برج النخبة المكتبي - طريق الملك فهد',
    slug: 'elite-office-tower',
    client: 'شركة أرباح المالية القابضة',
    facilityType: 'برج إداري شاهق (38 طابقاً)',
    location: 'الرياض - حي العليا',
    completionYear: '2025 - مستمر',
    area: 'الرياض',
    imageUrl: '/images/hero-architectural.png',
    category: 'إدارة مرافق وأبراج',
    description: 'عقد تشغيل وصيانة شامل لكافة الأنظمة الكهروميكانيكية ومحطة التكييف المركزي وغرف التحكم الرقمية BMS لبرج استثماري بارز بالعليا.',
    scopeOfWork: [
      'صيانة وقائية لمبردات التكييف المركزي Chillers بطاقة 2400 طن',
      'فحص وموازنة اللوحات الكهربائية الرئيسية ومولدات الطوارئ الاحتياطية',
      'إشراف هندسي مقيم على مدار الساعة مع لوحة تذاكر رقمية لمدير المبنى',
      'صيانة شبكات الإنذار ومكافحة الحريق واعتماد شهادات الدفاع المدني',
    ],
    metrics: [
      { label: 'نطاق الخدمة', value: 'الرياض' },
      { label: 'استجابة الطوارئ', value: '15-30 دقيقة' },
      { label: 'ضمان الصيانة', value: '14 يومًا' },
    ],
    featured: false,
    active: false,
  },
  {
    id: 'prj-102',
    title: 'مستشفى الحياة التخصصي لجراحة اليوم الواحد',
    slug: 'hayat-specialized-hospital',
    client: 'مجموعة الرعاية المتقدمة الطبية',
    facilityType: 'مجمع طبي ومستشفى تخصصي',
    location: 'الرياض - طريق التخصصي',
    completionYear: '2024 - مستمر',
    area: 'الرياض',
    imageUrl: '/images/specialized-hospital-riyadh.jpg',
    category: 'مراكز طبية ومستشفيات',
    description: 'تشغيل وصيانة استباقية صارمة للبيئات المعقمة وغرف العمليات ومحطة الغازات الطبية ومحطة تنقية الهواء التخصصية.',
    scopeOfWork: [
      'بروتوكولات فحص بيئي دوري لفلاتر HEPA وغرف العمليات المعقمة',
      'تشغيل محطات ضخ الغازات الطبية مع نظام إنذار فوري مزدوج',
      'مراقبة لحظية لدرجات الحرارة ونسب الرطوبة عبر حساسات إنترنت الأشياء',
      'عقد توريد إطاري فوري لقطع الغيار والمستهلكات الطبية المعتمدة',
    ],
    metrics: [
      { label: 'نطاق الخدمة', value: 'الرياض' },
      { label: 'استجابة الطوارئ', value: '15-30 دقيقة' },
      { label: 'معاينة أولية', value: 'مجانية' },
    ],
    featured: false,
    active: false,
  },
  {
    id: 'prj-103',
    title: 'مركز لوجستيات العاصمة للمستودعات المبردة',
    slug: 'capital-logistics-hub',
    client: 'الشركة الوطنية للمخازن وسلاسل الإمداد',
    facilityType: 'مستودعات لوجستية وتبريد مركزي',
    location: 'الرياض - المدينة الصناعية الثانية',
    completionYear: '2025 - مستمر',
    area: 'الرياض',
    imageUrl: '/images/spare-parts-supply.jpg',
    category: 'مستودعات ومراكز لوجستية',
    description: 'إدارة تشغيلية وصيانة دورية لمحطات التبريد العملاقة الخاصة بالسلع الغذائية والدوائية الحساسة وأنظمة الإطفاء المبكر.',
    scopeOfWork: [
      'صيانة دورية لضواغط التبريد الصناعي ومكثفات الأمونيا والفريون',
      'فحص وصيانة أبواب الشحن الهيدروليكية ومنصات التفريغ السريع',
      'صيانة شبكات إطفاء الرغوة التلقائية والمضخات الديزل الاحتياطية',
      'مراقبة درجات الحرارة على مدار الساعة لمنع أي هدر في المخزون',
    ],
    metrics: [
      { label: 'نطاق الخدمة', value: 'الرياض' },
      { label: 'استجابة الطوارئ', value: '15-30 دقيقة' },
      { label: 'تقارير فحص دورية', value: 'أسبوعياً' },
    ],
    featured: false,
    active: false,
  },
  {
    id: 'prj-104',
    title: 'مجمع واحة التعليم الأكاديمي',
    slug: 'oasis-education-campus',
    client: 'شركة المعارف الأهلية للتعليم',
    facilityType: 'صرح تعليمي ومباني جامعية',
    location: 'الرياض - حي النخيل',
    completionYear: '2024 - مستمر',
    area: 'الرياض',
    imageUrl: '/images/engineers-team.png',
    category: 'مجمعات تعليمية',
    description: 'تشغيل وصيانة وقائية متكاملة لـ 6 مبانٍ مدرسية وقاعات محاضرات ومختبرات علمية مع جداول صيانة موسمية ذكية.',
    scopeOfWork: [
      'صيانة أنظمة التكييف والتهوية المدرسية خلال الإجازات والعطلات',
      'إشراف وقائي على لوحات التوزيع وقواطع الحماية ومخارج الطوارئ',
      'صيانة شبكات المياه ومعالجة الخزانات وفحص جودة مياه الشرب',
      'تجهيز الملاعب والأنشطة الرياضية بأنظمة الإنارة الاحترافية',
    ],
    metrics: [
      { label: 'نطاق الخدمة', value: 'الرياض' },
      { label: 'ضمان الصيانة', value: '14 يومًا' },
      { label: 'حوادث توقف', value: '0' },
    ],
    featured: false,
    active: false,
  },
];

const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'الصيانة الدورية والوقائية المتكاملة',
    slug: 'preventive-maintenance',
    badge: 'PPM معتمد',
    icon: 'Wrench',
    imageUrl: '/images/engineers-team.png',
    shortDesc: 'جداول فحص هندسية مسبقة وحماية استباقية للأصول الحيوية والأنظمة الكهروميكانيكية على مدار العام.',
    fullDesc: 'برامج فحص مسبقة مجدولة بدقة بالغة وفق معايير التصنيع والأكواد السعودية الرسمية لضمان رفع الكفاءة ومنع التوقف المفاجئ للمعدات الحرجة كالتكييف المركزي والمضخات واللوحات الكهربائية.',
    category: 'صيانة وقائية',
    order: 1,
    features: [
      'فحص واختبار مبردات التكييف المركزي (Chillers) ووحدات مناولة الهواء',
      'التصوير الحراري بالأشعة تحت الحمراء للوحات الكهربائية والمحولات',
      'صيانة دورية لمحطات ضخ المياه وأنظمة الصرف والمولدات الاحتياطية',
      'فحص واختبار شبكات الإنذار ومكافحة الحريق وتصديق شهادات الدفاع المدني',
    ],
  },
  {
    id: 'srv-2',
    title: 'إدارة المرافق والتشغيل الشامل',
    slug: 'facility-management',
    badge: 'تشغيل متكامل 24/7',
    icon: 'Building2',
    imageUrl: '/images/saudi-facilities.png',
    shortDesc: 'إشراف تشغيلي كامل، مراقبة كفاءة استهلاك الطاقة، وإدارة أنظمة الأبنية الذكية BMS.',
    fullDesc: 'توفير فرق هندسية مقيمة أو متنقلة لإدارة الأصول والمرافق الإدارية والطبية واللوجستية بأعلى درجات الانضباط، مع تقارير شهرية ومراقبة حية للطاقة والمرافق.',
    category: 'إدارة مرافق',
    order: 2,
    features: [
      'تسكين طواقم هندسية وفنية مقيمة في منشأة العميل بالرياض',
      'إدارة غرف التحكم وأنظمة إدارة المباني الذكية (BMS)',
      'برامج خفض استهلاك الطاقة وترشيد تكاليف التشغيل',
      'مكتب مساعدة وخدمة عملاء على مدار الساعة لاستقبال البلاغات',
    ],
  },
  {
    id: 'srv-3',
    title: 'سلاسل التوريد وقطع الغيار المعتمدة',
    slug: 'parts-supply',
    badge: 'وكلاء معتمدون',
    icon: 'Boxes',
    imageUrl: '/images/spare-parts-supply.jpg',
    shortDesc: 'سلاسل إمداد سريعة وقطع غيار أصلية موثقة بضمان المصنع المعتمد لمنع انقطاع الأعمال.',
    fullDesc: 'تأمين قطع الغيار الأصلية والمستهلكات الفنية لأنظمة التكييف والكهرباء والسباكة والسلامة عبر شراكات حصرية مع كبرى المصانع والوكلاء داخل المملكة مع ضمان رسمي.',
    category: 'توريد وقطع غيار',
    order: 3,
    features: [
      'قطع غيار أصلية ومطابقة لمواصفات الهيئة السعودية للمواصفات SASO',
      'توفير مخزون طوارئ فوري داخل موقع المنشأة بالرياض',
      'ضمان القطع حسب شروط المصنع واتفاق التوريد',
      'أسعار تفضيلية وعقود توريد إطارية سنوية للمنشآت الكبرى',
    ],
  },
  {
    id: 'srv-4',
    title: 'المشاريع الكهروميكانيكية والتنفيذ التخصصي',
    slug: 'specialized-projects',
    badge: 'MEP تخصصي',
    icon: 'Layers',
    imageUrl: '/images/hero-architectural.png',
    shortDesc: 'تجديد وترميم المقرات وتحديث غرف الخوادم والعزل المائي والحراري المعتمد.',
    fullDesc: 'تنفيذ أعمال الإحلال والتجديد ورفع الكفاءة للمباني القائمة والأبراج والمستشفيات، بما في ذلك تعديل شبكات التكييف وتحديث محطات التحويل والعزل الإنشائي.',
    category: 'مشاريع تخصصية',
    order: 4,
    features: [
      'إحلال وتطوير أنظمة التكييف المركزي ووحدات الـ VRV الحديثة',
      'تجهيز غرف الخوادم ومراكز البيانات (Data Centers) بأنظمة التبريد الدقيق',
      'أعمال العزل المائي والحراري المعتمدة لأسطح وخزانات المباني',
      'إشراف هندسي معتمد وتسليم مطابق للمواصفات القياسية السعودية',
    ],
  },
];

const INITIAL_SETTINGS: SiteSettings = {
  brandName: 'فلو تيك | Flow Tech',
  brandTagline: 'صيانة وتشغيل وإدارة مرافق في الرياض',
  logoUrl: '/images/logo.png',
  phone: '056 851 4702',
  hotline: '0568514702',
  whatsapp: '+966568514702',
  email: 'ahmed@flow-sd.com',
  address: 'طريق الملك فهد، حي العليا، برج الأعمال المركزي',
  city: 'الرياض',
  branchName: 'المقر الرئيسي (الرياض)',
  commercialReg: '1010892400',
  workingHours: 'غرفة العمليات المركزية 24/7 على مدار الساعة',
  socialLinks: {
    twitter: 'https://x.com/flowtechsd',
    linkedin: 'https://www.linkedin.com/company/flowtechsd',
    instagram: 'https://www.instagram.com/flowtechsd',
    whatsapp: 'https://wa.me/966568514702',
    youtube: 'https://www.youtube.com/@flowtechsd',
    facebook: 'https://www.facebook.com/flowtechsd',
    tiktok: 'https://www.tiktok.com/@flowtechsd',
    snapchat: 'https://www.snapchat.com/add/flowtechsd',
  },
  images: {
    heroBackground: '/images/hero-architectural.png',
    heroSlides: ['/images/hero-architectural.png'],
    engineersPhoto: '/images/engineers-team.png',
    boardroomPhoto: '/images/executive-boardroom.png',
    facilitiesPhoto: '/images/saudi-facilities.png',
    logoImage: '/images/logo.png',
  },
};

const INITIAL_TRACKING: TrackingSettings = {
  gtmId: '',
  ga4Id: '',
  metaPixelId: '',
  tiktokPixelId: '',
  twitterPixelId: '',
  snapchatPixelId: '',
  googleSiteVerification: '',
  bingSiteVerification: '',
  customHeadScripts: '',
  customBodyScripts: '',
};

const INITIAL_CMS: CMSContent = {
  home: {
    heroBadge: 'حلول تشغيلية متكاملة للمنشآت في المملكة',
    heroTitle: 'حلول تشغيلية تعمل معك بدقة.',
    heroSubtitle: 'خدمات الصيانة الوقائية والطارئة، إدارة المرافق والتشغيل الذكي، وتوريد قطع الغيار وتنفيذ المشاريع التخصصية بكفاءة هندسية وموثوقية رقمية تواكب رؤية 2030.',
    heroCtaText: 'اطلب معاينة ميدانية مجانية',
    activeFacilities: 'الرياض',
    uptimeSla: '15-30',
    certifiedEngineers: '14 يومًا',
    responseTime: '15 - 30 دقيقة',
    guaranteeText: 'ضمان 14 يومًا على أعمال الصيانة المنفذة',
    emergencyHotline: '056 851 4702',
  },
  about: {
    heroBadge: 'ريادة تشغيلية في قلب العاصمة الرياض',
    title: 'نحن فلو تيك.. معيار الانضباط التشغيلي والهندسي للمرافق بالمملكة',
    subtitle: 'انطلقنا برؤية هندسية واضحة تهدف لإنهاء عصر الأعطال المفاجئة والتكاليف غير المبررة في المنشآت الحيوية بالمملكة العربية السعودية.',
    vision: 'أن نكون الشريك التشغيلي الأول والأكثر موثوقية للأبراج والمجمعات والمنشآت الحيوية في المملكة بحلول 2030.',
    mission: 'تمكين مديري المنشآت من إدارة وتشغيل أصولهم بكفاءة قصوى وخفض تكاليف الصيانة عبر كوادر وطنية معتمدة وحلول تقنية استباقية.',
    foundedYear: '2019',
    managedSqmMeters: 'الرياض',
    engineersCount: '14 يومًا',
    commitments: [
      {
        title: 'الشفافية الهندسية المطلقة',
        desc: 'لا وجود لتكاليف خفية؛ تقارير فحص رقمية توثق حالة كل قطعة غيار وكل أمر عمل بالصور وبيانات الاستهلاك.',
      },
      {
        title: 'التزام قانوني بـ SLA',
        desc: 'اتفاقيات مستوى خدمة محددة بالساعة والدقيقة تخضع للمساءلة ومربوطة بمؤشرات أداء قابلة للقياس المباشر.',
      },
      {
        title: 'كوادر معتمدة وتراخيص رسمية',
        desc: 'طواقم هندسية مسجلة بالهيئة السعودية للمهندسين وحاصلة على تراخيص السلامة والأكواد الإنشائية المعتمدة.',
      },
    ],
  },
  howWeWork: {
    heroBadge: 'رحلة العمل والتشغيل الفني المعتمد',
    heroTitle: 'من الفحص الميداني إلى الضمان المعتمد.. مراحل عمل واضحة تضمن انضباط منشأتك',
    heroSubtitle: 'نقدّم نموذجاً تشغيلياً وهندسياً متكاملاً يتجاوز مجرد التدخل عند الأعطال إلى الحماية الاستباقية لكافة أصولك الحيوية ومرافقك الاستراتيجية بالمملكة.',
    stats: {
      slaRate: '15-30 دقيقة',
      facilitiesCount: 'الرياض',
      certifiedEngineers: '14 يومًا',
      satisfactionRate: 'معاينة مجانية',
    },
    phases: [
      {
        id: 1,
        title: 'المسح والتدقيق الهندسي الأولي',
        subtitle: 'فحص شامل لكافة الأصول والمعدات الحيوية',
        description: 'ينطلق فريقنا الهندسي المتخصص لإجراء مسح ميداني شامل وحصر دقيق لكافة الأنظمة الميكانيكية والكهربائية (MEP) وشبكات الحريق ومحطات التكييف لتحديد الحالة الفنية بدقة.',
        slaDays: 'معاينة أولية مجانية',
        icon: 'search_insights',
        deliverables: [
          'تقرير الفحص الفني الأولي وحالة المعدات',
          'سجل حصر الأصول الاستراتيجية وحالتها التشغيلية',
          'مصفوفة تقييم المخاطر وتوصيات التدخل العاجل',
        ],
      },
      {
        id: 2,
        title: 'تصميم خطة الصيانة واتفاقية مستوى الخدمة (SLA)',
        subtitle: 'صياغة مؤشرات الأداء وجداول الصيانة الوقائية',
        description: 'بناء خطة وقائية مخصصة لطبيعة منشأتك وجداول دورية تضمن استمرارية العمل بدون توقف، مع اعتماد اتفاقية مستوى خدمة ملزمة تحدد زمن الاستجابة بدقة بالغة.',
        slaDays: 'حسب نطاق المنشأة',
        icon: 'contract_edit',
        deliverables: [
          'جدول الصيانة الدورية المعتمد (PPM Schedule)',
          'اتفاقية مستوى الخدمة الموقعة والملزمة قانونياً',
          'خطة إدارة الطوارئ وسلاسل الاستجابة السريعة',
        ],
      },
      {
        id: 3,
        title: 'الانتشار الميداني وتهيئة الأنظمة الرقمية',
        subtitle: 'تجهيز الطواقم وربط الحساسات ومنصة المراقبة',
        description: 'تسكين الطواقم الهندسية والفنية المعتمدة في الموقع وربط أصول المنشأة بالمنظومة السحابية لمراقبة الأداء وإصدار أوامر العمل الرقمية تلقائياً.',
        slaDays: 'بعد اعتماد نطاق العمل',
        icon: 'hub',
        deliverables: [
          'تفعيل لوحة المراقبة الرقمية لمدير المنشأة',
          'تزويد الموقع بمخزون قطع الغيار الاستهلاكية السريعة',
          'تدريب فريق العميل على تطبيق التذاكر المباشر',
        ],
      },
      {
        id: 4,
        title: 'المراقبة اللحظية والاستجابة الوقائية',
        subtitle: 'تشغيل متواصل وغرفة عمليات مركزية 24/7',
        description: 'متابعة مستمرة لدرجات الحرارة وضغوط المضخات والأحمال الكهربائية مع التدخل الاستباقي قبل وقوع الأعطال لضمان عدم توقف العمليات إطلاقاً.',
        slaDays: 'مراقبة متصلة على مدار الساعة',
        icon: 'query_stats',
        deliverables: [
          'استجابة طارئة خلال 15 - 30 دقيقة للأعطال الحرجة',
          'تنفيذ دورات الفحص الوقائي الأسبوعية والشهرية',
          'لوحات مؤشرات قياسية حية لمديري العمليات',
        ],
      },
      {
        id: 5,
        title: 'التدقيق المستمر والضمان التشغيلي المعتمد',
        subtitle: 'تقارير أداء دورية وتحديث استراتيجي للأصول',
        description: 'تقديم تقارير شفافة تتضمن تحليلات استهلاك الطاقة وكفاءة المعدات ومعدل تحقيق مؤشرات الـ SLA مع تقديم ضمان فني معتمد على كافة أعمال الصيانة وقطع الغيار.',
        slaDays: 'تقارير شهرية ومراجعة ربع سنوية',
        icon: 'verified',
        deliverables: [
          'تقرير شهري تنفيذي لنسب الإنجاز وخفض التكاليف',
          'شهادات الضمان المعتمد على قطع الغيار والأعمال',
          'خطة ترقية مستمرة وعمر أطول للأصول الحيوية',
        ],
      },
    ],
  },
  sectors: {
    heroBadge: 'حلول مصممة لطبيعة كل قطاع',
    heroTitle: 'خبرة قطاعية متخصصة تضمن امتثال منشأتك لأعلى المعايير',
    heroSubtitle: 'سواء كانت منشأتك برجاً إدارياً شاهقاً، مستشفى تخصصياً، مركزاً لوجستياً مبرداً، أو مجمعاً تعليمياً، نملك الخبرة والمعرفة التامة بالاشتراطات الهندسية الخاصة بكل بيئة عمل.',
    items: [
      {
        id: 'office-towers',
        title: 'الأبراج والمجمعات الإدارية الشاهقة',
        desc: 'إدارة متكاملة لأنظمة الـ HVAC العملاقة ومصاعد السرعة الفائقة وموازنة الأحمال الكهربائية لآلاف الموظفين.',
        icon: 'Building2',
        stats: '25+ برج مكتبي بالرياض',
      },
      {
        id: 'healthcare',
        title: 'المستشفيات والمراكز الطبية التخصصية',
        desc: 'بروتوكولات فحص معقمة لغرف العمليات وضواغط الغازات الطبية ومولدات الطاقة الاحتياطية بدون تأخير ثانية واحدة.',
        icon: 'Activity',
        stats: '14 منشأة طبية معتمدة',
      },
      {
        id: 'logistics',
        title: 'المستودعات اللوجستية ومراكز التبريد',
        desc: 'صيانة وقائية دقيقة لمحطات التبريد العملاقة وأبواب الشحن الهيدروليكية وأنظمة إطفاء الرغوة التلقائية.',
        icon: 'Boxes',
        stats: '400,000+ م² مستودعات',
      },
      {
        id: 'education',
        title: 'المجمعات التعليمية والجامعات',
        desc: 'تشغيل آمن للمباني الأكاديمية والمختبرات والملاعب الرياضية مع جداول صيانة موسمية لا تعطل العملية الدراسية.',
        icon: 'GraduationCap',
        stats: '18 مجمع تعليمي',
      },
    ],
  },
};

const INITIAL_SEO: SEOSetting[] = [
  {
    path: '/',
    pageName: 'الصفحة الرئيسية',
    metaTitle: 'فلو تيك | الشريك التشغيلي الموثوق لإدارة الأصول والمرافق بالرياض',
    metaDescription: 'شركة سعودية رائدة في تقديم حلول الصيانة الوقائية وإدارة المرافق المتكاملة والمشاريع الكهروميكانيكية وفق أعلى المعايير الهندسية ورؤية 2030.',
    keywords: 'إدارة مرافق, صيانة وقائية, صيانة أبراج, شركات صيانة بالرياض, فلو تيك, تشغيل منشآت, عقود صيانة سنوية, صيانة وتشغيل, التوريد, توريد قطع الغيار, توريد القطع النادرة, مقاولات, تصميم وتنفيذ, استشارات, واجهات, مساحات خضراء, هارد سكيب',
    canonicalUrl: 'https://www.flow-sd.com/',
    ogImage: '/images/hero-architectural.png',
    robots: 'index, follow',
  },
  {
    path: '/about',
    pageName: 'من نحن ورؤيتنا',
    metaTitle: 'عن فلو تيك | ريادة سعودية في الحلول التشغيلية والهندسة الميدانية بالرياض',
    metaDescription: 'تعرف على تاريخ ورؤية فلو تيك في الارتقاء بقطاع إدارة الأصول العقارية والمرافق الحيوية في المملكة العربية السعودية.',
    keywords: 'عن فلو تيك, رؤية 2030, هندسة تشغيل, فريق هندسي سعودي, الرياض, صيانة وتشغيل, التوريد, توريد قطع الغيار, توريد القطع النادرة, مقاولات, تصميم وتنفيذ, استشارات, واجهات, مساحات خضراء, هارد سكيب',
    canonicalUrl: 'https://www.flow-sd.com/about',
    ogImage: '/images/engineers-team.png',
    robots: 'index, follow',
  },
  {
    path: '/services',
    pageName: 'الخدمات الهندسية',
    metaTitle: 'خدمات فلو تيك | الصيانة الوقائية وإدارة المرافق والمشاريع الكهروميكانيكية',
    metaDescription: 'استكشف خدماتنا التخصصية الأربع: الصيانة الدورية والوقائية، إدارة المرافق والتشغيل، التوريد وقطع الغيار، والمشاريع التخصصية.',
    keywords: 'صيانة تكييف مركزي, شبكات مكافحة حريق, محطات ضخ, قطع غيار معتمدة, الرياض, صيانة وتشغيل, التوريد, توريد قطع الغيار, توريد القطع النادرة, مقاولات, تصميم وتنفيذ, استشارات, واجهات, مساحات خضراء, هارد سكيب',
    canonicalUrl: 'https://www.flow-sd.com/services',
    ogImage: '/images/hero-architectural.png',
    robots: 'index, follow',
  },
  {
    path: '/sectors',
    pageName: 'القطاعات المتخصصة',
    metaTitle: 'القطاعات المخدومة | حلول هندسية للأبراج، المستشفيات، والمستودعات بالرياض',
    metaDescription: 'نقدم حلولاً مخصصة لقطاعات الأبراج الإدارية، المستشفيات والعيادات الطبية، المنشآت اللوجستية، المجمعات التعليمية والتجارية.',
    keywords: 'صيانة مستشفيات, إدارة مرافق أبراج, تشغيل مستودعات لوجستية, الرياض, صيانة وتشغيل, التوريد, توريد قطع الغيار, توريد القطع النادرة, مقاولات, تصميم وتنفيذ, استشارات, واجهات, مساحات خضراء, هارد سكيب',
    canonicalUrl: 'https://www.flow-sd.com/sectors',
    ogImage: '/images/saudi-facilities.png',
    robots: 'index, follow',
  },
  {
    path: '/projects',
    pageName: 'أعمالنا ومشاريعنا',
    metaTitle: 'أعمالنا ومشاريعنا المعتمدة بالرياض | سجل فلو تيك التشغيلي الميداني',
    metaDescription: 'استعرض سجل مشاريع وعقود فلو تيك في تشغيل وصيانة الأبراج والمستشفيات والمراكز اللوجستية بالعاصمة الرياض.',
    keywords: 'مشاريع فلو تيك, أعمال صيانة الرياض, عقود تشغيل أبراج, مشاريع كهروميكانيك, صيانة وتشغيل, التوريد, توريد قطع الغيار, توريد القطع النادرة, مقاولات, تصميم وتنفيذ, استشارات, واجهات, مساحات خضراء, هارد سكيب',
    canonicalUrl: 'https://www.flow-sd.com/projects',
    ogImage: '/images/hero-architectural.png',
    robots: 'index, follow',
  },
  {
    path: '/how-we-work',
    pageName: 'كيف نعمل (مراحل التشغيل)',
    metaTitle: 'كيف نعمل | دورة العمليات الهندسية المعتمدة في 5 مراحل دقيقة',
    metaDescription: 'رحلة تبدأ من الفحص الميداني والتدقيق الهندسي حتى الضمان المعتمد والمراقبة المركزية المستمرة لمنشأتك بالرياض.',
    keywords: 'مراحل الصيانة, تدقيق هندسي, اتفاقية مستوى الخدمة SLA, مراقبة حية, صيانة وتشغيل, التوريد, توريد قطع الغيار, توريد القطع النادرة, مقاولات, تصميم وتنفيذ, استشارات, واجهات, مساحات خضراء, هارد سكيب',
    canonicalUrl: 'https://www.flow-sd.com/how-we-work',
    ogImage: '/images/executive-boardroom.png',
    robots: 'index, follow',
  },
  {
    path: '/contact',
    pageName: 'طلب معاينة وتواصل',
    metaTitle: 'طلب معاينة هندسية مجانية | مهندسو فلو تيك في خدمتك بالرياض',
    metaDescription: 'احجز زيارة فحص هندسي مجانية لمنشأتك، أو تواصل مباشرة مع غرفة العمليات المركزية ومكتب الدعم الهندسي على مدار الساعة.',
    keywords: 'طلب معاينة, حجز فحص منشأة, رقم فلو تيك, هاتف طوارئ الصيانة بالرياض, صيانة وتشغيل, التوريد, توريد قطع الغيار, توريد القطع النادرة, مقاولات, تصميم وتنفيذ, استشارات, واجهات, مساحات خضراء, هارد سكيب',
    canonicalUrl: 'https://www.flow-sd.com/contact',
    ogImage: '/images/hero-architectural.png',
    robots: 'index, follow',
  },
];

const INITIAL_DATA: StoreData = {
  requests: [
    {
      id: "REQ-2026-104",
      facilityName: "برج التميز الذكي - إدارة المرافق المتكاملة",
      clientName: "م. سعد بن فهد القحطاني",
      company: "شركة آفاق للاستثمار والتطوير العقاري",
      phone: "+966 50 123 4567",
      email: "s.qahtani@afaq-sa.com",
      facilityType: "مجمع مكتبي / برج إداري شاهق",
      city: "الرياض - حي العليا",
      area: "42,000 م²",
      preferredDate: "2026-11-25",
      notes: "طلب فحص شامل لأنظمة التكييف المركزي HVAC ومحطة الضخ وغرف التحكم BMS.",
      status: "new",
      createdAt: "2026-11-20T10:15:00Z",
      assignedEngineer: "م. فهد العنزي - كبير مهندسي التشغيل",
      estimatedCost: "240,000 ر.س / سنوياً",
      priority: "high"
    },
    {
      id: "REQ-2026-103",
      facilityName: "مستشفى السلامة التخصصي",
      clientName: "د. عبد الرحمن الشهري",
      company: "مجموعة الرعاية الطبية المتقدمة",
      phone: "+966 55 987 6543",
      email: "a.shehri@alsalamah.med.sa",
      facilityType: "مركز طبي ومستشفى تخصصي",
      city: "الرياض - طريق الملك عبد العزيز",
      area: "28,500 م²",
      preferredDate: "2026-11-26",
      notes: "مراجعة أنظمة تنقية الهواء وغرف العمليات ومولدات الطوارئ الاحتياطية.",
      status: "contacted",
      createdAt: "2026-11-19T14:30:00Z",
      assignedEngineer: "م. عمر السالم - مهندس كهروميكانيك",
      estimatedCost: "380,000 ر.س / سنوياً",
      priority: "high"
    },
    {
      id: "REQ-2026-102",
      facilityName: "مركز واحة الأعمال اللوجستي",
      clientName: "أ. سلطان المطيري",
      company: "شركة المخازن الذكية للمستودعات",
      phone: "+966 54 321 0987",
      email: "sultan@oasis-logistics.sa",
      facilityType: "مستودعات لوجستية وتبريد مركزي",
      city: "الرياض - المنطقة الصناعية الثانية",
      area: "65,000 م²",
      preferredDate: "2026-11-28",
      notes: "طلب صيانة وقائية لأنظمة الإنذار ومكافحة الحريق وأبواب الشحن الهيدروليكية.",
      status: "inspected",
      createdAt: "2026-11-18T09:00:00Z",
      assignedEngineer: "م. تركي الغامدي - مهندس سلامة وتشغيل",
      estimatedCost: "195,000 ر.س / سنوياً",
      priority: "medium"
    },
    {
      id: "REQ-2026-101",
      facilityName: "مجمع النخيل التعليمي",
      clientName: "د. منيرة آل الشيخ",
      company: "شركة المناهج الأهلية للتعليم",
      phone: "+966 56 654 3210",
      email: "m.alshaikh@nakheel-edu.sa",
      facilityType: "صرح تعليمي ومباني أكاديمية",
      city: "الرياض - حي النخيل",
      area: "31,000 م²",
      preferredDate: "2026-12-01",
      notes: "عقد تشغيل وصيانة شامل لكامل المباني المدرسية والمختبرات وملاعب الأنشطة.",
      status: "proposal_sent",
      createdAt: "2026-11-17T11:45:00Z",
      assignedEngineer: "م. خالد المنصور - مهندس مرافق أول",
      estimatedCost: "310,000 ر.س / سنوياً",
      priority: "normal"
    },
    {
      id: "REQ-2026-100",
      facilityName: "أبراج الكورنيش الفندقية",
      clientName: "أ. ياسر الغامدي",
      company: "مجموعة ضيافة الخليج",
      phone: "+966 53 789 0123",
      email: "yasser@gulfhospitality.sa",
      facilityType: "منشأة فندقية وضيافة",
      city: "الرياض - طريق التخصصي",
      area: "54,000 م²",
      preferredDate: "2026-11-22",
      notes: "اتفاقية صيانة شاملة مع التزام SLA لا يتجاوز 15 دقيقة للأعطال الحرجة.",
      status: "contracted",
      createdAt: "2026-11-15T16:20:00Z",
      assignedEngineer: "م. حسام التميمي - مدير عقود التشغيل",
      estimatedCost: "520,000 ر.س / سنوياً",
      priority: "high"
    }
  ],
  cms: INITIAL_CMS,
  seo: INITIAL_SEO,
  user: {
    id: "usr_01",
    name: "م. عبد العزيز السديري",
    email: "admin@flowtech.sa",
    phone: "+966 55 491 8820",
    jobTitle: "مدير العمليات والتشغيل المركزي",
    avatar: "/images/engineers-team.png",
    role: "المدير التنفيذي للعمليات (Chief Operations Officer)",
    department: "قطاع الهندسة وإدارة المرافق - فرع الرياض",
    permissions: [
      "إدارة طلبات المعاينة الميدانية",
      "تعديل ونشر محتوى الموقع والمراحل",
      "إدارة إعدادات محركات البحث (SEO)",
      "إدارة أكواد التتبع والبكسل والتحليلات",
      "إدارة الخدمات والصور وبيانات التواصل",
      "إدارة وتفعيل قسم وصفحة أعمالنا والمشاريع",
      "اعتماد وتحديث اتفاقيات مستوى الخدمة (SLA)",
      "عرض التحليلات التشغيلية ومؤشرات الأداء"
    ]
  },
  settings: INITIAL_SETTINGS,
  tracking: INITIAL_TRACKING,
  services: INITIAL_SERVICES,
  projects: INITIAL_PROJECTS,
  projectsSettings: INITIAL_PROJECTS_SETTINGS,
};

export function safeWriteFile(filePath: string, content: string): boolean {
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, content, 'utf-8');
    return true;
  } catch (err) {
    // Gracefully handle read-only file systems (e.g. Vercel serverless functions)
    return false;
  }
}

function ensureDataFile(): void {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      safeWriteFile(DATA_FILE, JSON.stringify(INITIAL_DATA, null, 2));
    }
  } catch (e) {
    // Ignore read-only errors
  }
}

export function getStore(): StoreData {
  ensureDataFile();
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const data = JSON.parse(raw);

      // Auto-migrate missing top-level keys
      let modified = false;
      if (!data.settings) {
        data.settings = INITIAL_SETTINGS;
        modified = true;
      }
      if (!data.settings.images?.heroSlides || !Array.isArray(data.settings.images.heroSlides)) {
        data.settings.images = {
          ...data.settings.images,
          heroSlides: INITIAL_SETTINGS.images.heroSlides,
        };
        modified = true;
      }
      if (!data.tracking) {
        data.tracking = INITIAL_TRACKING;
        modified = true;
      }
      if (!data.projects || !Array.isArray(data.projects)) {
        data.projects = INITIAL_PROJECTS;
        modified = true;
      }
      if (!data.projectsSettings) {
        data.projectsSettings = INITIAL_PROJECTS_SETTINGS;
        modified = true;
      }
      if (!data.services || !Array.isArray(data.services) || data.services.length === 0) {
        data.services = INITIAL_SERVICES;
        modified = true;
      } else {
        data.services.forEach((s: ServiceItem, idx: number) => {
          if (!s.imageUrl) {
            const fallbackImages = [
              '/images/engineers-team.png',
              '/images/saudi-facilities.png',
              '/images/spare-parts-supply.jpg',
              '/images/hero-architectural.png',
            ];
            s.imageUrl = fallbackImages[idx % fallbackImages.length];
            modified = true;
          }
        });
      }

      if (modified) {
        safeWriteFile(DATA_FILE, JSON.stringify(data, null, 2));
      }
      return data;
    }
    return INITIAL_DATA;
  } catch (err) {
    console.warn("Local store read fallback to initial:", err);
    return INITIAL_DATA;
  }
}

export async function syncStoreToMongo(data: StoreData): Promise<void> {
  try {
    const db = await getDb();
    const promises: Promise<any>[] = [];

    if (data.requests) {
      promises.push(
        db.collection('requests').deleteMany({}).then(() => {
          if (data.requests.length > 0) {
            return db.collection('requests').insertMany(data.requests.map(r => {
              const { _id, ...rest } = r as any;
              return rest;
            }));
          }
        }).catch(err => console.warn('Sync requests warning:', err))
      );
    }

    if (data.services) {
      promises.push(
        db.collection('services').deleteMany({}).then(() => {
          if (data.services.length > 0) {
            return db.collection('services').insertMany(data.services.map(s => {
              const { _id, ...rest } = s as any;
              return rest;
            }));
          }
        }).catch(err => console.warn('Sync services warning:', err))
      );
    }

    if (data.projects) {
      promises.push(
        db.collection('projects').deleteMany({}).then(() => {
          if (data.projects.length > 0) {
            return db.collection('projects').insertMany(data.projects.map(p => {
              const { _id, ...rest } = p as any;
              return rest;
            }));
          }
        }).catch(err => console.warn('Sync projects warning:', err))
      );
    }

    if (data.seo) {
      promises.push(
        db.collection('seo').deleteMany({}).then(() => {
          if (data.seo.length > 0) {
            return db.collection('seo').insertMany(data.seo.map(s => {
              const { _id, ...rest } = s as any;
              return rest;
            }));
          }
        }).catch(err => console.warn('Sync seo warning:', err))
      );
    }

    if (data.settings) {
      const { _id, ...cleanSettings } = data.settings as any;
      promises.push(
        db.collection('settings').updateOne(
          { _id: 'site_settings' as any },
          { $set: { ...cleanSettings, _id: 'site_settings' } },
          { upsert: true }
        ).catch(err => console.warn('Sync settings warning:', err))
      );
    }

    if (data.cms) {
      const { _id, ...cleanCMS } = data.cms as any;
      promises.push(
        db.collection('cms').updateOne(
          { _id: 'site_cms' as any },
          { $set: { ...cleanCMS, _id: 'site_cms' } },
          { upsert: true }
        ).catch(err => console.warn('Sync cms warning:', err))
      );
    }

    if (data.tracking) {
      const { _id, ...cleanTracking } = data.tracking as any;
      promises.push(
        db.collection('tracking').updateOne(
          { _id: 'site_tracking' as any },
          { $set: { ...cleanTracking, _id: 'site_tracking' } },
          { upsert: true }
        ).catch(err => console.warn('Sync tracking warning:', err))
      );
    }

    if (data.user) {
      const { _id, ...cleanUser } = data.user as any;
      promises.push(
        db.collection('users').updateOne(
          { _id: 'admin_user' as any },
          { $set: { ...cleanUser, _id: 'admin_user' } },
          { upsert: true }
        ).catch(err => console.warn('Sync users warning:', err))
      );
    }

    if (data.projectsSettings) {
      const { _id, ...cleanProjSet } = data.projectsSettings as any;
      promises.push(
        db.collection('projects_settings').updateOne(
          { _id: 'projects_settings' as any },
          { $set: { ...cleanProjSet, _id: 'projects_settings' } },
          { upsert: true }
        ).catch(err => console.warn('Sync projects_settings warning:', err))
      );
    }

    await Promise.all(promises);
  } catch (err) {
    console.warn('MongoDB sync warning:', err);
  }
}

export async function getStoreAsync(): Promise<StoreData> {
  try {
    const db = await getDb();
    const [
      requests,
      services,
      projects,
      seo,
      settingsDoc,
      cmsDoc,
      trackingDoc,
      userDoc,
      projectsSettingsDoc,
    ] = await Promise.all([
      db.collection('requests').find({}).sort({ createdAt: -1 }).toArray(),
      db.collection('services').find({}).sort({ order: 1 }).toArray(),
      db.collection('projects').find({}).toArray(),
      db.collection('seo').find({}).toArray(),
      db.collection('settings').findOne({ _id: 'site_settings' as any }),
      db.collection('cms').findOne({ _id: 'site_cms' as any }),
      db.collection('tracking').findOne({ _id: 'site_tracking' as any }),
      db.collection('users').findOne({ _id: 'admin_user' as any }),
      db.collection('projects_settings').findOne({ _id: 'projects_settings' as any }),
    ]);

    const cleanDoc = (doc: any) => {
      if (!doc) return undefined;
      const { _id, ...rest } = doc;
      return rest;
    };

    const cleanList = (list: any[]) =>
      list.map(item => {
        const { _id, ...rest } = item;
        return rest;
      });

    const currentLocal = getStore();

    const data: StoreData = {
      requests: requests && requests.length > 0 ? (cleanList(requests) as any) : currentLocal.requests,
      services: services && services.length > 0 ? (cleanList(services) as any) : currentLocal.services,
      projects: projects && projects.length > 0 ? (cleanList(projects) as any) : currentLocal.projects,
      seo: seo && seo.length > 0 ? (cleanList(seo) as any) : currentLocal.seo,
      settings: { ...currentLocal.settings, ...(cleanDoc(settingsDoc) as any) },
      cms: { ...currentLocal.cms, ...(cleanDoc(cmsDoc) as any) },
      tracking: { ...currentLocal.tracking, ...(cleanDoc(trackingDoc) as any) },
      user: { ...currentLocal.user, ...(cleanDoc(userDoc) as any) },
      projectsSettings: { ...currentLocal.projectsSettings, ...(cleanDoc(projectsSettingsDoc) as any) },
    };

    // Update local file cache as mirror if environment allows writing
    safeWriteFile(DATA_FILE, JSON.stringify(data, null, 2));
    return data;
  } catch (err) {
    console.warn('MongoDB Atlas read failed, falling back to local store:', err);
    return getStore();
  }
}

export function saveStore(data: StoreData): void {
  ensureDataFile();
  safeWriteFile(DATA_FILE, JSON.stringify(data, null, 2));
  syncStoreToMongo(data).catch(() => {});
}

export async function saveStoreAsync(data: StoreData): Promise<void> {
  ensureDataFile();
  safeWriteFile(DATA_FILE, JSON.stringify(data, null, 2));
  await syncStoreToMongo(data);
}

// Request helpers
export function getRequests(): InspectionRequest[] {
  return getStore().requests;
}

export async function getRequestsAsync(): Promise<InspectionRequest[]> {
  const store = await getStoreAsync();
  return store.requests;
}

export function addRequest(reqData: Omit<InspectionRequest, 'id' | 'createdAt' | 'status' | 'assignedEngineer'>): InspectionRequest {
  const store = getStore();
  const newId = `REQ-2026-${String(store.requests.length + 105).padStart(3, '0')}`;
  const newRequest: InspectionRequest = {
    ...reqData,
    id: newId,
    status: 'new',
    createdAt: new Date().toISOString(),
    assignedEngineer: 'فريق الاستجابة الهندسية السريعة (الرياض)',
    priority: 'high'
  };
  store.requests.unshift(newRequest);
  saveStore(store);
  return newRequest;
}

export async function addRequestAsync(reqData: Omit<InspectionRequest, 'id' | 'createdAt' | 'status' | 'assignedEngineer'>): Promise<InspectionRequest> {
  const store = await getStoreAsync();
  const newId = `REQ-2026-${String(store.requests.length + 105).padStart(3, '0')}`;
  const newRequest: InspectionRequest = {
    ...reqData,
    id: newId,
    status: 'new',
    createdAt: new Date().toISOString(),
    assignedEngineer: 'فريق الاستجابة الهندسية السريعة (الرياض)',
    priority: 'high'
  };
  store.requests.unshift(newRequest);
  await saveStoreAsync(store);
  return newRequest;
}

export function updateRequestStatus(id: string, status: InspectionRequest['status'], notes?: string): InspectionRequest | null {
  const store = getStore();
  const req = store.requests.find(r => r.id === id);
  if (!req) return null;
  req.status = status;
  if (notes) req.notes = notes;
  saveStore(store);
  return req;
}

export async function updateRequestStatusAsync(id: string, status: InspectionRequest['status'], notes?: string): Promise<InspectionRequest | null> {
  const store = await getStoreAsync();
  const req = store.requests.find(r => r.id === id);
  if (!req) return null;
  req.status = status;
  if (notes) req.notes = notes;
  await saveStoreAsync(store);
  return req;
}

// Projects & Portfolio helpers
export function getProjects(): ProjectItem[] {
  return getStore().projects;
}

export async function getProjectsAsync(): Promise<ProjectItem[]> {
  const store = await getStoreAsync();
  return store.projects;
}

export function getProjectsSettings(): ProjectsSettings {
  return getStore().projectsSettings;
}

export async function getProjectsSettingsAsync(): Promise<ProjectsSettings> {
  const store = await getStoreAsync();
  return store.projectsSettings;
}

export function updateProjectsSettings(settings: Partial<ProjectsSettings>): ProjectsSettings {
  const store = getStore();
  store.projectsSettings = { ...store.projectsSettings, ...settings };
  saveStore(store);
  return store.projectsSettings;
}

export async function updateProjectsSettingsAsync(settings: Partial<ProjectsSettings>): Promise<ProjectsSettings> {
  const store = await getStoreAsync();
  store.projectsSettings = { ...store.projectsSettings, ...settings };
  await saveStoreAsync(store);
  return store.projectsSettings;
}

export function addProject(project: Omit<ProjectItem, 'id'>): ProjectItem {
  const store = getStore();
  const newProject: ProjectItem = {
    ...project,
    id: `prj-${Date.now()}`,
    imageUrl: project.imageUrl || '/images/hero-architectural.png',
  };
  store.projects.unshift(newProject);
  saveStore(store);
  return newProject;
}

export async function addProjectAsync(project: Omit<ProjectItem, 'id'>): Promise<ProjectItem> {
  const store = await getStoreAsync();
  const newProject: ProjectItem = {
    ...project,
    id: `prj-${Date.now()}`,
    imageUrl: project.imageUrl || '/images/hero-architectural.png',
  };
  store.projects.unshift(newProject);
  await saveStoreAsync(store);
  return newProject;
}

export function updateProject(id: string, updated: Partial<ProjectItem>): ProjectItem | null {
  const store = getStore();
  const idx = store.projects.findIndex(p => p.id === id);
  if (idx === -1) return null;
  store.projects[idx] = { ...store.projects[idx], ...updated };
  saveStore(store);
  return store.projects[idx];
}

export async function updateProjectAsync(id: string, updated: Partial<ProjectItem>): Promise<ProjectItem | null> {
  const store = await getStoreAsync();
  const idx = store.projects.findIndex(p => p.id === id);
  if (idx === -1) return null;
  store.projects[idx] = { ...store.projects[idx], ...updated };
  await saveStoreAsync(store);
  return store.projects[idx];
}

export function deleteProject(id: string): boolean {
  const store = getStore();
  const initialLen = store.projects.length;
  store.projects = store.projects.filter(p => p.id !== id);
  if (store.projects.length !== initialLen) {
    saveStore(store);
    return true;
  }
  return false;
}

export async function deleteProjectAsync(id: string): Promise<boolean> {
  const store = await getStoreAsync();
  const initialLen = store.projects.length;
  store.projects = store.projects.filter(p => p.id !== id);
  if (store.projects.length !== initialLen) {
    await saveStoreAsync(store);
    return true;
  }
  return false;
}

// CMS helpers
export function getCMSContent(): CMSContent {
  return getStore().cms;
}

export async function getCMSContentAsync(): Promise<CMSContent> {
  const store = await getStoreAsync();
  return store.cms;
}

export function updateCMSContent(cms: Partial<CMSContent>): CMSContent {
  const store = getStore();
  store.cms = { ...store.cms, ...cms };
  saveStore(store);
  return store.cms;
}

export async function updateCMSContentAsync(cms: Partial<CMSContent>): Promise<CMSContent> {
  const store = await getStoreAsync();
  store.cms = { ...store.cms, ...cms };
  await saveStoreAsync(store);
  return store.cms;
}

// SEO helpers
export function getSEOSettings(): SEOSetting[] {
  return getStore().seo;
}

export async function getSEOSettingsAsync(): Promise<SEOSetting[]> {
  const store = await getStoreAsync();
  return store.seo;
}

export function updateSEOSettings(seo: SEOSetting[]): SEOSetting[] {
  const store = getStore();
  store.seo = seo;
  saveStore(store);
  return store.seo;
}

export async function updateSEOSettingsAsync(seo: SEOSetting[]): Promise<SEOSetting[]> {
  const store = await getStoreAsync();
  store.seo = seo;
  await saveStoreAsync(store);
  return store.seo;
}

// Site Settings helpers
export function getSiteSettings(): SiteSettings {
  return getStore().settings;
}

export async function getSiteSettingsAsync(): Promise<SiteSettings> {
  try {
    const db = await getDb();
    const doc = await db.collection('settings').findOne({ _id: 'site_settings' as any });
    if (doc) {
      const { _id, ...rest } = doc;
      const currentLocal = getStore();
      const merged: SiteSettings = {
        ...currentLocal.settings,
        ...rest,
        images: {
          ...currentLocal.settings.images,
          ...(rest.images || {}),
        },
        socialLinks: {
          ...currentLocal.settings.socialLinks,
          ...(rest.socialLinks || {}),
        },
      };
      if (!merged.images.heroSlides || !Array.isArray(merged.images.heroSlides) || merged.images.heroSlides.length === 0) {
        merged.images.heroSlides = INITIAL_SETTINGS.images.heroSlides;
      }
      return merged;
    }
  } catch (err) {
    console.warn('MongoDB getSiteSettingsAsync fallback:', err);
  }
  return getSiteSettings();
}

export function updateSiteSettings(settings: Partial<SiteSettings>): SiteSettings {
  const store = getStore();
  store.settings = { ...store.settings, ...settings };
  saveStore(store);
  return store.settings;
}

export async function updateSiteSettingsAsync(settings: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await getSiteSettingsAsync();
  const updated: SiteSettings = {
    ...current,
    ...settings,
    images: {
      ...current.images,
      ...(settings.images || {}),
    },
    socialLinks: {
      ...current.socialLinks,
      ...(settings.socialLinks || {}),
    },
  };

  try {
    const db = await getDb();
    const { _id, ...clean } = updated as any;
    await db.collection('settings').updateOne(
      { _id: 'site_settings' as any },
      { $set: { ...clean, _id: 'site_settings' } },
      { upsert: true }
    );
  } catch (mongoErr) {
    console.warn('Direct MongoDB settings update warning:', mongoErr);
  }

  try {
    const local = getStore();
    local.settings = updated;
    safeWriteFile(DATA_FILE, JSON.stringify(local, null, 2));
  } catch (e) {}

  return updated;
}

// Tracking helpers
export function getTrackingSettings(): TrackingSettings {
  return getStore().tracking;
}

export async function getTrackingSettingsAsync(): Promise<TrackingSettings> {
  const store = await getStoreAsync();
  return store.tracking;
}

export function updateTrackingSettings(tracking: Partial<TrackingSettings>): TrackingSettings {
  const store = getStore();
  store.tracking = { ...store.tracking, ...tracking };
  saveStore(store);
  return store.tracking;
}

export async function updateTrackingSettingsAsync(tracking: Partial<TrackingSettings>): Promise<TrackingSettings> {
  const store = await getStoreAsync();
  store.tracking = { ...store.tracking, ...tracking };
  await saveStoreAsync(store);
  return store.tracking;
}

// Services helpers
export function getServices(): ServiceItem[] {
  return getStore().services;
}

export async function getServicesAsync(): Promise<ServiceItem[]> {
  const store = await getStoreAsync();
  return store.services;
}

export function saveServices(services: ServiceItem[]): ServiceItem[] {
  const store = getStore();
  store.services = services;
  saveStore(store);
  return store.services;
}

export async function saveServicesAsync(services: ServiceItem[]): Promise<ServiceItem[]> {
  const store = await getStoreAsync();
  store.services = services;
  await saveStoreAsync(store);
  return store.services;
}

export function addService(service: Omit<ServiceItem, 'id'>): ServiceItem {
  const store = getStore();
  const newService: ServiceItem = {
    ...service,
    id: `srv-${Date.now()}`,
    order: store.services.length + 1,
    imageUrl: service.imageUrl || '/images/engineers-team.png',
  };
  store.services.push(newService);
  saveStore(store);
  return newService;
}

export async function addServiceAsync(service: Omit<ServiceItem, 'id'>): Promise<ServiceItem> {
  const store = await getStoreAsync();
  const newService: ServiceItem = {
    ...service,
    id: `srv-${Date.now()}`,
    order: store.services.length + 1,
    imageUrl: service.imageUrl || '/images/engineers-team.png',
  };
  store.services.push(newService);
  await saveStoreAsync(store);
  return newService;
}

export function updateService(id: string, updated: Partial<ServiceItem>): ServiceItem | null {
  const store = getStore();
  const idx = store.services.findIndex(s => s.id === id);
  if (idx === -1) return null;
  store.services[idx] = { ...store.services[idx], ...updated };
  saveStore(store);
  return store.services[idx];
}

export async function updateServiceAsync(id: string, updated: Partial<ServiceItem>): Promise<ServiceItem | null> {
  const store = await getStoreAsync();
  const idx = store.services.findIndex(s => s.id === id);
  if (idx === -1) return null;
  store.services[idx] = { ...store.services[idx], ...updated };
  await saveStoreAsync(store);
  return store.services[idx];
}

export function deleteService(id: string): boolean {
  const store = getStore();
  const initialLen = store.services.length;
  store.services = store.services.filter(s => s.id !== id);
  if (store.services.length !== initialLen) {
    saveStore(store);
    return true;
  }
  return false;
}

export async function deleteServiceAsync(id: string): Promise<boolean> {
  const store = await getStoreAsync();
  const initialLen = store.services.length;
  store.services = store.services.filter(s => s.id !== id);
  if (store.services.length !== initialLen) {
    await saveStoreAsync(store);
    return true;
  }
  return false;
}

// Admin User helpers
export function getAdminUser(): AdminUser {
  return getStore().user;
}

export async function getAdminUserAsync(): Promise<AdminUser> {
  const store = await getStoreAsync();
  return store.user;
}

export function updateAdminUser(user: Partial<AdminUser>): AdminUser {
  const store = getStore();
  store.user = { ...store.user, ...user };
  saveStore(store);
  return store.user;
}

export async function updateAdminUserAsync(user: Partial<AdminUser>): Promise<AdminUser> {
  const store = await getStoreAsync();
  store.user = { ...store.user, ...user };
  await saveStoreAsync(store);
  return store.user;
}

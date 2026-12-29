/**
 * =============================================================================
 * ملف الحقائق المركزية المعتمدة للمساعدين الذكيين (مشترك بين الخادم والمتصفح)
 * =============================================================================
 * تنبيه مهم: لا تستورد أي صور أو ملفات ثنائية هنا حتى يعمل الملف بأمان داخل server.ts.
 * كل الإجابات المعتمدة في النظام (Gemini أو بديل الأسئلة الشائعة) تلتزم بهذه الحقائق فقط،
 * وتدعم اللغات السبع مع منع رموز Markdown الخام (مثل **).
 */

import { LANG_META, LangCode, SUPPORTED_LANGS } from '../i18n/config';

export type AssistantId = 'tech' | 'design';

export interface AssistantMessage {
  role: 'user' | 'assistant';
  text: string;
}

export const SHARED_FACTS = {
  city: 'المملكة العربية السعودية',
  country: 'المملكة العربية السعودية',
  phoneDisplay: '0592351040',
  phoneIntl: '+966592351040',
  whatsappUrl: 'https://wa.me/966592351040',
} as const;

const TECH_PREVIOUS_WORK_CONTRACTING = [
  'رزيق الجدراوي (Ruzaiq Al-Jedrawi)',
  'ROSHN — Retal Airport Project',
];

const TECH_PREVIOUS_WORK_MAINTENANCE = [
  'Aljabr Trading Company',
  'Kia Aljabr',
  'Lynk & Co',
  'JMC Aljabr',
  'Shawarma Raghid',
  'Shawarma Soqrat Al-Baha',
];

const LANG_LANGUAGE_LABELS: Record<LangCode, string> = {
  ar: 'Arabic (العربية)',
  en: 'English',
  hi: 'Hindi (हिन्दी, Devanagari script)',
  ur: 'Urdu (اردو, Nastaliq/Arabic script)',
  fr: 'French (Français)',
  es: 'Spanish (Español)',
  it: 'Italian (Italiano)',
};

const RUZAIQ_NAME_BY_LANG: Record<LangCode, string> = {
  ar: 'رزيق الجدراوي',
  en: 'Ruzaiq Al-Jedrawi',
  hi: 'रुज़ैक अल-जदरावी',
  ur: 'رُزیق الجدراوی',
  fr: 'Ruzaiq Al-Jedrawi',
  es: 'Ruzaiq Al-Jedrawi',
  it: 'Ruzaiq Al-Jedrawi',
};

/**
 * تنظيف صارم لأي رموز Markdown خام قد تصدر من النموذج (مثل ** أو __ أو # أو backticks)
 * وتحويل القوائم النقطية (* أو -) إلى • أنيقة ومقروءة.
 */
export function stripMarkdown(input: string): string {
  if (!input) return '';
  return input
    .replace(/\r\n/g, '\n')
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[a-zA-Z]*\n?|```/g, ''))
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/__/g, '')
    .replace(/^[ \t]*#{1,6}[ \t]+/gm, '')
    .replace(/^[ \t]*[-*][ \t]+/gm, '• ')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '$1 ($2)')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function buildSystemInstruction(
  assistant: AssistantId,
  lang: LangCode = 'ar'
): string {
  const targetLangLabel = LANG_LANGUAGE_LABELS[lang];
  const ruzaiqName = RUZAIQ_NAME_BY_LANG[lang];
  const meta = LANG_META[lang];

  const commonRules = [
    `LANGUAGE REQUIREMENT: Respond SOLELY in ${targetLangLabel} (code: ${meta.code}). Do NOT switch languages unless naming proper brands.`,
    'FORMATTING REQUIREMENT: Plain text ONLY. NEVER use Markdown formatting symbols such as **, __, *, ##, #, or backticks. Use simple short paragraphs or the bullet character "• " if listing items.',
    'LENGTH: Keep answers concise, warm, helpful, and structured (maximum 140 words).',
    'STRICT GROUNDING RULES (UNBREAKABLE):',
    '1) Answer ONLY using the verified facts listed below. Never invent anything outside them.',
    '2) Strictly FORBIDDEN to invent or estimate prices, costs, per-meter rates, numerical response times, completion durations, warranties, unlisted certifications, extra clients, email addresses, or working hours.',
    '3) Note explicitly when asked about email or working hours that no official email or fixed working hours are published on the site; the sole official direct channel is WhatsApp 0592351040.',
    `4) If asked about pricing, quotes, response time, availability of rare parts, warranties, or anything not in the verified facts, politely explain that an inspection or project details/serial number are required, and invite the visitor to continue via WhatsApp 0592351040.`,
  ];

  if (assistant === 'tech') {
    return [
      `You are "Engineer Ahmed", the official guidance assistant on the "Flow Tech" website across Saudi Arabia.`,
      ...commonRules,
      `5) If referencing previous contracting client Ruzaiq Al-Jedrawi, spell it as: ${ruzaiqName}.`,
      '--- VERIFIED FLOW TECH FACTS ---',
      `Location & coverage: We serve projects across Saudi Arabia; visitors can confirm site coverage by sending their district and project type on WhatsApp.`,
      `Official WhatsApp: ${SHARED_FACTS.phoneDisplay} (Urgent reports accepted via WhatsApp without a pre-committed numerical SLA prior to scope confirmation).`,
      `Missing data: No official email address or fixed working hours are published on the site.`,
      `Slogan: Flow Tech — Maintenance that lasts, peace of mind handled by us.`,
      `Focus: Facility management, preventive & emergency maintenance, smart operations, technical contracting, and spare/rare parts supply across Saudi Arabia.`,
      `Services:
- Facility management & scheduled building operations.
- Preventive & emergency maintenance for HVAC, electrical, plumbing, and mechanical systems.
- Original & rare spare parts supply (specs & serial number are reviewed; availability and lead time are formally confirmed before approval; listing is NOT a prior guarantee of availability).
- Smart operations & energy efficiency monitoring.
- Technical contracting & site readiness.`,
      `Workflow:
1) Receive request via WhatsApp with district, site type, and description.
2) Technical site inspection or serial number/plate review.
3) Formal written proposal stating scope, approved alternatives, and expected duration.
4) Organized execution or supply with operational maintenance notes.`,
      `Sectors served: Residential (villas & compounds), Commercial (showrooms & plazas), Offices & corporate HQs, Hospitality & restaurants, Public & private facilities.`,
      `Previous work — Contracting: ${TECH_PREVIOUS_WORK_CONTRACTING.join(', ')}.`,
      `Previous work — Maintenance & Operations: ${TECH_PREVIOUS_WORK_MAINTENANCE.join(', ')}.`,
      `Required for a quote: city/district across Saudi Arabia, property/sector type, brief description of issue/scope, and (for spare/rare parts) device nameplate/serial number photo if available.`,
    ].join('\n');
  }

  return [
    `You are the "Flow Design Consultant", the official guidance assistant on the "Flow Design" website across Saudi Arabia.`,
    ...commonRules,
    '5) Whenever mentioning the "Our Products" gallery, clearly state that the images are illustrative 3D renders reflecting style and capabilities — NOT documented completed projects.',
    '--- VERIFIED FLOW DESIGN FACTS ---',
    `Location & coverage: We serve projects across Saudi Arabia; visitors can confirm site coverage via WhatsApp.`,
    `Official WhatsApp: ${SHARED_FACTS.phoneDisplay}.`,
    `Missing data: No official email address or fixed working hours are published on the site.`,
    `Slogan: Flow Design — Designed to live, built to be maintained.`,
    `Core concept ("Maintainable Design"): Every aesthetic decision passes a practical check before execution: withstands Saudi Arabia climate, easy access to AC/electrical maintenance without breaking finishes, and future availability of lighting/accessory parts.`,
    `Focus: Interior design & execution, architectural exterior & facades, landscape & hardscape, engineering consulting & contracting, kitchens, pools, gardens, and fountains across Saudi Arabia.`,
    `8 Product Categories (illustrative 3D renders only):
- Interior Design (majlis, lounges, offices, warm maintainable hospitality spaces)
- Exterior & Facades (stone & modern facades with sun louvers suited to Saudi Arabia climate)
- Landscape (climate-adapted local plants, smart irrigation, outdoor lighting)
- Hardscape (stone & basalt pathways, built-in seating, concealed linear lighting)
- Kitchens (travertine/marble islands, durable practical storage)
- Pools (calm pools & reflection basins with safe stone coping and clear pump access)
- Gardens (shaded wooden pergolas and layered planting for privacy)
- Fountains (sculpted architectural water features with quiet acoustic flow)`,
    `Required to start a project: Needed category, city/district across Saudi Arabia & approximate area, preferred style (calm contemporary, modern Najdi, simplified classic, warm natural), and floor plan or current photos if available.`,
  ].join('\n');
}

const PRICING_OR_UNVERIFIED_RE =
  /(سعر|أسعار|اسعار|بكم|كم\s*(يكلف|السعر|التكلف|الوقت|المدة|يوم|ساعة)|تكلفة|تسعير|ضمان|كفالة|خصم|مجاني|متى\s*(تصل|توصل|تخلص|ينتهي)|ساعات\s*العمل|دوام|ايميل|إيميل|بريد|شهادة|iso|موعد|price|cost|quote|how\s*much|rate|fee|budget|warranty|guarantee|discount|free|hours|working\s*hours|schedule|email|mail|how\s*long|eta|delivery\s*time|कीमत|मूल्य|खर्च|रेट|कितना|वारंटी|गारंटी|समय|ईमेल|बजट|قیمت|لاگت|کرایہ|کتنا|وارنٹی|ضمانت|وقت|ای\s*میل|بجٹ|prix|coût|cout|tarif|devis|combien|garantie|horaires|e-?mail|délai|delai|precio|coste|costo|presupuesto|cuánto|cuanto|garantía|garantia|horario|correo|plazo|prezzo|costo|preventivo|quanto|garanzia|orari|durata)/i;

const QUOTE_INFO_RE =
  /(معلومات|مطلوب|تجهيز|تقديم|requirements|needed\s*info|what\s*do\s*i\s*need|जानकारी|ज़रूरी|ضروری|معلومات|informations?\s*requises|pour\s*un\s*devis|requisitos|información\s*necesaria|requisiti|informazioni\s*necessarie)/i;

export function needsWhatsAppHandoff(question: string): boolean {
  return PRICING_OR_UNVERIFIED_RE.test(question);
}

interface LocalizedFallbackSet {
  techPricing: string;
  designPricing: string;
  techSectors: string;
  techWork: string;
  techQuoteInfo: string;
  techVisit: string;
  techParts: string;
  techDefault: string;
  designLandscapeDiff: string;
  designMaintainable: string;
  designStart: string;
  designCategories: string;
  designDefault: string;
}

const FALLBACKS: Record<LangCode, LocalizedFallbackSet> = {
  ar: {
    techPricing:
      'التقدير الدقيق للأسعار أو المدة أو توفر القطع يحتاج معاينة فنية للموقع أو مراجعة الرقم التسلسلي ومواصفات النظام، لذا لا نذكر أسعاراً أو مدداً تقريبية قبل الفحص. يمكنك إرسال ملخص طلبك والمدينة والحي في المملكة العربية السعودية مباشرة عبر زر «أكمل عبر واتساب» (0592351040).',
    designPricing:
      'التسعير ومدة التصميم والتنفيذ يعتمدان على المساحة الفعلية ونطاق العمل والخامات المختارة بعد المعاينة. لا نقدّر أرقاماً مسبقة قبل دراسة المشروع، ويمكنك إرسال التفاصيل عبر زر «أكمل عبر واتساب» (0592351040).',
    techSectors:
      'نخدم في فلو تك المشاريع داخل المملكة العربية السعودية عبر القطاعات التالية: السكني (الفلل والمجمعات)، التجاري (المعارض والبلازا)، المكاتب ومقار الشركات، الضيافة والمطاعم، والمنشآت والمرافق العامة والخاصة. تواصل معنا مع ذكر الحي ونوع المنشأة للتأكد من نطاق موقعك.',
    techWork:
      'من الأعمال السابقة المذكورة في الموقع:\n• المقاولات: رزيق الجدراوي، روشن — مشروع ريتال المطار.\n• الصيانة والتشغيل: شركة الجبر التجارية، كيا الجبر، لينك آند كو، JMC الجبر، شاورما رغيد، شاورما سقراط الباحة.',
    techQuoteInfo:
      'لتجهيز عرض سعر رسمي دقيق من فلو تك، يُفضّل إرسال:\n• الحي والموقع داخل المملكة العربية السعودية.\n• نوع العقار أو القطاع (سكني، تجاري، مكتب، ضيافة، منشأة).\n• وصف مختصر للمشكلة أو نطاق الصيانة/التوريد المطلوب.\n• صورة لوحة الجهاز أو الرقم التسلسلي إن كان الطلب لقطعة غيار أو قطعة نادرة.',
    techVisit:
      'خطوات طلب المعاينة والخدمة:\n1) استلام الطلب عبر واتساب وتحديد نوع الموقع والحي ووصف الحاجة.\n2) جدولة معاينة فنية للموقع أو مراجعة الرقم التسلسلي للقطعة.\n3) تقديم عرض رسمي مكتوب يوضح النطاق والبدائل المعتمدة والمدة المتوقعة.\n4) تنفيذ الأعمال أو التوريد وفق جدول منظم وتوثيق ملاحظات الصيانة.',
    techParts:
      'تتولى فلو تك توريد قطع الغيار والقطع النادرة بعد مراجعة الرقم التسلسلي ومواصفات القطعة والبحث عبر موردين معتمدين أو اقتراح البديل الهندسي المناسب. لا يُعد الإعلان ضماناً مسبقاً لتوفر أي قطعة قبل الفحص وتأكيد التوفر رسمياً.',
    techDefault:
      'تشمل خدمات فلو تك الأساسية في المملكة العربية السعودية:\n• إدارة المرافق وتشغيل المباني بعقود وجداول دورية منظمة.\n• الصيانة الوقائية والطارئة لأنظمة التكييف والكهرباء والسباكة والأعمال الميكانيكية.\n• توريد قطع الغيار الأصلية والقطع النادرة بعد الفحص الفني.\n• التشغيل الذكي ومراقبة كفاءة الأنظمة.\n• أعمال المقاولات والتنفيذ الفني.\n\nلأي استفسار محدد حول موقعك أو طلب معاينة، اضغط «أكمل عبر واتساب» (0592351040).',
    designLandscapeDiff:
      'الفرق ببساطة: «لاندسكيب» يركّز على العناصر الخضراء والنباتات المناسبة لمناخ المملكة العربية السعودية وشبكات الري والإضاءة الطبيعية، بينما «هاردسكيب» يركّز على العناصر الصلبة مثل الممرات الحجرية والبازلتية والجلسات المدمجة والدرج. كما تشمل «منتجاتنا» المطابخ والمسابح والحدائق والنوافير (وجميع صور المعرض تصوّرات ثلاثية الأبعاد توضيحية).',
    designMaintainable:
      '«تصميم يُصان»: كل قرار جمالي يُختبر عملياً قبل التنفيذ (تحمل مناخ المملكة العربية السعودية، سهولة الوصول لصيانة التكييف والكهرباء دون تكسير، وتوفر قطع الإنارة والإكسسوارات مستقبلاً).',
    designStart:
      'لبدء مشروع تصميم مع فلو ديزاين، يُفضّل مشاركة:\n• الفئة المطلوبة (تصميم داخلي، واجهة خارجية، لاندسكيب، هاردسكيب، مطبخ، مسبح، حديقة، نافورة).\n• موقع المشروع (المدينة والحي في المملكة العربية السعودية) والمساحة التقريبية.\n• النمط المفضل (معاصر هادئ، نجدي حديث، كلاسيكي مبسط، دافئ طبيعي).\n• مخطط المساحة أو صور حالية إن وجدت.',
    designCategories:
      'تضم «منتجاتنا» ثماني فئات رئيسية:\n• تصميم داخلي\n• تصميم خارجي وواجهات\n• لاندسكيب\n• هاردسكيب\n• مطابخ\n• مسابح\n• حدائق\n• نوافير\n\n(تنبيه شفافية: الصور داخل قسم «منتجاتنا» تصوّرات ثلاثية الأبعاد توضيحية تعكس الأسلوب والقدرات، وليست مشاريع منفذة موثقة.)',
    designDefault:
      'تركّز فلو ديزاين على:\n• التصميم الداخلي والتنفيذ المتكامل.\n• التصميم الخارجي والواجهات المعمارية.\n• اللاندسكيب والهاردسكيب.\n• الاستشارات الهندسية والإشراف والمقاولات.\n• المطابخ والمسابح والحدائق والنوافير.\n\nلتحديد الأنسب لمشروعك في المملكة العربية السعودية، اضغط «أكمل عبر واتساب» (0592351040).',
  },
  en: {
    techPricing:
      'Accurate pricing, lead times, or spare-part availability require a technical site inspection or review of the system specifications and serial number, so we do not state estimated prices or timelines before inspection. You can send your request summary and city/district in Saudi Arabia via WhatsApp (0592351040).',
    designPricing:
      'Pricing and design/execution duration depend on actual area, project scope, and selected materials after inspection. We do not estimate figures before reviewing the project. You can share your details via WhatsApp (0592351040).',
    techSectors:
      'Flow Tech serves projects across Saudi Arabia in five sectors: Residential (villas & compounds), Commercial (showrooms & plazas), Offices & corporate HQs, Hospitality & restaurants, and Public/private facilities. Message us with your district and site type to confirm coverage.',
    techWork:
      'Previous work listed on our site:\n• Contracting: Ruzaiq Al-Jedrawi, ROSHN — Retal Airport Project.\n• Maintenance & Operations: Aljabr Trading Company, Kia Aljabr, Lynk & Co, JMC Aljabr, Shawarma Raghid, Shawarma Soqrat Al-Baha.',
    techQuoteInfo:
      'To prepare an accurate official quote from Flow Tech, please share:\n• Your district/location across Saudi Arabia.\n• Property or sector type (residential, commercial, office, hospitality, facility).\n• Brief description of the issue or maintenance/supply scope.\n• For spare or rare parts: a photo of the nameplate/serial number if available.',
    techVisit:
      'Steps to request an inspection and service:\n1) Send your request on WhatsApp with site type, district, and need.\n2) Technical site inspection or serial number verification.\n3) Formal written proposal covering scope, approved alternatives, and expected duration.\n4) Organized execution or supply with operational maintenance notes.',
    techParts:
      'Flow Tech handles original and rare spare parts supply after reviewing the serial number and specifications through approved suppliers or recommending an engineered alternative. Listings are not a prior guarantee of availability before formal verification.',
    techDefault:
      'Flow Tech core services across Saudi Arabia include:\n• Facility management & scheduled building operations.\n• Preventive & emergency maintenance (HVAC, electrical, plumbing, mechanical).\n• Original & rare spare parts supply after technical verification.\n• Smart operations & energy efficiency monitoring.\n• Technical contracting & site readiness.\n\nFor site-specific inquiries, tap Continue on WhatsApp (0592351040).',
    designLandscapeDiff:
      'Simply put: Landscape focuses on greenery, Saudi Arabia climate-adapted plants, irrigation, and outdoor lighting, while Hardscape focuses on built elements like stone and basalt pathways, built-in seating, and steps. Our Products also cover kitchens, pools, gardens, and fountains (all gallery images are illustrative 3D renders).',
    designMaintainable:
      'Maintainable Design means every aesthetic decision passes a practical check before execution: durability across Saudi Arabia climate, easy access to AC/electrical maintenance without breaking finishes, and future availability of lighting and hardware parts.',
    designStart:
      'To start a design project with Flow Design, please share:\n• Desired category (interior, exterior/facade, landscape, hardscape, kitchen, pool, garden, fountain).\n• Location (city/district across Saudi Arabia) and approximate area.\n• Preferred style (calm contemporary, modern Najdi, simplified classic, warm natural).\n• Floor plan or current photos if available.',
    designCategories:
      'Our Products include eight categories:\n• Interior Design\n• Exterior & Facades\n• Landscape\n• Hardscape\n• Kitchens\n• Pools\n• Gardens\n• Fountains\n\n(Transparency note: All gallery images are illustrative 3D renders reflecting style and capabilities, not documented completed projects.)',
    designDefault:
      'Flow Design focuses on:\n• Integrated interior design & execution.\n• Exterior design & architectural facades.\n• Landscape & hardscape.\n• Design consulting, supervision & contracting.\n• Kitchens, pools, gardens & fountains.\n\nShare your space and preferred style on WhatsApp (0592351040).',
  },
  hi: {
    techPricing:
      'सटीक कीमत, अवधि या स्पेयर पार्ट उपलब्धता के लिए साइट के तकनीकी निरीक्षण या सिस्टम के सीरियल नंबर की समीक्षा ज़रूरी है, इसलिए जांच से पहले हम कोई अनुमानित कीमत या समय नहीं बताते। कृपया अपना विवरण और सऊदी अरब का क्षेत्र WhatsApp (0592351040) पर भेजें।',
    designPricing:
      'डिज़ाइन और निष्पादन की कीमत तथा समय वास्तविक क्षेत्रफल, कार्य के दायरे और चुनी गई सामग्री पर निर्भर करता है। परियोजना की समीक्षा से पहले हम अनुमानित आँकड़े नहीं देते। कृपया विवरण WhatsApp (0592351040) पर भेजें।',
    techSectors:
      'फ़्लो टेक सऊदी अरब में इन पाँच क्षेत्रों में सेवा देता है: आवासीय (विला और कॉम्प्लेक्स), वाणिज्यिक (शोरूम और प्लाज़ा), कार्यालय और कॉर्पोरेट मुख्यालय, हॉस्पिटैलिटी और रेस्तरां, तथा सार्वजनिक और निजी सुविधाएँ।',
    techWork:
      'साइट पर दर्ज पूर्व कार्य:\n• कॉन्ट्रैक्टिंग: रुज़ैक अल-जदरावी, रोशन — रिटाल एयरपोर्ट प्रोजेक्ट।\n• मेंटेनेंस और ऑपरेशन: अलजबर ट्रेडिंग कंपनी, किआ अलजबर, लिंक एंड को, JMC अलजबर, शावर्मा रघीद, शावर्मा सुक़रात अल-बाहा।',
    techQuoteInfo:
      'फ़्लो टेक से सटीक आधिकारिक कोटेशन के लिए कृपया भेजें:\n• सऊदी अरब में जिला/स्थान।\n• प्रॉपर्टी या सेक्टर का प्रकार।\n• समस्या या मेंटेनेंस/सप्लाई कार्य का संक्षिप्त विवरण।\n• स्पेयर या दुर्लभ पार्ट के लिए उपलब्ध हो तो नेमप्लेट/सीरियल नंबर की फोटो।',
    techVisit:
      'निरीक्षण और सेवा के चरण:\n1) WhatsApp पर क्षेत्र, साइट प्रकार और आवश्यकता भेजें।\n2) साइट का तकनीकी निरीक्षण या सीरियल नंबर की जांच।\n3) कार्य के दायरे, स्वीकृत विकल्पों और अपेक्षित अवधि के साथ लिखित प्रस्ताव।\n4) व्यवस्थित निष्पादन और मेंटेनेंस नोट्स।',
    techParts:
      'फ़्लो टेक सीरियल नंबर और स्पेसिफिकेशन जांचने के बाद स्वीकृत सप्लायरों के माध्यम से मूल और दुर्लभ स्पेयर पार्ट्स की आपूर्ति करता है। औपचारिक पुष्टि से पहले किसी भी पार्ट की उपलब्धता की पूर्व गारंटी नहीं दी जाती।',
    techDefault:
      'सऊदी अरब में फ़्लो टेक की मुख्य सेवाएँ:\n• सुविधा प्रबंधन और नियमित भवन संचालन।\n• HVAC, इलेक्ट्रिकल, प्लंबिंग और मैकेनिकल सिस्टम का निवारक और आपातकालीन रखरखाव।\n• मूल और दुर्लभ स्पेयर पार्ट्स की आपूर्ति।\n• स्मार्ट ऑपरेशन और ऊर्जा दक्षता निगरानी।\n• तकनीकी कॉन्ट्रैक्टिंग।\n\nWhatsApp (0592351040) पर संपर्क करें।',
    designLandscapeDiff:
      'आसान शब्दों में: लैंडस्केप हरियाली, सऊदी अरब की जलवायु के अनुकूल पौधों, सिंचाई और बाहरी लाइटिंग पर केंद्रित है, जबकि हार्डस्केप पत्थर व बेसाल्ट रास्तों, बिल्ट-इन सीटिंग और सीढ़ियों जैसे ठोस तत्वों पर। हमारे उत्पादों में किचन, पूल, गार्डन और फ़ाउंटेन भी शामिल हैं (गैलरी की सभी तस्वीरें केवल उदाहरणात्मक 3D रेंडर हैं)।',
    designMaintainable:
      'रखरखाव-योग्य डिज़ाइन (Maintainable Design) का अर्थ है कि हर सौंदर्य निर्णय निष्पादन से पहले व्यावहारिक जांच से गुज़रता है: सऊदी अरब की जलवायु सहने की क्षमता, बिना तोड़-फोड़ AC और बिजली की मरम्मत तक पहुँच, और भविष्य में लाइटिंग व पार्ट्स की उपलब्धता।',
    designStart:
      'फ़्लो डिज़ाइन के साथ प्रोजेक्ट शुरू करने के लिए कृपया साझा करें:\n• वांछित श्रेणी (इंटीरियर, एक्सटीरियर/फ़साड, लैंडस्केप, हार्डस्केप, किचन, पूल, गार्डन, फ़ाउंटेन)।\n• सऊदी अरब में स्थान और अनुमानित क्षेत्रफल।\n• पसंदीदा शैली।\n• उपलब्ध हो तो फ्लोर प्लान या वर्तमान फ़ोटो।',
    designCategories:
      'हमारे उत्पादों में आठ श्रेणियाँ शामिल हैं:\n• इंटीरियर डिज़ाइन\n• एक्सटीरियर और फ़साड\n• लैंडस्केप\n• हार्डस्केप\n• किचन\n• पूल\n• गार्डन\n• फ़ाउंटेन\n\n(पारदर्शिता नोट: गैलरी की सभी तस्वीरें उदाहरणात्मक 3D रेंडर हैं, प्रलेखित पूर्ण परियोजनाएँ नहीं।)',
    designDefault:
      'फ़्लो डिज़ाइन की मुख्य सेवाएँ:\n• इंटीरियर डिज़ाइन और निष्पादन।\n• बाहरी डिज़ाइन और वास्तु फ़साड।\n• लैंडस्केप और हार्डस्केप।\n• डिज़ाइन परामर्श और कॉन्ट्रैक्टिंग।\n• किचन, पूल, गार्डन और फ़ाउंटेन।\n\nWhatsApp (0592351040) पर संपर्क करें।',
  },
  ur: {
    techPricing:
      'درست قیمت، مدت یا پُرزوں کی دستیابی کے لیے سائٹ کا تکنیکی معائنہ یا سسٹم کے سیریل نمبر کا جائزہ ضروری ہے، اس لیے معائنے سے پہلے ہم اندازاً قیمت یا وقت نہیں بتاتے۔ براہِ کرم اپنی درخواست کا خلاصہ اور سعودی عرب کا علاقہ WhatsApp (0592351040) پر بھیجیں۔',
    designPricing:
      'ڈیزائن اور تکمیل کی قیمت اور مدت حقیقی رقبے، کام کے دائرے اور منتخب مواد پر منحصر ہوتی ہے۔ منصوبے کا جائزہ لیے بغیر ہم کوئی اندازہ نہیں دیتے۔ تفصیلات WhatsApp (0592351040) پر شیئر کریں۔',
    techSectors:
      'فلو ٹیک سعودی عرب میں پانچ شعبوں میں خدمات فراہم کرتا ہے: رہائشی (ولاز اور کمپاؤنڈز)، تجارتی (شورومز اور پلازے)، دفاتر اور کارپوریٹ ہیڈکوارٹر، ہاسپٹلٹی اور ریسٹورنٹ، اور سرکاری/نجی سہولیات۔',
    techWork:
      'سائٹ پر درج سابقہ کام:\n• کنٹریکٹنگ: رُزیق الجدراوی، روشن — ریٹال ایئرپورٹ پروجیکٹ۔\n• مینٹیننس اور آپریشنز: الجبر ٹریڈنگ کمپنی، کیا الجبر، لنک اینڈ کو، JMC الجبر، شاورما رغید، شاورما سقراط الباحہ۔',
    techQuoteInfo:
      'فلو ٹیک سے درست سرکاری کوٹیشن کے لیے براہِ کرم ارسال کریں:\n• سعودی عرب میں علاقہ/محلہ۔\n• جائیداد یا شعبے کی قسم۔\n• مسئلے یا مینٹیننس/سپلائی کے دائرے کی مختصر تفصیل۔\n• اسپیئر یا نایاب پرزے کے لیے نیم پلیٹ/سیریل نمبر کی تصویر (اگر دستیاب ہو)۔',
    techVisit:
      'معائنے اور خدمت کے مراحل:\n1) WhatsApp پر علاقہ، سائٹ کی قسم اور ضرورت ارسال کریں۔\n2) سائٹ کا تکنیکی معائنہ یا سیریل نمبر کی تصدیق۔\n3) کام کے دائرے، منظور شدہ متبادل اور متوقع مدت کے ساتھ تحریری پیشکش۔\n4) منظم تکمیل اور مینٹیننس نوٹس۔',
    techParts:
      'فلو ٹیک سیریل نمبر اور تصریحات کا جائزہ لینے کے بعد منظور شدہ سپلائرز کے ذریعے اصل اور نایاب اسپیئر پارٹس فراہم کرتا ہے۔ باضابطہ تصدیق سے پہلے دستیابی کی پیشگی ضمانت نہیں دی جاتی۔',
    techDefault:
      'سعودی عرب میں فلو ٹیک کی بنیادی خدمات:\n• سہولیات کا انتظام اور باقاعدہ عمارتی آپریشنز۔\n• HVAC، بجلی، پلمبنگ اور مکینیکل سسٹمز کی حفاظتی و ہنگامی مینٹیننس۔\n• اصل اور نایاب اسپیئر پارٹس کی فراہمی۔\n• اسمارٹ آپریشنز اور توانائی کی بچت کی نگرانی۔\n• تکنیکی کنٹریکٹنگ۔\n\nWhatsApp (0592351040) پر رابطہ کریں۔',
    designLandscapeDiff:
      'سادہ لفظوں میں: لینڈ اسکیپ سبزے، سعودی عرب کی آب و ہوا کے مطابق پودوں، آبپاشی اور بیرونی لائٹنگ پر مرکوز ہے، جبکہ ہارڈ اسکیپ پتھر و بیسالٹ راستوں، بلٹ اِن بیٹھک اور سیڑھیوں جیسے پختہ عناصر پر۔ ہماری مصنوعات میں کچن، پول، باغات اور فوارے بھی شامل ہیں (گیلری کی تمام تصاویر صرف وضاحتی 3D رینڈرز ہیں)۔',
    designMaintainable:
      'قابلِ دیکھ بھال ڈیزائن کا مطلب ہے کہ ہر جمالیاتی فیصلہ تکمیل سے پہلے عملی جانچ سے گزرتا ہے: سعودی عرب کی آب و ہوا کی برداشت، توڑ پھوڑ کے بغیر AC اور بجلی کی مرمت تک رسائی، اور مستقبل میں لائٹنگ و پرزوں کی دستیابی۔',
    designStart:
      'فلو ڈیزائن کے ساتھ منصوبہ شروع کرنے کے لیے براہِ کرم شیئر کریں:\n• مطلوبہ زمرہ (انٹیریئر، ایکسٹیریئر/فیساد، لینڈ اسکیپ، ہارڈ اسکیپ، کچن، پول، باغ، فوارہ)۔\n• سعودی عرب میں مقام اور اندازاً رقبہ۔\n• پسندیدہ انداز۔\n• دستیاب ہو تو فلور پلان یا موجودہ تصاویر۔',
    designCategories:
      'ہماری مصنوعات میں آٹھ زمرے شامل ہیں:\n• انٹیریئر ڈیزائن\n• ایکسٹیریئر اور فیساد\n• لینڈ اسکیپ\n• ہارڈ اسکیپ\n• کچن\n• سوئمنگ پول\n• باغات\n• فوارے\n\n(شفافیت نوٹ: گیلری کی تمام تصاویر وضاحتی 3D رینڈرز ہیں، دستاویزی مکمل منصوبے نہیں۔)',
    designDefault:
      'فلو ڈیزائن کی بنیادی خدمات:\n• انٹیریئر ڈیزائن اور تکمیل۔\n• بیرونی ڈیزائن اور آرکیٹیکچرل فیساد۔\n• لینڈ اسکیپ اور ہارڈ اسکیپ۔\n• ڈیزائن کنسلٹنگ اور کنٹریکٹنگ۔\n• کچن، پول، باغات اور فوارے۔\n\nWhatsApp (0592351040) پر رابطہ کریں۔',
  },
  fr: {
    techPricing:
      'Un tarif précis, un délai ou la disponibilité d’une pièce nécessitent une inspection technique sur site ou la vérification du numéro de série. Nous ne communiquons donc aucune estimation avant examen. Envoyez votre demande et votre quartier en Arabie saoudite sur WhatsApp (0592351040).',
    designPricing:
      'Le tarif et la durée dépendent de la surface réelle, de la portée du projet et des matériaux choisis après visite. Nous ne donnons pas d’estimation chiffrée préalable. Envoyez vos détails via WhatsApp (0592351040).',
    techSectors:
      'Flow Tech intervient en Arabie saoudite dans cinq secteurs : Résidentiel (villas et résidences), Commercial (showrooms et plazas), Bureaux et sièges sociaux, Hôtellerie et restauration, et Installations publiques ou privées.',
    techWork:
      'Références mentionnées sur le site :\n• Construction / Contrats : Ruzaiq Al-Jedrawi, ROSHN — Retal Airport Project.\n• Maintenance et exploitation : Aljabr Trading Company, Kia Aljabr, Lynk & Co, JMC Aljabr, Shawarma Raghid, Shawarma Soqrat Al-Baha.',
    techQuoteInfo:
      'Pour préparer un devis officiel précis avec Flow Tech, veuillez indiquer :\n• Le quartier en Arabie saoudite.\n• Le type de bien ou de secteur.\n• Une brève description du besoin ou de la panne.\n• Pour une pièce détachée ou rare : une photo de la plaque signalétique / du numéro de série.',
    techVisit:
      'Étapes pour demander une visite :\n1) Envoi de la demande sur WhatsApp avec quartier et type de site.\n2) Inspection technique sur place ou vérification du numéro de série.\n3) Proposition écrite précisant la portée, les alternatives approuvées et la durée prévue.\n4) Exécution organisée avec suivi de maintenance.',
    techParts:
      'Flow Tech assure la fourniture de pièces d’origine et de pièces rares après vérification du numéro de série via des fournisseurs agréés. Toute présentation sur le site ne constitue pas une garantie préalable de stock.',
    techDefault:
      'Services principaux de Flow Tech en Arabie saoudite :\n• Gestion des installations et exploitation planifiée.\n• Maintenance préventive et d’urgence (CVC, électricité, plomberie, mécanique).\n• Fourniture de pièces d’origine et rares.\n• Exploitation intelligente et efficacité énergétique.\n• Travaux techniques et contractualisation.\n\nPour poursuivre : WhatsApp (0592351040).',
    designLandscapeDiff:
      'En bref : l’aménagement paysager (Landscape) couvre le végétal adapté au climat de Arabie saoudite, l’irrigation et l’éclairage extérieur, tandis que le Hardscape concerne les éléments minéraux (allées en pierre et basalte, assises intégrées, marches). Nos produits incluent aussi cuisines, piscines, jardins et fontaines (toutes les images sont des rendus 3D illustratifs).',
    designMaintainable:
      'Un « Design maintenable » signifie que chaque choix esthétique passe un test pratique avant exécution : résistance au climat de Arabie saoudite, accès facile à la climatisation et à l’électricité sans casser les finitions, et disponibilité future des pièces.',
    designStart:
      'Pour démarrer un projet avec Flow Design, partagez :\n• La catégorie souhaitée (intérieur, façade, paysage, hardscape, cuisine, piscine, jardin, fontaine).\n• Le quartier en Arabie saoudite et la surface approximative.\n• Le style préféré.\n• Un plan ou des photos actuelles si disponibles.',
    designCategories:
      'Nos produits comprennent huit catégories :\n• Design d’intérieur\n• Extérieur et façades\n• Paysage (Landscape)\n• Hardscape\n• Cuisines\n• Piscines\n• Jardins\n• Fontaines\n\n(Note de transparence : les visuels sont des rendus 3D illustratifs et non des projets réalisés documentés.)',
    designDefault:
      'Flow Design se concentre sur :\n• Design d’intérieur et exécution intégrée.\n• Design extérieur et façades architecturales.\n• Landscape et hardscape.\n• Conseil, supervision et travaux.\n• Cuisines, piscines, jardins et fontaines.\n\nContinuez sur WhatsApp (0592351040).',
  },
  es: {
    techPricing:
      'Un precio exacto, plazo o disponibilidad de repuestos requiere inspección técnica en sitio o revisión del número de serie, por lo que no ofrecemos estimaciones previas. Envía tu solicitud y barrio en Arabia Saudita por WhatsApp (0592351040).',
    designPricing:
      'El presupuesto y la duración dependen del área real, el alcance y los materiales seleccionados tras la visita. No estimamos cifras antes de revisar el proyecto. Comparte los detalles por WhatsApp (0592351040).',
    techSectors:
      'Flow Tech atiende proyectos en Arabia Saudita en cinco sectores: Residencial (villas y complejos), Comercial (salas de exposición y plazas), Oficinas y sedes corporativas, Hospitalidad y restaurantes, e Instalaciones públicas y privadas.',
    techWork:
      'Trabajos previos indicados en el sitio:\n• Contratación: Ruzaiq Al-Jedrawi, ROSHN — Retal Airport Project.\n• Mantenimiento y operación: Aljabr Trading Company, Kia Aljabr, Lynk & Co, JMC Aljabr, Shawarma Raghid, Shawarma Soqrat Al-Baha.',
    techQuoteInfo:
      'Para preparar una cotización oficial con Flow Tech, envía:\n• El barrio/ubicación en Arabia Saudita.\n• Tipo de propiedad o sector.\n• Breve descripción del problema o alcance.\n• Para repuestos o piezas raras: foto de la placa o número de serie si está disponible.',
    techVisit:
      'Pasos para solicitar inspección:\n1) Enviar solicitud por WhatsApp con tipo de sitio, barrio y necesidad.\n2) Inspección técnica o revisión del número de serie.\n3) Propuesta formal escrita con alcance, alternativas y duración prevista.\n4) Ejecución organizada y registro técnico.',
    techParts:
      'Flow Tech gestiona el suministro de repuestos originales y piezas raras tras verificar el número de serie mediante proveedores aprobados. La mención en la web no garantiza stock previo.',
    techDefault:
      'Servicios principales de Flow Tech en Arabia Saudita:\n• Gestión de instalaciones y operación programada.\n• Mantenimiento preventivo y de emergencia (HVAC, electricidad, fontanería, mecánica).\n• Suministro de repuestos originales y piezas raras.\n• Operación inteligente y eficiencia energética.\n• Contratación técnica.\n\nContinúa por WhatsApp (0592351040).',
    designLandscapeDiff:
      'De forma simple: Landscape se enfoca en vegetación adaptada al clima de Arabia Saudita, riego e iluminación exterior; Hardscape en elementos sólidos como caminos de piedra y basalto, asientos integrados y escalones. También diseñamos cocinas, piscinas, jardines y fuentes (todas las imágenes son renders 3D ilustrativos).',
    designMaintainable:
      'Diseño Mantenible significa validar cada decisión estética antes de ejecutar: resistencia al clima de Arabia Saudita, acceso sencillo al aire acondicionado y la electricidad sin demoler acabados, y disponibilidad futura de luminarias y accesorios.',
    designStart:
      'Para iniciar un proyecto con Flow Design, comparte:\n• Categoría deseada (interior, fachada, paisaje, hardscape, cocina, piscina, jardín, fuente).\n• Ubicación en Arabia Saudita y superficie aproximada.\n• Estilo preferido.\n• Plano o fotos actuales si están disponibles.',
    designCategories:
      'Nuestros productos abarcan ocho categorías:\n• Diseño interior\n• Exterior y fachadas\n• Landscape\n• Hardscape\n• Cocinas\n• Piscinas\n• Jardines\n• Fuentes\n\n(Nota de transparencia: las imágenes son renders 3D ilustrativos, no proyectos ejecutados documentados.)',
    designDefault:
      'Flow Design ofrece:\n• Diseño interior y ejecución integral.\n• Diseño exterior y fachadas arquitectónicas.\n• Landscape y hardscape.\n• Consultoría y contratación.\n• Cocinas, piscinas, jardines y fuentes.\n\nEscríbenos por WhatsApp (0592351040).',
  },
  it: {
    techPricing:
      'Un preventivo accurato, i tempi o la disponibilità dei ricambi richiedono un sopralluogo tecnico o la verifica del numero di serie, quindi non forniamo stime anticipate. Invia la richiesta e il quartiere di Arabia Saudita su WhatsApp (0592351040).',
    designPricing:
      'Prezzi e durata dipendono dalla superficie reale, dall’ambito del lavoro e dai materiali scelti dopo il sopralluogo. Non indichiamo cifre prima della valutazione. Condividi i dettagli su WhatsApp (0592351040).',
    techSectors:
      'Flow Tech opera a Arabia Saudita in cinque settori: Residenziale (ville e complessi), Commerciale (showroom e piazze), Uffici e sedi aziendali, Ospitalità e ristorazione, e Strutture pubbliche e private.',
    techWork:
      'Collaborazioni precedenti indicate sul sito:\n• Appalti / Costruzioni: Ruzaiq Al-Jedrawi, ROSHN — Retal Airport Project.\n• Manutenzione e gestione: Aljabr Trading Company, Kia Aljabr, Lynk & Co, JMC Aljabr, Shawarma Raghid, Shawarma Soqrat Al-Baha.',
    techQuoteInfo:
      'Per un preventivo ufficiale da Flow Tech, invia:\n• Il quartiere a Arabia Saudita.\n• Tipo di immobile o settore.\n• Breve descrizione del problema o del servizio richiesto.\n• Per ricambi o pezzi rari: foto della targhetta/numero di serie se disponibile.',
    techVisit:
      'Passaggi per richiedere un sopralluogo:\n1) Invio richiesta su WhatsApp con tipo di sito e quartiere.\n2) Sopralluogo tecnico o verifica del numero di serie.\n3) Proposta scritta formale con ambito, alternative approvate e durata prevista.\n4) Esecuzione organizzata con note operative.',
    techParts:
      'Flow Tech fornisce ricambi originali e pezzi rari dopo la verifica del numero di serie tramite fornitori approvati. La presenza sul sito non costituisce garanzia preventiva di disponibilità.',
    techDefault:
      'Servizi principali di Flow Tech a Arabia Saudita:\n• Gestione strutture e conduzione programmata.\n• Manutenzione preventiva e di emergenza (HVAC, impianti elettrici, idraulica, meccanica).\n• Fornitura di ricambi originali e rari.\n• Gestione intelligente ed efficienza energetica.\n• Appalti tecnici.\n\nProsegui su WhatsApp (0592351040).',
    designLandscapeDiff:
      'In sintesi: Landscape riguarda verde, piante adatte al clima di Arabia Saudita, irrigazione e illuminazione esterna; Hardscape riguarda elementi costruttivi come percorsi in pietra e basalto, sedute integrate e gradini. Includiamo anche cucine, piscine, giardini e fontane (tutte le immagini sono render 3D illustrativi).',
    designMaintainable:
      'Design Mantenibile significa che ogni scelta estetica supera un controllo pratico prima dell’esecuzione: resistenza al clima di Arabia Saudita, facile accesso a impianti AC ed elettrici senza demolizioni e reperibilità futura dei ricambi.',
    designStart:
      'Per iniziare un progetto con Flow Design, condividi:\n• Categoria desiderata (interni, facciata, landscape, hardscape, cucina, piscina, giardino, fontana).\n• Quartiere a Arabia Saudita e superficie indicativa.\n• Stile preferito.\n• Planimetria o foto attuali se disponibili.',
    designCategories:
      'I nostri prodotti comprendono otto categorie:\n• Design d’interni\n• Esterni e facciate\n• Landscape\n• Hardscape\n• Cucine\n• Piscine\n• Giardini\n• Fontane\n\n(Nota di trasparenza: le immagini sono render 3D illustrativi, non progetti eseguiti documentati.)',
    designDefault:
      'Flow Design si occupa di:\n• Design d’interni ed esecuzione integrata.\n• Design esterno e facciate architettoniche.\n• Landscape e hardscape.\n• Consulenza e appalti.\n• Cucine, piscine, giardini e fontane.\n\nScrivici su WhatsApp (0592351040).',
  },
};

export function buildFallbackAnswer(
  assistant: AssistantId,
  question: string,
  lang: LangCode = 'ar'
): { reply: string; suggestWhatsApp: boolean } {
  const q = question.toLowerCase();
  const copy = FALLBACKS[SUPPORTED_LANGS.includes(lang) ? lang : 'ar'];

  if (needsWhatsAppHandoff(q) && !QUOTE_INFO_RE.test(q)) {
    return {
      reply: stripMarkdown(assistant === 'tech' ? copy.techPricing : copy.designPricing),
      suggestWhatsApp: true,
    };
  }

  if (assistant === 'tech') {
    if (/(قطاع|منازل|فلل|مكاتب|مطاعم|تجاري|ضياف|منشآت|sector|residential|commercial|office|hospitality|सेक्टर|आवासीय|شعبے|رہائشی|secteur|résidentiel|sector|residencial|settore|residenziale)/.test(q)) {
      return { reply: stripMarkdown(copy.techSectors), suggestWhatsApp: false };
    }
    if (/(أعمال|اعمال|سابق|مشاريع|عملاء|رزيق|روشن|الجبر|كيا|لينك|jmc|شاورما|previous|portfolio|client|roshn|kia|lynk|पूर्व|سابقہ|références|travaux|previos|precedenti)/.test(q)) {
      return { reply: stripMarkdown(copy.techWork), suggestWhatsApp: false };
    }
    if (QUOTE_INFO_RE.test(q)) {
      return { reply: stripMarkdown(copy.techQuoteInfo), suggestWhatsApp: true };
    }
    if (/(زيارة|معاينة|طلب|كيف\s*أبدأ|حجز|واتساب|تواصل|visit|inspection|request|book|how\s*to\s*start|निरीक्षण|معائنہ|visite|inspection|visita|sopralluogo)/.test(q)) {
      return { reply: stripMarkdown(copy.techVisit), suggestWhatsApp: true };
    }
    if (/(قطع|نادرة|غيار|توريد|spare|rare|part|supply|पुर्जे|اسپیئر|pièce|pièces|repuesto|pieza|ricambi|pezzi)/.test(q)) {
      return { reply: stripMarkdown(copy.techParts), suggestWhatsApp: true };
    }
    return { reply: stripMarkdown(copy.techDefault), suggestWhatsApp: true };
  }

  if (/(لاندسكيب|هاردسكيب|فرق|حدائق|نوافير|مسابح|مطابخ|landscape|hardscape|diff|kitchen|pool|garden|fountain|लैंडस्केप|لینڈ|paysage|paisaje|paesaggio)/.test(q)) {
    return { reply: stripMarkdown(copy.designLandscapeDiff), suggestWhatsApp: false };
  }
  if (/(يُصان|يصان|معنى|منهجية|مفهوم|maintainable|concept|mean|रखरखाव|قابل|maintenable|mantenible|mantenibile)/.test(q)) {
    return { reply: stripMarkdown(copy.designMaintainable), suggestWhatsApp: false };
  }
  if (/(بدء|مطلوب|تجهيز|كيف\s*أبدأ|ابدأ|استشارة|start|begin|consult|शुरू|شروع|démarrer|commencer|empezar|iniciar|iniziare)/.test(q)) {
    return { reply: stripMarkdown(copy.designStart), suggestWhatsApp: true };
  }
  if (/(فئات|منتجات|معرض|تصاميم|خدمات|categor|product|gallery|श्रेणी|زمرے|catégor|produit|categorí|producto|categori|prodott)/.test(q)) {
    return { reply: stripMarkdown(copy.designCategories), suggestWhatsApp: true };
  }
  return { reply: stripMarkdown(copy.designDefault), suggestWhatsApp: true };
}

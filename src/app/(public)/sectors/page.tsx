'use client';

import React from 'react';
import AnimatedCounter from '@/components/common/AnimatedCounter';
import { Phone, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from '@/components/common/SocialIcons';

export default function SectorsPage() {
  return (
    <div className="w-full">
      <div className="flex flex-col w-full">
        {/*  Top Hero Header / Architectural Orientation  */}
        <section className="relative w-full bg-primary-container text-on-primary py-space-3xl overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern height="48" id="arch-grid" patternUnits="userSpaceOnUse" width="48">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="0.75"></path>
                </pattern>
              </defs>
              <rect fill="url(#arch-grid)" height="100%" width="100%"></rect>
            </svg>
          </div>
          <div className="max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
              <div className="lg:col-span-7 flex flex-col gap-space-md">
                <div className="inline-flex items-center gap-space-xs bg-secondary-fixed/10 text-secondary-fixed px-space-md py-space-xs rounded-full self-start">
                  <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                  <span className="font-label-md text-label-md">القطاعات المتخصصة والمنشآت الذكية</span>
                </div>
                <h1 className="font-headline-xl text-headline-xl text-on-primary font-bold leading-tight">
                  حلول مخصصة تلبي متطلبات قطاعك <span className="text-secondary-container">بدقة واحترافية</span>
                </h1>
                <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl leading-relaxed">
                  ندرك أن لكل منشأة استراتيجية أولوياتها الفنية والتشغيلية الصارمة. في «فلو تيك» نحوّل إدارة المرافق من عبء تشغيلي متكرر إلى ميزة تنافسية تدعم استمرارية الأعمال وترفع القيمة الرأسمالية لمنشأتك في المملكة.
                </p>
                <div className="pt-space-sm flex flex-wrap items-center gap-space-lg">
                  <div className="flex items-center gap-space-xs text-on-primary">
                    <span className="material-symbols-outlined text-secondary-container">verified</span>
                    <span className="font-label-md text-label-md">معايير هندسية متوافقة مع كود البناء السعودي</span>
                  </div>
                  <div className="flex items-center gap-space-xs text-on-primary">
                    <span className="material-symbols-outlined text-secondary-container">speed</span>
                    <span className="font-label-md text-label-md">اتفاقيات مستوى خدمة (SLA) ملزمة بدقة 15-30 دقيقة</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-xl overflow-hidden shadow-2xl bg-surface-container-highest/5">
                  <img className="w-full h-[360px] object-cover" data-alt="Saudi professional engineers in smart facility control room with high tech dashboard screens monitoring HVAC systems and commercial property operations, wearing high-visibility engineering uniforms with Flow Tech badges, modern architectural aesthetic in Riyadh." src="/images/saudi-facilities.png"  width={1200} height={800} loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 right-4 left-4 p-space-md rounded-lg bg-primary/80 backdrop-blur-md text-on-primary flex items-center justify-between">
                    <div>
                      <p className="font-label-sm text-label-sm text-on-primary-container">مراكز المراقبة الموحدة</p>
                      <p className="font-headline-sm text-headline-sm text-on-primary">تشغيل مركزي 24/7</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">sensors</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*  Sector Navigation Strip (Sticky Functional Bar)  */}
        <section className="w-full bg-surface-container-low shadow-sm sticky top-20 z-40">
          <div className="max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin">
            <div className="flex items-center justify-between overflow-x-auto py-space-sm gap-space-md no-scrollbar">
              <span className="font-label-sm text-label-sm text-on-surface-variant font-bold whitespace-nowrap pl-space-sm">انتقل للقطاع:</span>
              <a className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface text-on-surface hover:text-secondary hover:bg-surface-container transition-[transform,opacity] whitespace-nowrap shadow-sm" href="#sector-real-estate">
                <span className="material-symbols-outlined text-[18px]">apartment</span>
                <span className="font-label-md text-label-md">المجمعات العقارية والأملاك</span>
              </a>
              <a className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface text-on-surface hover:text-secondary hover:bg-surface-container transition-[transform,opacity] whitespace-nowrap shadow-sm" href="#sector-medical">
                <span className="material-symbols-outlined text-[18px]">local_hospital</span>
                <span className="font-label-md text-label-md">المراكز والعيادات الطبية</span>
              </a>
              <a className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface text-on-surface hover:text-secondary hover:bg-surface-container transition-[transform,opacity] whitespace-nowrap shadow-sm" href="#sector-corporate">
                <span className="material-symbols-outlined text-[18px]">corporate_fare</span>
                <span className="font-label-md text-label-md">المقرات والمكاتب المؤسسية</span>
              </a>
              <a className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface text-on-surface hover:text-secondary hover:bg-surface-container transition-[transform,opacity] whitespace-nowrap shadow-sm" href="#sector-fnb">
                <span className="material-symbols-outlined text-[18px]">restaurant</span>
                <span className="font-label-md text-label-md">المطاعم والمقاهي (F&amp;B)</span>
              </a>
            </div>
          </div>
        </section>
        {/*  Detailed Sectors Showcase  */}
        <section className="w-full py-space-3xl flex flex-col gap-space-3xl bg-surface">
          <div className="max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin w-full flex flex-col gap-space-3xl">
            {/*  Sector 1: Real Estate & Properties  */}
            <div className="bg-surface-container-lowest rounded-xl p-space-xl lg:p-space-2xl shadow-sm" id="sector-real-estate">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-start">
                <div className="lg:col-span-6 flex flex-col gap-space-md">
                  <div className="flex items-center gap-space-xs text-secondary">
                    <span className="material-symbols-outlined text-[24px]">apartment</span>
                    <span className="font-label-md text-label-md font-bold uppercase tracking-wider">القطاع السكني والتجاري المشترك</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">
                    المجمعات العقارية، الأبراج وإدارة الأملاك
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    إدارة الأصول العقارية تتطلب حماية القيمة الاستثمارية مع ضمان أعلى معدلات رضا السكان والمستأجرين. نوفّر برامج متكاملة للإشراف والصيانة تمنع تدهور المرافق المشتركة وتعزز سمعة المجمع.
                  </p>
                  <div className="mt-space-sm bg-surface-container-low p-space-lg rounded-xl">
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-space-sm flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-secondary">checklist_rtl</span>
                      نطاق العمل المتخصص
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>الصيانة الوقائية لشبكات المصاعد والسلالم الكهربائية بالتعاون مع الوكلاء</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>فحص محطات الضخ، الخزانات العلوية وشبكات الري الأوتوماتيكية</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>صيانة أنظمة الإنارة المشتركة وتوليد الطاقة البديلة للواجهات</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>إدارة بوابات المركبات الذكية وكاميرات المراقبة الأمنية</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-space-sm pt-space-xs">
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">حماية القيمة السوقية</span>
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">عقود اتحاد الملاك</span>
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">استجابة بلاغات السكان &lt; 30 دقيقة</span>
                  </div>
                </div>
                <div className="lg:col-span-6 flex flex-col gap-space-md">
                  <div className="relative rounded-xl overflow-hidden shadow-md">
                    <img className="w-full h-[320px] object-cover" data-alt="Modern luxury residential high-rise complex in Riyadh with pristine gardens, outdoor architectural lighting, glass facades, clean communal areas, and professional maintenance team performing inspections on water pumps and elevators." src="/images/saudi-facilities.png"  width={1200} height={800} loading="lazy" decoding="async" />
                    <div className="absolute top-4 left-4 bg-primary text-on-primary px-space-md py-space-xs rounded-full font-label-sm text-label-sm shadow">
                      أكثر من 45 مجمعاً مُداراً
                    </div>
                  </div>
                  <div className="bg-surface-container p-space-lg rounded-xl flex items-center justify-between card-hover-fx">
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">معدل رضا الملاك والمستأجرين</p>
                      <p className="font-headline-md text-headline-md text-primary font-bold font-mono">
                        <AnimatedCounter value="96.4%" />
                      </p>
                    </div>
                    <div className="h-10 w-px bg-outline-variant"></div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">انخفاض تكاليف الإصلاح الطارئ</p>
                      <p className="font-headline-md text-headline-md text-secondary font-bold font-mono">
                        <AnimatedCounter value="31%" />
                      </p>
                    </div>
                    <div className="h-10 w-px bg-outline-variant"></div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">فترة فحص المضخات</p>
                      <p className="font-headline-md text-headline-md text-primary font-bold">أسبوعياً</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*  Sector 2: Medical Clinics & Healthcare Centers  */}
            <div className="bg-surface-container-lowest rounded-xl p-space-xl lg:p-space-2xl shadow-sm card-hover-fx" id="sector-medical">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-start">
                <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-space-md">
                  <div className="relative rounded-xl overflow-hidden shadow-md">
                    <img className="w-full h-[320px] object-cover" data-alt="State-of-the-art medical clinic and hospital interior in Saudi Arabia showing clean room HVAC HEPA filtration duct inspection, sterile operating environment, ultra-clean clinical corridors, engineering team ensuring air quality standards." src="/images/specialized-hospital-riyadh.jpg"  width={1200} height={800} loading="lazy" decoding="async" />
                    <div className="absolute top-4 left-4 bg-error text-on-error px-space-md py-space-xs rounded-full font-label-sm text-label-sm shadow">
                      حرج تشغيلياً (Critical Facility)
                    </div>
                  </div>
                  <div className="bg-surface-container p-space-lg rounded-xl flex items-center justify-between card-hover-fx">
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">استقرار التغذية الكهربائية (UPS)</p>
                      <p className="font-headline-md text-headline-md text-primary font-bold font-mono">
                        <AnimatedCounter value="99.99%" />
                      </p>
                    </div>
                    <div className="h-10 w-px bg-outline-variant"></div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">الامتثال لاشتراطات وزارة الصحة</p>
                      <p className="font-headline-md text-headline-md text-secondary font-bold font-mono">
                        <AnimatedCounter value="100%" />
                      </p>
                    </div>
                    <div className="h-10 w-px bg-outline-variant"></div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">كفاءة فلاتر الهواء HEPA</p>
                      <p className="font-headline-md text-headline-md text-primary font-bold">معتمدة</p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-space-md">
                  <div className="flex items-center gap-space-xs text-secondary">
                    <span className="material-symbols-outlined text-[24px]">local_hospital</span>
                    <span className="font-label-md text-label-md font-bold uppercase tracking-wider">الرعاية الصحية والمراكز الجراحية</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">
                    المراكز والعيادات الطبية التخصصية
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    المرافق الطبية لا تحتمل أي هامش للخطأ؛ توقف الطاقة أو تذبذب ضغط الهواء قد يهدد حياة المرضى. نطبّق بروتوكولات عزل وتعقيم صارمة تضمن استمرارية أجهزة الأشعة والرنين وتوافق غرف العمليات مع التراخيص الحكومية.
                  </p>
                  <div className="mt-space-sm bg-surface-container-low p-space-lg rounded-xl">
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-space-sm flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-secondary">checklist_rtl</span>
                      نطاق العمل الطبي الدقيق
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>معايرة فلاتر HEPA والتحكم بضغط الهواء الإيجابي والسلبي</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>أنظمة التوليد الاحتياطي المعزول لغرف الإنعاش والعمليات</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>إدارة شبكات الغازات الطبية وتدقيق الضغط والأنابيب</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>التوافق التام مع اشتراطات الدفاع المدني وهيئة الغذاء والدواء</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-space-sm pt-space-xs">
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">طواقم معتمدة طبياً</span>
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">سجلات تدقيق جاهزة للتفتيش</span>
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">مستويات ضجيج صفرية</span>
                  </div>
                </div>
              </div>
            </div>
            {/*  Sector 3: Corporate HQ & Offices  */}
            <div className="bg-surface-container-lowest rounded-xl p-space-xl lg:p-space-2xl shadow-sm" id="sector-corporate">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-start">
                <div className="lg:col-span-6 flex flex-col gap-space-md">
                  <div className="flex items-center gap-space-xs text-secondary">
                    <span className="material-symbols-outlined text-[24px]">corporate_fare</span>
                    <span className="font-label-md text-label-md font-bold uppercase tracking-wider">قطاع الأعمال والشركات الكبرى</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">
                    المقرات الرئيسية والمكاتب المؤسسية
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    توفير بيئة عمل محفزة وخالية من الإزعاج الصوتي أو الحراري هو ركيزة الإنتاجية المؤسسية. نعتمد جدول صيانة ذكي خارج ساعات العمل ونستخدم أنظمة إنترنت الأشياء (IoT) للتحكم الدقيق بدرجات الحرارة وجودة الهواء الداخلي.
                  </p>
                  <div className="mt-space-sm bg-surface-container-low p-space-lg rounded-xl">
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-space-sm flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-secondary">checklist_rtl</span>
                      نطاق العمل المؤسسي
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>موازنة تدفق التكييف المركزي VAV و VRF لمنع تفاوت البرودة</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>الصيانة الوقائية لغرف السيرفرات (Data Centers) وغاز FM200</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>إدارة أنظمة التحكم بالدخول، الأبواب الذكية وشبكات الصوتيات</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>تنفيذ كامل لأعمال الصيانة الثقيلة ليلاً أو خلال عطلة نهاية الأسبوع</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-space-sm pt-space-xs">
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">صفر مقاطعة لأعمال الموظفين</span>
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">ترشيد استهلاك الكهرباء</span>
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">أنظمة المباني الذكية BMS</span>
                  </div>
                </div>
                <div className="lg:col-span-6 flex flex-col gap-space-md">
                  <div className="relative rounded-xl overflow-hidden shadow-md">
                    <img className="w-full h-[320px] object-cover" data-alt="Sophisticated modern corporate office headquarters in King Abdullah Financial District Riyadh with open plan wooden acoustic panels, ergonomic workstations, central HVAC air diffusers, polished architectural finish, and IoT sensors." src="/images/saudi-facilities.png"  width={1200} height={800} loading="lazy" decoding="async" />
                    <div className="absolute top-4 left-4 bg-secondary text-on-secondary px-space-md py-space-xs rounded-full font-label-sm text-label-sm shadow">
                      بيئات عمل مستدامة
                    </div>
                  </div>
                  <div className="bg-surface-container p-space-lg rounded-xl flex items-center justify-between card-hover-fx">
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">توفير فاتورة التكييف والإنارة</p>
                      <p className="font-headline-md text-headline-md text-secondary font-bold font-mono">
                        <AnimatedCounter value="24%" />
                      </p>
                    </div>
                    <div className="h-10 w-px bg-outline-variant"></div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">انضباط ساعات الصيانة الهادئة</p>
                      <p className="font-headline-md text-headline-md text-primary font-bold font-mono">
                        <AnimatedCounter value="100%" />
                      </p>
                    </div>
                    <div className="h-10 w-px bg-outline-variant"></div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">سرعة معالجة التذاكر</p>
                      <p className="font-headline-md text-headline-md text-primary font-bold">18 دقيقة</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*  Sector 4: Restaurants & Cafes (F&B)  */}
            <div className="bg-surface-container-lowest rounded-xl p-space-xl lg:p-space-2xl shadow-sm card-hover-fx" id="sector-fnb">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-start">
                <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-space-md">
                  <div className="relative rounded-xl overflow-hidden shadow-md">
                    <img className="w-full h-[320px] object-cover" data-alt="Commercial restaurant kitchen and high end cafe dining space in Saudi Arabia, industrial stainless steel equipment, commercial exhaust hoods, walk in freezer refrigeration units, pristine hygiene and technical compliance." src="/images/saudi-facilities.png"  width={1200} height={800} loading="lazy" decoding="async" />
                    <div className="absolute top-4 left-4 bg-tertiary-container text-tertiary-fixed px-space-md py-space-xs rounded-full font-label-sm text-label-sm shadow">
                      استجابة طارئة خلال 45 دقيقة
                    </div>
                  </div>
                  <div className="bg-surface-container p-space-lg rounded-xl flex items-center justify-between card-hover-fx">
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">حماية من تلف المخزون المبرد</p>
                      <p className="font-headline-md text-headline-md text-primary font-bold font-mono">
                        <AnimatedCounter value="100%" />
                      </p>
                    </div>
                    <div className="h-10 w-px bg-outline-variant"></div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">خفض توقف الطهي والمبيعات</p>
                      <p className="font-headline-md text-headline-md text-secondary font-bold font-mono">
                        <AnimatedCounter value="42%" />
                      </p>
                    </div>
                    <div className="h-10 w-px bg-outline-variant"></div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">تنظيف مجاري الشفط</p>
                      <p className="font-headline-md text-headline-md text-primary font-bold">شهرياً</p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-space-md">
                  <div className="flex items-center gap-space-xs text-secondary">
                    <span className="material-symbols-outlined text-[24px]">restaurant</span>
                    <span className="font-label-md text-label-md font-bold uppercase tracking-wider">قطاع الأغذية والضيافة والتجزئة</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">
                    المطاعم والمقاهي وسلاسل الـ F&amp;B
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    في قطاع الضيافة، تعطل غرفة تبريد واحدة لساعتين قد يكلف المنشأة عشرات الآلاف، وانسداد الشفاط يهدد بإيقاف التشغيل بقرار بلدي. نوفر فرق تدخل سريع متخصصة في المعدات التجارية والسباكة الثقيلة والغاز المركزي.
                  </p>
                  <div className="mt-space-sm bg-surface-container-low p-space-lg rounded-xl">
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-space-sm flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-secondary">checklist_rtl</span>
                      نطاق العمل للمطابخ والمقاهي
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>صيانة غرف التجميد والتبريد (Cold Rooms) ومحركات الضاغط</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>تنظيف ومعالجة شفاطات المداخن ومصائد الشحوم (Grease Traps)</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>معايرة شبكات الغاز المركزي ومحابس الأمان ضد التسريب</span>
                      </li>
                      <li className="flex items-start gap-space-xs">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>تسليك وصيانة خطوط الصرف التجاري المرتفعة بالضغط المائي العالي</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-space-sm pt-space-xs">
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">فرق متنقلة 24/7</span>
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">مطابقة متطلبات سلامة الغذاء والبلديات</span>
                    <span className="px-space-md py-space-xs rounded-full bg-secondary-fixed/30 text-on-secondary-fixed font-label-sm text-label-sm">قطع غيار غرف التبريد الفورية</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*  Performance & Case Studies Metric Section  */}
        <section className="w-full bg-primary-container text-on-primary py-space-3xl">
          <div className="max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-lg mb-space-2xl">
              <div>
                <span className="font-label-md text-label-md text-secondary-container font-bold">دراسات حالة ونتائج ميدانية</span>
                <h2 className="font-headline-xl text-headline-xl font-bold mt-space-xs text-on-primary">
                  أثر حلول فلو تيك بالأرقام الدقيقة
                </h2>
              </div>
              <p className="font-body-md text-body-md text-on-primary-container max-w-md">
                تحليل مقارن لأداء أكثر من منشآت وموقع عمل في مدينة الرياض خلال حسب ضمان المصنع من تطبيق نموذج الصيانة الاستباقية.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
              {/*  Metric Card 1  */}
              <div className="bg-primary/40 rounded-2xl p-space-xl flex flex-col justify-between card-hover-fx-dark border border-white/10 hover:border-[#0EA5E9]/50 transition-[transform,opacity] duration-300">
                <div>
                  <div className="flex items-center justify-between mb-space-md">
                    <span className="font-label-sm text-label-sm text-secondary-fixed bg-secondary-fixed/10 px-space-sm py-space-xs rounded">مجمع أبراج العليا المكتبي</span>
                    <span className="material-symbols-outlined text-secondary-container">trending_down</span>
                  </div>
                  <div className="font-display-hero text-display-hero font-bold text-on-primary mb-space-xs leading-none font-mono">
                    <AnimatedCounter value="35%" />
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-primary mb-space-sm font-semibold">خفض تكاليف الأعطال المفاجئة</h3>
                  <p className="font-body-sm text-body-sm text-on-primary-container">
                    عبر تطبيق الحساسات الذكية ونظام المراقبة لشبكة الـ Chiller المركزي، تم التنبؤ بـ 19 عطلاً ميكانيكياً قبل توقفها بالكامل.
                  </p>
                </div>
                <div className="mt-space-lg pt-space-md bg-primary-container/40">
                  <div className="flex justify-between text-on-primary-container font-label-sm text-label-sm mb-1">
                    <span>قبل التعاقد</span>
                    <span className="text-secondary-fixed font-bold">بعد تطبيق فلو تيك</span>
                  </div>
                  <div className="w-full bg-surface-container-highest/20 h-2 rounded-full overflow-hidden flex">
                    <div className="bg-secondary-container h-full w-[65%] rounded-full"></div>
                  </div>
                </div>
              </div>
              {/*  Metric Card 2  */}
              <div className="bg-primary/40 rounded-2xl p-space-xl flex flex-col justify-between card-hover-fx-dark border border-white/10 hover:border-[#0EA5E9]/50 transition-[transform,opacity] duration-300">
                <div>
                  <div className="flex items-center justify-between mb-space-md">
                    <span className="font-label-sm text-label-sm text-secondary-fixed bg-secondary-fixed/10 px-space-sm py-space-xs rounded">مجمع عيادات تخصصية بالرياض</span>
                    <span className="material-symbols-outlined text-secondary-container">bolt</span>
                  </div>
                  <div className="font-display-hero text-display-hero font-bold text-on-primary mb-space-xs leading-none font-mono">
                    <AnimatedCounter value="22%" />
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-primary mb-space-sm font-semibold">رفع كفاءة وترشيد الطاقة</h3>
                  <p className="font-body-sm text-body-sm text-on-primary-container">
                    إعادة برمجة مجسات الحرارة وأجهزة التشغيل الآلي للمبنى حققت وفراً مباشراً في فواتير الطاقة مع تحسين جودة الهواء النقي.
                  </p>
                </div>
                <div className="mt-space-lg pt-space-md bg-primary-container/40">
                  <div className="flex justify-between text-on-primary-container font-label-sm text-label-sm mb-1">
                    <span>استهلاك معتاد</span>
                    <span className="text-secondary-fixed font-bold">استهلاك أمثل</span>
                  </div>
                  <div className="w-full bg-surface-container-highest/20 h-2 rounded-full overflow-hidden flex">
                    <div className="bg-secondary-container h-full w-[78%] rounded-full"></div>
                  </div>
                </div>
              </div>
              {/*  Metric Card 3  */}
              <div className="bg-primary/40 rounded-2xl p-space-xl flex flex-col justify-between card-hover-fx-dark border border-white/10 hover:border-[#0EA5E9]/50 transition-[transform,opacity] duration-300">
                <div>
                  <div className="flex items-center justify-between mb-space-md">
                    <span className="font-label-sm text-label-sm text-secondary-fixed bg-secondary-fixed/10 px-space-sm py-space-xs rounded">سلسلة مطاعم كبرى (26 فرعاً)</span>
                    <span className="material-symbols-outlined text-secondary-container">alarm_on</span>
                  </div>
                  <div className="font-display-hero text-display-hero font-bold text-on-primary mb-space-xs leading-none font-mono">
                    <AnimatedCounter value="99.6%" />
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-primary mb-space-sm font-semibold">استمرارية تشغيل خطوط الإنتاج</h3>
                  <p className="font-body-sm text-body-sm text-on-primary-container">
                    عقود استجابة طوارئ في أقل من ساعة ومخزون قطع غيار مخصص لثلاجات التجميد منع أي هدر للمواد الغذائية طوال العام.
                  </p>
                </div>
                <div className="mt-space-lg pt-space-md bg-primary-container/40">
                  <div className="flex justify-between text-on-primary-container font-label-sm text-label-sm mb-1">
                    <span>زمن الاستجابة السابق: 4.5 س</span>
                    <span className="text-secondary-fixed font-bold">فلو تيك: 42 دقيقة</span>
                  </div>
                  <div className="w-full bg-surface-container-highest/20 h-2 rounded-full overflow-hidden flex">
                    <div className="bg-secondary-container h-full w-[99%] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*  Interactive Assessment & Consultation Booking Section  */}
        <section className="w-full py-space-3xl bg-surface-container-low">
          <div className="max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin">
            <div className="bg-surface-container-lowest rounded-xl shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/*  Informational / Direct contact side with Dedicated Framed Photo & High-Contrast Typography  */}
                <div className="lg:col-span-5 bg-[#0D2137] text-white p-5 sm:p-8 flex flex-col justify-between rounded-t-xl lg:rounded-t-none lg:rounded-r-xl relative overflow-hidden pattern-blueprint-dark border-b lg:border-b-0 lg:border-l border-white/10">

                  <div>
                    {/* 1. Dedicated Architectural Photo Header (Framed, Crisp, Never Obstructing Text) */}
                    <div className="relative rounded-2xl overflow-hidden h-48 sm:h-56 w-full shadow-lg border border-white/15 group mb-6 bg-slate-900">
                      <img
                        src="/images/engineers-team.png"
                        alt="فريق مستشاري فلو تيك الهندسي لغرفة العمليات المركزية بالرياض"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                       width={1200} height={800} loading="lazy" decoding="async" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/90 via-[#0D2137]/30 to-transparent pointer-events-none" />

                      {/* Floating Header Badges */}
                      <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 bg-[#075985] text-white text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full shadow-md border border-white/20">
                          <ShieldCheck className="w-3.5 h-3.5 stroke-[2]" />
                          <span>معاينة هندسية ميدانية مجانية بالرياض</span>
                        </span>
                      </div>

                      <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-white">
                        <span className="text-[11px] font-bold text-emerald-300 flex items-center gap-1.5 bg-[#0D2137]/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                          جاهزية فورية لزيارة موقعك
                        </span>
                        <span className="text-[10px] text-slate-300 font-mono">طاقم معتمد</span>
                      </div>
                    </div>

    {/* 2. High-Contrast Typography (100% Legible on Deep Luxury Navy Surface) */}
    <div className="space-y-3 mb-6">
      <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
        هل منشأتك جاهزة لرفع كفاءتها التشغيلية؟
      </h2>
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
        يقوم مستشارونا الهندسيون بزيارة موقعك بالرياض وإجراء تدقيق شامل للأصول، نظام التكييف، السباكة، وشبكات الإنذار مع تقديم تقرير مفصل بنقاط الضعف والتكلفة التقديرية.
      </p>
    </div>

                    {/* 3. Direct Quick Action Cards (Call + WhatsApp) */}
                    <div className="flex flex-col gap-3">
                      <a
                        href="tel:0568514702"
                        className="flex items-center justify-between p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur-md transition group shadow-sm"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#075985] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                            <Phone className="w-5 h-5 stroke-[2]" />
                          </div>
                          <div>
                            <span className="text-[11px] text-slate-300 block font-semibold">اتصال هاتفي مباشر (غرفة العمليات)</span>
                            <span className="text-sm sm:text-base text-white font-bold font-mono dir-ltr group-hover:text-[#5bb8fe] transition">
                              056 851 4702
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] bg-white/10 text-slate-300 px-2 py-0.5 rounded font-mono">24/7</span>
                      </a>

                      <a
                        href="https://wa.me/966568514702"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/30 backdrop-blur-md transition group shadow-sm"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                            <WhatsAppIcon className="w-5 h-5" size={20} />
                          </div>
                          <div>
                            <span className="text-[11px] text-emerald-200 block font-semibold">واتساب المهندس المناوب الفوري</span>
                            <span className="text-sm sm:text-base text-emerald-400 font-bold font-mono dir-ltr group-hover:text-emerald-300 transition">
                              +966 56 851 4702
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-bold">رد فوري</span>
                      </a>
                    </div>
                  </div>

                  {/* 4. Official NDA & Confidentiality Guarantee */}
                  <div className="pt-6 mt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 text-slate-300 text-xs bg-black/30 p-2.5 rounded-xl border border-white/10">
                      <ShieldCheck className="w-4 h-4 text-[#0EA5E9] shrink-0 stroke-[2]" />
                      <span className="leading-tight">بيانات منشأتكم مشمولة باتفاقية سرية وعدم إفصاح رسمية (NDA).</span>
                    </div>
                  </div>
                </div>
                {/*  Interactive Request Form  */}
                <div className="lg:col-span-7 p-space-xl lg:p-space-2xl bg-surface-container-lowest">
                  <h3 className="font-headline-md text-headline-md text-primary font-bold mb-space-xs">
                    طلب استشارة وتدقيق فني لقطاعك
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg">
                    اختر قطاع منشأتك وسيتواصل معك المهندس المختص خلال ساعتي عمل كحد أقصى.
                  </p>
                  <form className="flex flex-col gap-space-md" id="sector-consultation-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-md text-label-md text-on-surface">الاسم الكريم</label>
                        <input className="bg-surface-container-low text-on-surface font-body-sm text-body-sm px-space-md py-space-sm rounded-lg outline-none focus:bg-surface focus:ring-2 focus:ring-secondary transition-[transform,opacity]" placeholder="مثال: م. سلطان السبيعي" required type="text" />
                      </div>
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-md text-label-md text-on-surface">رقم الجوال (السعودية)</label>
                        <input className="bg-surface-container-low text-on-surface font-body-sm text-body-sm px-space-md py-space-sm rounded-lg outline-none focus:bg-surface focus:ring-2 focus:ring-secondary transition-[transform,opacity]" placeholder="05xxxxxxxx" required type="tel" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-md text-label-md text-on-surface">قطاع المنشأة</label>
                        <select className="bg-surface-container-low text-on-surface font-body-sm text-body-sm px-space-md py-space-sm rounded-lg outline-none focus:bg-surface focus:ring-2 focus:ring-secondary transition-[transform,opacity]">
                          <option value="real-estate">المجمعات العقارية والأملاك</option>
                          <option value="medical">المراكز والعيادات الطبية</option>
                          <option value="corporate">المقرات والمكاتب المؤسسية</option>
                          <option value="fnb">المطاعم والمقاهي (F&amp;B)</option>
                          <option value="other">قطاع تجاري آخر</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-md text-label-md text-on-surface">المدينة والموقع</label>
                        <select className="bg-surface-container-low text-on-surface font-body-sm text-body-sm px-space-md py-space-sm rounded-lg outline-none focus:bg-surface focus:ring-2 focus:ring-secondary transition-[transform,opacity]">
                          <option value="riyadh">منطقة الرياض</option>
                          <option value="jeddah">الرياض ومكة المكرمة</option>
                          <option value="eastern">المنطقة الرياض (الرياض، الرياض)</option>
                          <option value="other">منطقة أخرى بالمملكة</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <label className="font-label-md text-label-md text-on-surface">تفاصيل إضافية عن المنشأة والتحديات الحالية</label>
                      <textarea className="bg-surface-container-low text-on-surface font-body-sm text-body-sm px-space-md py-space-sm rounded-lg outline-none focus:bg-surface focus:ring-2 focus:ring-secondary transition-[transform,opacity]" placeholder="مساحة المنشأة التقريبية، التحديات الفنية الحالية (مثل التكييف، التبريد، كفاءة الطاقة...)" rows={3}></textarea>
                    </div>
                    <div className="flex items-center gap-space-xs">
                      <input className="w-4 h-4 rounded text-secondary" id="urgent-check" type="checkbox" />
                      <label className="font-label-sm text-label-sm text-on-surface-variant cursor-pointer" htmlFor="urgent-check">
                        طلب مستعجل: لدينا عطل تشغيلي حرج يتطلب زيارة خلال 24 ساعة.
                      </label>
                    </div>
                    <button className="w-full bg-secondary hover:bg-on-secondary-container text-on-secondary font-headline-sm text-headline-sm py-space-md rounded-lg shadow-md transition-[transform,opacity] flex items-center justify-center gap-space-sm cursor-pointer mt-space-sm" type="submit">
                      <span>تأكيد حجز المعاينة الميدانية</span>
                      <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <div className="hidden p-space-md bg-secondary-fixed/20 text-on-secondary-fixed rounded-lg text-center font-label-md text-label-md" id="consultation-success">
                      تم استلام طلبكم بنجاح! سيتواصل معكم كبير مهندسي القطاع في فلو تيك لترتيب موعد المعاينة.
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

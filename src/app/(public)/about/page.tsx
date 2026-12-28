'use client';

import React from 'react';
import AnimatedCounter from '@/components/common/AnimatedCounter';

export default function AboutPage() {
  return (
    <div className="w-full">
      <div className="flex flex-col w-full">
{/*  Hero Section  */}
<section className="relative w-full overflow-hidden bg-surface pt-space-2xl pb-space-3xl">
<div className="absolute inset-0 pointer-events-none opacity-40">
<div className="absolute -top-32 right-10 w-96 h-96 rounded-full bg-secondary-fixed filter blur-3xl"></div>
<div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-surface-container-high filter blur-3xl"></div>
</div>
<div className="relative max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin">
<div className="flex flex-col lg:flex-row items-start justify-between gap-space-2xl">
<div className="flex-1 max-w-2xl flex flex-col gap-space-lg">
<div className="inline-flex items-center gap-space-xs bg-surface-container-low px-space-md py-space-xs rounded-full shadow-sm">
<span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
<span className="font-label-sm text-label-sm text-secondary tracking-wide">صيانة وتشغيل وإدارة مرافق في الرياض</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary leading-tight">
            شريكك التشغيلي الموثوق.. نحو استدامة منشآتك وكفاءتها
          </h1>
<p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            في <span className="font-semibold text-primary">فلو تيك</span>، نتجاوز النمط التقليدي للصيانة لنبتكر مفهوماً هندسياً وتشغيلياً متكاملاً لإدارة المرافق والمنشآت الحيوية في المملكة العربية السعودية، مسخرين التقنيات المتقدمة لضمان استمرارية الأعمال وحماية القيمة الرأسمالية لأصولكم.
          </p>
<div className="flex flex-wrap items-center gap-space-md pt-space-sm">
<a className="inline-flex items-center justify-center bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-md text-label-md px-space-xl py-space-md rounded-lg shadow-md hover:shadow-xl transition-[transform,opacity] duration-300" href="/contact#book">
              استكشف خدماتنا التشغيلية
            </a>
<a className="inline-flex items-center justify-center bg-surface-container-lowest hover:bg-surface-container text-primary font-label-md text-label-md px-space-xl py-space-md rounded-lg shadow-sm transition-[transform,opacity] duration-300" href="/contact#book">
              تحميل الملف التعريفي (PDF)
            </a>
</div>
</div>
<div className="w-full lg:w-[460px] flex flex-col gap-space-md">
<div className="bg-surface-container-lowest rounded-xl p-space-xl shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">معايير الامتثال والجودة</span>
<span className="material-symbols-outlined text-secondary text-[22px]">verified</span>
</div>
<p className="font-body-md text-body-md text-on-surface">
              نظام تشغيلي متوافق مع الاشتراطات السعودية ومعايير كفاءة الطاقة، يعتمد التوثيق اللحظي لكل العمليات.
            </p>
<div className="flex items-center gap-space-md pt-space-xs text-on-surface-variant font-label-sm text-label-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
<span>سجل رقمي موثق</span>
</div>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
<span>ضمان 14 يومًا</span>
</div>
</div>
</div>
<div className="bg-primary-container text-on-primary rounded-xl p-space-lg shadow-sm flex items-center justify-between">
<div className="flex items-center gap-space-md">
<div className="w-12 h-12 rounded-lg bg-surface-container-highest/10 flex items-center justify-center">
<span className="material-symbols-outlined text-secondary-container text-[26px]">support_agent</span>
</div>
<div>
<p className="font-headline-sm text-headline-sm">مركز التحكم 24/7</p>
<p className="font-body-sm text-body-sm text-on-primary-container">استجابة طارئة للمنشآت الحيوية</p>
</div>
</div>
<span className="material-symbols-outlined text-secondary-container text-[24px]">arrow_back</span>
</div>
</div>
</div>
</div>
</section>
{/*  Company Story & Vision Section  */}
<section className="w-full bg-surface-container-low py-space-3xl">
<div className="max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-center">
{/*  Visual Presentation with Image 7  */}
<div className="lg:col-span-6 relative">
<div className="relative rounded-xl overflow-hidden shadow-xl aspect-[16/10] bg-surface-container-highest">
<img alt="غرفة اجتماعات تنفيذية بمقر شركة فلو تيك تطل على أفق الرياض" className="w-full h-full object-cover" src="/images/executive-boardroom.png" width={1200} height={800} loading="lazy" decoding="async" />
<div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
<div className="absolute bottom-6 right-6 left-6 text-on-primary flex items-end justify-between">
<div>
<p className="font-label-sm text-label-sm text-secondary-fixed">المقر التنفيذي • الرياض</p>
<p className="font-headline-sm text-headline-sm">إدارة مركزية تواكب نبض العاصمة</p>
</div>
<div className="bg-surface-container-lowest/20 backdrop-blur-md px-space-md py-space-xs rounded-lg font-label-sm text-label-sm text-on-primary">
                رؤية 2030
              </div>
</div>
</div>
{/*  Overlap accent card  */}
<div className="hidden sm:flex absolute -bottom-8 -left-8 bg-surface-container-lowest p-space-lg rounded-xl shadow-lg max-w-xs items-center gap-space-md">
<div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[28px]">insights</span>
</div>
<div>
<p className="font-headline-sm text-headline-sm text-primary">أوامر عمل رقمية</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">أمر عمل تم تحليله وأتمتته بالكامل</p>
</div>
</div>
</div>
{/*  Narrative Content  */}
<div className="lg:col-span-6 flex flex-col gap-space-xl">
<div className="flex flex-col gap-space-sm">
<span className="font-label-md text-label-md text-secondary">قصتنا وفلسفتنا في العمل</span>
<h2 className="font-headline-lg text-headline-lg text-primary">
              نبني بيئات أعمال مستدامة تتيح لشركائنا التركيز على نموهم
            </h2>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              انطلقت <span className="font-semibold text-primary">فلو تيك</span> تلبيةً للتحول السريع في متطلبات المنشآت الحديثة بالمملكة، حيث أصبحت الصيانة التفاعلية عبئاً مالياً وهندرسياً. بنينا نموذج عملنا ليكون وقائياً، ذكياً، وقائماً على مؤشرات أداء دقيقة تضمن أعلى موثوقية للأصول وتدعم التوجهات الاستراتيجية لرؤية السعودية 2030.
            </p>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-lg">
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[22px]">visibility</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">رؤيتنا</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                أن نكون المعيار القياسي الموثوق في إدارة وتطوير المرافق الذكية والحلول التشغيلية في المملكة ومنطقة الخليج العربي بحلول عام 2030.
              </p>
</div>
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[22px]">track_changes</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">رسالتنا</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                تقديم خدمات هندسية وتشغيلية استباقية تحمي الأصول، تعظم كفاءة الطاقة، وتوفر بيئة آمنة تضمن استمرارية الأعمال دون انقطاع.
              </p>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  Core Pillars & Values  */}
<section className="w-full bg-surface py-space-3xl">
<div className="max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin flex flex-col gap-space-2xl">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div className="max-w-xl flex flex-col gap-space-xs">
<span className="font-label-md text-label-md text-secondary">ركائزنا الاستراتيجية</span>
<h2 className="font-headline-lg text-headline-lg text-primary">
            القيم التي تحكم كل تفصيل في عملياتنا الميدانية
          </h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant max-w-md">
          لا نؤمن بالحلول الجزئية، بل نطبق منهجية إدارة متكاملة ترتكز على أربعة أركان أساسية تضمن الشفافية والراحة المطلقة للعميل.
        </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">
{/*  Pillar 1  */}
<div className="bg-surface-container-lowest p-space-xl rounded-xl shadow-sm hover:shadow-md transition-[transform,opacity] duration-300 flex flex-col justify-between gap-space-lg group">
<div className="flex flex-col gap-space-md">
<div className="w-14 h-14 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-colors duration-300">
<span className="material-symbols-outlined text-[30px]">receipt_long</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">التوثيق الرقمي الكامل</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              تقارير مصورة وفنية دقيقة ومؤتمتة بالكامل قبل بدء العمل وبعد إتمامه تُرفع لحظياً إلى لوحة التحكم الخاصة بكم لتضمن شفافية مطلقة.
            </p>
</div>
<div className="pt-space-sm font-label-sm text-label-sm text-secondary flex items-center gap-space-xs">
<span>شفافية 100%</span>
<span className="material-symbols-outlined text-[16px]">arrow_back</span>
</div>
</div>
{/*  Pillar 2  */}
<div className="bg-surface-container-lowest p-space-xl rounded-xl shadow-sm hover:shadow-md transition-[transform,opacity] duration-300 flex flex-col justify-between gap-space-lg group">
<div className="flex flex-col gap-space-md">
<div className="w-14 h-14 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-colors duration-300">
<span className="material-symbols-outlined text-[30px]">engineering</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">الجودة والامتثال الهندسي</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              تطبيق أدق معايير الكود السعودي وأنظمة السلامة المهنية ومواصفات كفاءة الطاقة بواسطة فرق معتمدة ومرخصة هندسياً.
            </p>
</div>
<div className="pt-space-sm font-label-sm text-label-sm text-secondary flex items-center gap-space-xs">
<span>كفاءة معتمدة</span>
<span className="material-symbols-outlined text-[16px]">arrow_back</span>
</div>
</div>
{/*  Pillar 3  */}
<div className="bg-surface-container-lowest p-space-xl rounded-xl shadow-sm hover:shadow-md transition-[transform,opacity] duration-300 flex flex-col justify-between gap-space-lg group">
<div className="flex flex-col gap-space-md">
<div className="w-14 h-14 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-colors duration-300">
<span className="material-symbols-outlined text-[30px]">speed</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">سرعة الاستجابة 24/7</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              فرق طوارئ وفرق تشغيلية متأهبة عبر غرف القيادة والتحكم، مع التزام صارم بجدول الاستجابة المتفق عليه في اتفاقيات مستوى الخدمة (SLA).
            </p>
</div>
<div className="pt-space-sm font-label-sm text-label-sm text-secondary flex items-center gap-space-xs">
<span>جاهزية مستمرة</span>
<span className="material-symbols-outlined text-[16px]">arrow_back</span>
</div>
</div>
{/*  Pillar 4  */}
<div className="bg-surface-container-lowest p-space-xl rounded-xl shadow-sm hover:shadow-md transition-[transform,opacity] duration-300 flex flex-col justify-between gap-space-lg group">
<div className="flex flex-col gap-space-md">
<div className="w-14 h-14 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-colors duration-300">
<span className="material-symbols-outlined text-[30px]">security</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">ضمان 14 يومًا</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              نثق بجودة عمل مهندسينا؛ لذلك نقدم ضماناً خطياً لمدة 14 يوماً على كافة الخدمات التشغيلية وأوامر الإصلاح المنفذة دون أي تكلفة إضافية.
            </p>
</div>
<div className="pt-space-sm font-label-sm text-label-sm text-secondary flex items-center gap-space-xs">
<span>راحة بال تامة</span>
<span className="material-symbols-outlined text-[16px]">arrow_back</span>
</div>
</div>
</div>
</div>
</section>
{/*  Performance & Stats Grid  */}
<section className="w-full bg-primary-container text-on-primary py-space-3xl">
<div className="max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin">
<div className="flex flex-col gap-space-2xl">
<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
<div className="flex flex-col gap-space-xs">
<span className="font-label-md text-label-md text-secondary-container">أرقام وإنجازات فلو تيك</span>
<h2 className="font-headline-lg text-headline-lg text-on-primary">
              مؤشرات تثبت التزامنا الهندسي والتشغيلي
            </h2>
</div>
<p className="font-body-md text-body-md text-on-primary-container max-w-md">
            نعتمد في كل قطاع تقارير دقيقة ومؤشرات أداء حية توضح مدى التزامنا بالمعايير العالمية للتشغيل.
          </p>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
  <div className="bg-[#0A192F]/80 border border-white/10 hover:border-[#0EA5E9]/50 backdrop-blur-md p-space-xl rounded-2xl flex flex-col justify-between gap-space-md card-hover-fx-dark transition-[transform,opacity] duration-300 group">
    <div className="flex items-center justify-between text-secondary-container">
      <span className="material-symbols-outlined text-[28px] text-[#0EA5E9] group-hover:scale-110 transition-transform">verified_user</span>
      <span className="font-label-sm text-label-sm bg-[#0EA5E9]/15 border border-[#0EA5E9]/20 px-space-sm py-0.5 rounded-lg text-[#5bb8fe] font-bold">اتفاقيات SLA</span>
    </div>
    <div>
      <p className="font-headline-xl text-headline-xl text-white font-bold font-mono">
        <AnimatedCounter value="15-30 دقيقة" />
      </p>
      <p className="font-body-sm text-body-sm text-slate-300 mt-space-xs">نسبة الالتزام بالوقت وجودة التنفيذ</p>
    </div>
  </div>

  <div className="bg-[#0A192F]/80 border border-white/10 hover:border-[#0EA5E9]/50 backdrop-blur-md p-space-xl rounded-2xl flex flex-col justify-between gap-space-md card-hover-fx-dark transition-[transform,opacity] duration-300 group">
    <div className="flex items-center justify-between text-secondary-container">
      <span className="material-symbols-outlined text-[28px] text-[#0EA5E9] group-hover:scale-110 transition-transform">corporate_fare</span>
      <span className="font-label-sm text-label-sm bg-[#0EA5E9]/15 border border-[#0EA5E9]/20 px-space-sm py-0.5 rounded-lg text-[#5bb8fe] font-bold">محفظة الأصول</span>
    </div>
    <div>
      <p className="font-headline-xl text-headline-xl text-white font-bold font-mono">
        <AnimatedCounter value="الرياض" />
      </p>
      <p className="font-body-sm text-body-sm text-slate-300 mt-space-xs">منشأة ومجمع تجاري واستراتيجي تحت إدارتنا</p>
    </div>
  </div>

  <div className="bg-[#0A192F]/80 border border-white/10 hover:border-[#0EA5E9]/50 backdrop-blur-md p-space-xl rounded-2xl flex flex-col justify-between gap-space-md card-hover-fx-dark transition-[transform,opacity] duration-300 group">
    <div className="flex items-center justify-between text-secondary-container">
      <span className="material-symbols-outlined text-[28px] text-[#0EA5E9] group-hover:scale-110 transition-transform">task_alt</span>
      <span className="font-label-sm text-label-sm bg-[#0EA5E9]/15 border border-[#0EA5E9]/20 px-space-sm py-0.5 rounded-lg text-[#5bb8fe] font-bold">العمليات الرقمية</span>
    </div>
    <div>
      <p className="font-headline-xl text-headline-xl text-white font-bold font-mono">
        <AnimatedCounter value="أوامر عمل رقمية" />
      </p>
      <p className="font-body-sm text-body-sm text-slate-300 mt-space-xs">أمر عمل تشغيلي منجز ومؤتمت بالكامل</p>
    </div>
  </div>

  <div className="bg-[#0A192F]/80 border border-white/10 hover:border-[#0EA5E9]/50 backdrop-blur-md p-space-xl rounded-2xl flex flex-col justify-between gap-space-md card-hover-fx-dark transition-[transform,opacity] duration-300 group">
    <div className="flex items-center justify-between text-secondary-container">
      <span className="material-symbols-outlined text-[28px] text-[#0EA5E9] group-hover:scale-110 transition-transform">groups</span>
      <span className="font-label-sm text-label-sm bg-[#0EA5E9]/15 border border-[#0EA5E9]/20 px-space-sm py-0.5 rounded-lg text-[#5bb8fe] font-bold">فريق العمل</span>
    </div>
    <div>
      <p className="font-headline-xl text-headline-xl text-white font-bold font-mono">
        <AnimatedCounter value="14 يومًا" />
      </p>
      <p className="font-body-sm text-body-sm text-slate-300 mt-space-xs">مهندس وفني مرخص ومعتمد ميدانياً</p>
    </div>
  </div>
</div>
</div>
</div>
</section>
{/*  High-Trust Infrastructure & Process Preview  */}
<section className="w-full bg-surface-container-low py-space-3xl">
<div className="max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin">
<div className="bg-surface-container-lowest rounded-xl p-space-xl lg:p-space-2xl shadow-sm flex flex-col lg:flex-row items-center justify-between gap-space-xl">
<div className="flex-1 flex flex-col gap-space-md">
<div className="inline-flex items-center gap-space-xs text-secondary font-label-md text-label-md">
<span className="material-symbols-outlined text-[20px]">hub</span>
<span>بنية تحتية هندسية موحدة</span>
</div>
<h3 className="font-headline-lg text-headline-lg text-primary">
            ربط متزامن بين أجهزة المنشأة وغرفة التحكم المركزية
          </h3>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            نعتمد أحدث برمجيات إدارة الصيانة المحوسبة (CAFM) لربط الأنظمة الكهربائية، الميكانيكية، التكييف، ومضخات المياه في منصة تشغيلية واحدة تمكن مسؤولي المنشأة من متابعة كل تفصيل بضغطة زر.
          </p>
<div className="flex flex-wrap items-center gap-space-lg pt-space-xs text-on-surface font-body-sm text-body-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[20px]">check_box</span>
<span>مراقبة استهلاك الطاقة وتخفيض الهدر</span>
</div>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[20px]">check_box</span>
<span>صيانة تنبؤية قبل وقوع الأعطال</span>
</div>
</div>
</div>
<div className="w-full lg:w-96 flex flex-col gap-space-sm bg-surface-container-low p-space-lg rounded-xl">
<p className="font-label-md text-label-md text-primary font-semibold">توزيع قطاعات الدعم التشغيلي</p>
<div className="space-y-3 pt-2">
<div>
<div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant mb-1">
<span>المجمعات التجارية والمكتبية</span>
<span className="font-semibold text-primary">45%</span>
</div>
<div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
<div className="h-full bg-secondary rounded-full" style={{"width":"45%"}}></div>
</div>
</div>
<div>
<div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant mb-1">
<span>المنشآت الصحية والتعليمية</span>
<span className="font-semibold text-primary">30%</span>
</div>
<div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
<div className="h-full bg-secondary rounded-full" style={{"width":"30%"}}></div>
</div>
</div>
<div>
<div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant mb-1">
<span>المرافق اللوجستية والصناعية</span>
<span className="font-semibold text-primary">25%</span>
</div>
<div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
<div className="h-full bg-secondary rounded-full" style={{"width":"25%"}}></div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  Call to Action (CTA) Section  */}
<section className="w-full bg-surface py-space-3xl">
<div className="max-w-[1320px] mx-auto px-gutter-mobile lg:px-margin">
<div className="relative overflow-hidden bg-primary-container text-on-primary rounded-xl p-space-xl lg:p-space-3xl shadow-xl flex flex-col lg:flex-row items-center justify-between gap-space-2xl">
<div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-container/10 filter blur-3xl pointer-events-none"></div>
<div className="relative z-10 max-w-2xl flex flex-col gap-space-md text-right">
<span className="font-label-sm text-label-sm text-secondary-container bg-surface-container-highest/10 w-fit px-space-md py-space-xs rounded-full">
            شراكة استراتيجية مستمرة
          </span>
<h2 className="font-headline-xl text-headline-xl text-on-primary">
            هل أنت مستعد لنقل إدارة منشأتك إلى مستوى جديد من الكفاءة؟
          </h2>
<p className="font-body-md text-body-md text-on-primary-container leading-relaxed">
            دع مهندسي فلو تيك يجرون تقييماً شاملاً للبنية التشغيلية ومرافق منشأتكم الحالية وتحديد فرص رفع الكفاءة وخفض التكاليف التشغيلية.
          </p>
</div>
<div className="relative z-10 flex flex-col sm:flex-row items-center gap-space-md w-full lg:w-auto">
<a className="w-full sm:w-auto inline-flex items-center justify-center bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-md text-label-md px-space-xl py-space-md rounded-lg shadow-md hover:shadow-xl transition-[transform,opacity] duration-300" href="/contact#book">
            تواصل مع خبرائنا
          </a>
<a className="w-full sm:w-auto inline-flex items-center justify-center bg-surface-container-highest/15 hover:bg-surface-container-highest/25 text-on-primary font-label-md text-label-md px-space-xl py-space-md rounded-lg transition-[transform,opacity] duration-300" href="/contact#book">
            طلب معاينة ميدانية
          </a>
</div>
</div>
</div>
</section>
</div>
    </div>
  );
}

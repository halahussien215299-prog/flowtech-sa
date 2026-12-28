'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  FileSignature,
  Layers,
  Activity,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Calendar,
  Phone,
  Sparkles,
  Award,
} from 'lucide-react';
import { CMSContent, OperationalPhase } from '@/lib/types';
import AnimatedCounter from '@/components/common/AnimatedCounter';
import FlipCalendarIcon from '@/components/common/FlipCalendarIcon';

export default function HowWeWorkPage() {
  const [cms, setCms] = useState<CMSContent['howWeWork'] | null>(null);
  const [activePhase, setActivePhase] = useState<number>(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/cms')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data?.howWeWork) {
          setCms(data.data.howWeWork);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const defaultPhases: OperationalPhase[] = [
    {
      id: 1,
      title: "المسح والتدقيق الهندسي الأولي",
      subtitle: "فحص شامل لكافة الأصول والمعدات الحيوية بالرياض",
      description: "ينطلق فريقنا الهندسي المتخصص لإجراء مسح ميداني شامل وحصر دقيق لكافة الأنظمة الميكانيكية والكهربائية (MEP) وشبكات الحريق ومحطات التكييف لتحديد الحالة الفنية بدقة.",
      slaDays: "بعد طلب المعاينة",
      icon: "Search",
      deliverables: [
        "تقرير الفحص الفني الأولي وحالة المعدات",
        "سجل حصر الأصول الاستراتيجية وحالتها التشغيلية",
        "مصفوفة تقييم المخاطر وتوصيات التدخل العاجل"
      ]
    },
    {
      id: 2,
      title: "تصميم خطة الصيانة واتفاقية مستوى الخدمة (SLA)",
      subtitle: "صياغة مؤشرات الأداء وجداول الصيانة الوقائية",
      description: "بناء خطة وقائية مخصصة لطبيعة منشأتك وجداول دورية تضمن استمرارية العمل بدون توقف، مع اعتماد اتفاقية مستوى خدمة ملزمة تحدد زمن الاستجابة بدقة بالغة.",
      slaDays: "حسب نطاق المنشأة",
      icon: "FileSignature",
      deliverables: [
        "جدول الصيانة الدورية المعتمد (PPM Schedule)",
        "اتفاقية مستوى الخدمة الموقعة والملزمة قانونياً",
        "خطة إدارة الطوارئ وسلاسل الاستجابة السريعة"
      ]
    },
    {
      id: 3,
      title: "الانتشار الميداني وتهيئة الأنظمة الرقمية",
      subtitle: "تجهيز الطواقم وربط الحساسات ومنصة المراقبة",
      description: "تسكين الطواقم الهندسية والفنية المعتمدة في الموقع وربط أصول المنشأة بالمنظومة السحابية لمراقبة الأداء وإصدار أوامر العمل الرقمية تلقائياً.",
      slaDays: "بعد اعتماد نطاق العمل",
      icon: "Layers",
      deliverables: [
        "تفعيل لوحة المراقبة الرقمية لمدير المنشأة",
        "تزويد الموقع بمخزون قطع الغيار الاستهلاكية السريعة",
        "تدريب فريق العميل على تطبيق التذاكر المباشر"
      ]
    },
    {
      id: 4,
      title: "المراقبة اللحظية والاستجابة الوقائية",
      subtitle: "تشغيل متواصل وغرفة عمليات مركزية 24/7",
      description: "متابعة مستمرة لدرجات الحرارة وضغوط المضخات والأحمال الكهربائية مع التدخل الاستباقي قبل وقوع الأعطال لضمان عدم توقف العمليات إطلاقاً.",
      slaDays: "مراقبة متصلة على مدار الساعة",
      icon: "Activity",
      deliverables: [
        "استجابة طارئة خلال 15 - 30 دقيقة للأعطال الحرجة",
        "تنفيذ دورات الفحص الوقائي الأسبوعية والشهرية",
        "لوحات مؤشرات قياسية حية لمديري العمليات"
      ]
    },
    {
      id: 5,
      title: "التدقيق المستمر والضمان التشغيلي المعتمد",
      subtitle: "تقارير أداء دورية وتحديث استراتيجي للأصول",
      description: "تقديم تقارير شفافة تتضمن تحليلات استهلاك الطاقة وكفاءة المعدات ومعدل تحقيق مؤشرات الـ SLA مع تقديم ضمان فني معتمد على كافة أعمال الصيانة وقطع الغيار.",
      slaDays: "تقارير شهرية ومراجعة ربع سنوية",
      icon: "ShieldCheck",
      deliverables: [
        "تقرير شهري تنفيذي لنسب الإنجاز وخفض التكاليف",
        "شهادات الضمان المعتمد على قطع الغيار والأعمال",
        "خطة ترقية مستمرة وعمر أطول للأصول الحيوية"
      ]
    }
  ];

  const phases = cms?.phases || defaultPhases;
  const currentPhase = phases.find(p => p.id === activePhase) || phases[0];

  const getPhaseIcon = (id: number) => {
    switch (id) {
      case 1: return Search;
      case 2: return FileSignature;
      case 3: return Layers;
      case 4: return Activity;
      default: return ShieldCheck;
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#0D2137] text-white py-16 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(#0EA5E9_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold text-[#5bb8fe] mb-5 border border-white/15">
              <Sparkles className="w-3.5 h-3.5 text-[#0EA5E9] stroke-[2]" />
              <span>{cms?.heroBadge || "رحلة العمل والتشغيل الفني المعتمد بالرياض"}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
              {cms?.heroTitle || "من الفحص الميداني إلى الضمان المعتمد.. مراحل عمل واضحة تضمن انضباط منشأتك"}
            </h1>
            <p className="text-slate-300 text-xs sm:text-base leading-relaxed mb-8">
              {cms?.heroSubtitle || "نقدّم نموذجاً تشغيلياً وهندسياً متكاملاً يتجاوز مجرد التدخل عند الأعطال إلى الحماية الاستباقية لكافة أصولك الحيوية ومرافقك الاستراتيجية بالمملكة."}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact#book"
                className="px-6 py-3 bg-gradient-to-r from-[#075985] to-[#0C4A6E] hover:from-[#0369A1] hover:to-[#075985] text-white font-bold rounded-xl shadow-lg transition flex items-center gap-2 text-xs sm:text-sm group"
              >
                <FlipCalendarIcon className="w-4 h-4 text-white" />
                <span>طلب زيارة فحص هندسي بالرياض</span>
              </Link>
              <a
                href="#process"
                className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl border border-white/20 transition flex items-center gap-2 text-xs sm:text-sm"
              >
                استعراض المراحل الخمس
              </a>
            </div>
          </div>
        </div>

        {/* Floating KPI Cards */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-[#0A192F]/80 border border-white/10 hover:border-[#0EA5E9]/50 rounded-2xl p-4 sm:p-5 backdrop-blur-md card-hover-fx-dark transition-[transform,opacity] duration-300">
              <div className="text-2xl sm:text-3xl font-bold text-[#5bb8fe] mb-1 font-mono">
                <AnimatedCounter value={cms?.stats?.slaRate || "15-30 دقيقة"} />
              </div>
              <div className="text-[11px] sm:text-xs text-slate-300">الالتزام باتفاقية مستوى الخدمة (SLA)</div>
            </div>
            <div className="bg-[#0A192F]/80 border border-white/10 hover:border-[#0EA5E9]/50 rounded-2xl p-4 sm:p-5 backdrop-blur-md card-hover-fx-dark transition-[transform,opacity] duration-300">
              <div className="text-2xl sm:text-3xl font-bold text-amber-400 mb-1 font-mono">
                <AnimatedCounter value={cms?.stats?.facilitiesCount || "الرياض"} />
              </div>
              <div className="text-[11px] sm:text-xs text-slate-300">منشأة كبرى مدارة بالرياض</div>
            </div>
            <div className="bg-[#0A192F]/80 border border-white/10 hover:border-[#0EA5E9]/50 rounded-2xl p-4 sm:p-5 backdrop-blur-md card-hover-fx-dark transition-[transform,opacity] duration-300">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-1 font-mono">
                <AnimatedCounter value={cms?.stats?.certifiedEngineers || "14 يومًا"} />
              </div>
              <div className="text-[11px] sm:text-xs text-slate-300">كوادر هندسية سعودية معتمدة</div>
            </div>
            <div className="bg-[#0A192F]/80 border border-white/10 hover:border-[#0EA5E9]/50 rounded-2xl p-4 sm:p-5 backdrop-blur-md card-hover-fx-dark transition-[transform,opacity] duration-300">
              <div className="text-2xl sm:text-3xl font-bold text-[#0EA5E9] mb-1 font-mono">
                <AnimatedCounter value={cms?.stats?.satisfactionRate || "98.7%"} />
              </div>
              <div className="text-[11px] sm:text-xs text-slate-300">معدل رضا الشركاء ومديري الأصول</div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Flow Interactive Tabs */}
      <section id="process" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold text-[#075985] bg-[#075985]/10 px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-2">
            منهجية التشغيل المعتمدة
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#0D2137]">
            المراحل الخمس لضمان كفاءة مرافقك
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mt-2">
            ننتقل بمنشأتك من عشوائية ردود الفعل إلى الإدارة الاستباقية المبرمجة؛ لتقليل الأعطال وخفض تكاليف التشغيل.
          </p>
        </div>

        {/* Phase Navigation Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 mb-8">
          {phases.map((phase) => {
            const isCurrent = activePhase === phase.id;
            const IconComponent = getPhaseIcon(phase.id);
            return (
              <button
                key={phase.id}
                onClick={() => setActivePhase(phase.id)}
                className={`p-3.5 sm:p-4 rounded-2xl text-right transition-[transform,opacity] duration-200 border flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-[#0D2137] text-white border-[#0D2137] shadow-md scale-[1.02]'
                    : 'bg-white text-[#0D2137] border-slate-200 hover:border-[#075985]/40 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-3">
                  <span className={`text-[10px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    isCurrent ? 'bg-[#075985] text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    المرحلة {phase.id}
                  </span>
                  <IconComponent className={`w-4 h-4 stroke-[2] ${isCurrent ? 'text-[#0EA5E9]' : 'text-slate-400'}`} />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold line-clamp-2">{phase.title}</h3>
                  <span className={`text-[10px] sm:text-[11px] block mt-1 font-mono ${
                    isCurrent ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {phase.slaDays}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Deep Dive Card */}
        {currentPhase && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#075985]/10 text-[#075985] flex items-center justify-center font-bold text-xl">
                  {currentPhase.id}
                </div>
                <div>
                  <span className="text-xs text-[#075985] font-bold block">{currentPhase.subtitle}</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0D2137]">{currentPhase.title}</h3>
                </div>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {currentPhase.description}
              </p>

              <div className="bg-[#F8F9FA] border border-slate-200/80 rounded-2xl p-4 sm:p-5">
                <h5 className="text-xs font-bold text-[#0D2137] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#075985] stroke-[2]" />
                  مخرجات المرحلة المعتمدة (Deliverables):
                </h5>
                <ul className="space-y-2">
                  {currentPhase.deliverables?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5 stroke-[2]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Clock className="w-4 h-4 text-amber-600 stroke-[2]" />
                  <span>المدة الزمنية: <strong>{currentPhase.slaDays}</strong></span>
                </div>
                <Link
                  href="/contact#book"
                  className="px-5 py-2.5 bg-[#0D2137] hover:bg-[#075985] text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  بدء هذه المرحلة لمنشأتك
                  <ArrowLeft className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-video sm:aspect-square relative group">
                <img
                  src={
                    currentPhase.id === 1 ? "/images/saudi-facilities.png" :
                    currentPhase.id === 2 ? "/images/executive-boardroom.png" :
                    currentPhase.id === 3 ? "/images/engineers-team.png" :
                    currentPhase.id === 4 ? "/images/hero-architectural.png" :
                    "/images/saudi-facilities.png"
                  }
                  alt={currentPhase.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                 width={1200} height={800} loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/85 via-transparent to-transparent flex items-end p-5">
                  <div className="text-white">
                    <span className="text-[10px] text-[#0EA5E9] font-mono block">فريق فلو تيك - المقر الرئيسي بالرياض</span>
                    <strong className="text-xs sm:text-sm">إشراف هندسي وتنفيذ ميداني معتمد</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 14-Day Warranty Charter Section */}
      <section className="bg-[#F8F9FA] py-16 sm:py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0D2137] text-white rounded-3xl p-7 sm:p-14 relative overflow-hidden">
            <div className="max-w-2xl relative z-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 mb-4">
                <ShieldCheck className="w-4 h-4 stroke-[2]" />
                ميثاق الضمان الذهبي
              </span>
              <h3 className="text-xl sm:text-3xl font-bold mb-3">
                14 يوماً ضمان جودة معتمد.. لأننا نثق بمهندسينا
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                تلتزم شركة فلو تيك بإعادة الفحص والتدخل الفوري لأي ملاحظة تشغيلية أو عطل مرتبط بالصيانة المنفذة خلال 14 يوماً بدون أي تكلفة إضافية، مع توفير قطع الغيار الأصلية المعتمدة بضمان المصنّع.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact#book"
                  className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#075985] hover:bg-[#0EA5E9] text-white font-bold rounded-xl text-xs sm:text-sm shadow transition"
                >
                  احصل على التغطية التشغيلية لمنشأتك
                </Link>
                <a
                  href="tel:0568514702"
                  className="px-5 sm:px-6 py-2.5 sm:py-3 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl text-xs sm:text-sm border border-white/20 transition flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 stroke-[2]" />
                  الخط الموحد بالرياض: 056 851 4702
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

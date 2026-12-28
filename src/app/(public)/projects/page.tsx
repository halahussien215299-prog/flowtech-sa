'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  Building2,
  MapPin,
  Calendar,
  CheckCircle2,
  ArrowLeft,
  Phone,
  Layers,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Clock,
} from 'lucide-react';
import { ProjectItem, ProjectsSettings } from '@/lib/types';
import AnimatedCounter from '@/components/common/AnimatedCounter';
import FlipCalendarIcon from '@/components/common/FlipCalendarIcon';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [settings, setSettings] = useState<ProjectsSettings>({
    enabled: true,
    sectionBadge: 'أعمالنا ومشاريعنا المعتمدة بالرياض',
    sectionTitle: 'سجل حافل بالانضباط التشغيلي في كبرى منشآت العاصمة',
    sectionSubtitle: 'نماذج واقعية من مشاريع إدارة المرافق والصيانة الوقائية التي ننفذها ونشرف عليها في الرياض.',
  });
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          if (Array.isArray(data.data)) setProjects(data.data);
          if (data.settings) setSettings(data.settings);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Extract unique categories
  const categories = ['all', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects = projects.filter((p) => {
    if (!p.active) return false;
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  return (
    <div className="w-full">
      {/* Top Hero Header */}
      <section className="relative w-full bg-[#0D2137] text-white py-16 sm:py-24 pattern-blueprint-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#5bb8fe] text-xs font-semibold border border-white/15">
              <span className="w-2 h-2 rounded-full bg-[#0EA5E9] animate-pulse"></span>
              {settings.sectionBadge}
            </span>
            <span className="text-white/40">|</span>
            <span className="text-slate-300 text-xs">المقر الرئيسي: الرياض</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
                {settings.sectionTitle.includes('الانضباط التشغيلي') ? (
                  <>
                    سجل حافل <br />
                    <span className="text-[#0EA5E9]">بالانضباط التشغيلي في منشآت الرياض</span>
                  </>
                ) : (
                  settings.sectionTitle
                )}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                {settings.sectionSubtitle}
              </p>
            </div>

            {/* Quick Metrics Widget */}
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>المشاريع والعقود السنوية</span>
                <span className="px-2 py-0.5 rounded bg-white/10 text-white font-mono font-bold">الرياض</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-white">
                  <AnimatedCounter value="100%" />
                </span>
                <span className="text-xs text-[#0EA5E9] font-bold">التزام باتفاقيات الـ SLA</span>
              </div>
              <p className="text-[11px] text-slate-300 pt-1">
                تشغيل وصيانة لأكثر من 1.2 مليون متر مربع من الأصول العقارية الحيوية بالعاصمة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {!settings.enabled ? (
          /* Holding state if toggled OFF by admin */
          <div className="max-w-xl mx-auto p-8 sm:p-12 text-center bg-white rounded-3xl border border-slate-200 shadow-md space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#075985]/10 text-[#075985] flex items-center justify-center mx-auto">
              <Briefcase className="w-7 h-7 stroke-[2]" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0D2137]">
              معرض أعمالنا المعتمدة قيد التحديث
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              يقوم فريق فلو تيك بتوثيق وتحديث أحدث عقود التشغيل والصيانة للمنشآت الكبرى بالرياض. يمكنك التواصل معنا مباشرة لطلب ملف سابقة الأعمال الكامل.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <Link
                href="/contact"
                className="px-6 py-2.5 bg-[#075985] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl transition shadow-xs"
              >
                تواصل مع فريق العمليات
              </Link>
            </div>
          </div>
        ) : loading ? (
          <div className="p-12 text-center text-xs text-slate-600">جارٍ تحميل مشاريع فلو تيك...</div>
        ) : (
          <div className="space-y-8">
            {/* Category Filter Tabs */}
            {categories.length > 2 && (
              <div className="flex flex-wrap gap-2 pb-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                      selectedCategory === cat
                        ? 'bg-[#0D2137] text-white shadow-xs'
                        : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                    }`}
                  >
                    {cat === 'all' ? 'كافة المشاريع' : cat}
                  </button>
                ))}
              </div>
            )}

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredProjects.map((prj) => (
                <div
                  key={prj.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm card-hover-fx flex flex-col justify-between group"
                >
                  {/* Photo Header */}
                  <div className="h-64 w-full overflow-hidden relative bg-slate-100">
                    <img
                      src={prj.imageUrl || '/images/hero-architectural.png'}
                      alt={prj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                     width={1200} height={800} loading="lazy" decoding="async" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/90 via-[#0D2137]/30 to-transparent"></div>

                    <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-[#0D2137]/80 backdrop-blur-md text-white text-xs font-bold border border-white/15">
                        {prj.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-emerald-700 text-white text-xs font-bold shadow-xs">
                        عقد سارٍ
                      </span>
                    </div>

                    <div className="absolute bottom-4 right-4 left-4 text-white">
                      <span className="text-xs text-[#5bb8fe] font-mono block mb-1">
                        العميل: {prj.client}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white drop-shadow-sm">
                        {prj.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      <span className="flex items-center gap-1.5 font-bold text-[#0D2137]">
                        <MapPin className="w-4 h-4 text-amber-500" />
                        {prj.location}
                      </span>
                      <span>•</span>
                      <span className="font-semibold">{prj.facilityType}</span>
                      <span>•</span>
                      <span className="font-mono text-[#075985] font-bold">{prj.area}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {prj.description}
                    </p>

                    {/* Scope Bullets */}
                    {prj.scopeOfWork && prj.scopeOfWork.length > 0 && (
                      <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <span className="text-[11px] font-bold text-slate-600 block mb-1">
                          أبرز الأعمال والأنظمة المدارة:
                        </span>
                        {prj.scopeOfWork.map((sc, scIdx) => (
                          <div key={scIdx} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#075985] shrink-0 mt-0.5" />
                            <span>{sc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Operational Achievement Metrics */}
                    {prj.metrics && prj.metrics.length > 0 && (
                      <div className="grid grid-cols-3 gap-3 pt-2">
                        {prj.metrics.map((m, mIdx) => (
                          <div key={mIdx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
                            <span className="text-sm sm:text-base font-extrabold text-[#0D2137] font-mono block">
                              <AnimatedCounter value={m.value} />
                            </span>
                            <span className="text-[10px] text-slate-600 block truncate mt-0.5">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Bottom CTA */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-400 font-mono">
                        {prj.completionYear}
                      </span>
                      <Link
                        href="/contact#book"
                        className="px-4 py-2 bg-[#075985] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-2xs"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>طلب فحص لمنشأة مماثلة</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Bottom Consultation Banner */}
      <section className="bg-slate-100 border-t border-slate-200 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2137]">
            هل ترغب في انضمام منشأتك إلى قائمة شركاء النجاح؟
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            مهندسونا مستعدون لإجراء فحص أولي شامل لمنشأتك بالرياض وتصميم اتفاقية مستوى خدمة SLA مخصصة.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact#book"
              className="px-6 py-3 bg-[#075985] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl transition shadow-sm flex items-center gap-2 group"
            >
              <FlipCalendarIcon className="w-4 h-4 text-white" />
              <span>حجز موعد فحص فوري بالرياض</span>
            </Link>
            <a
              href="tel:0568514702"
              className="px-5 py-3 bg-white border border-slate-300 text-slate-800 text-xs font-bold rounded-xl hover:bg-slate-50 transition flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#075985]" />
              <span className="font-mono dir-ltr">056 851 4702</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

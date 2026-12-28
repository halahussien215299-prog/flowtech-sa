'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Wrench,
  Building2,
  Boxes,
  Layers,
  Zap,
  ShieldCheck,
  Activity,
  Cpu,
  Sparkles,
  Droplets,
  CheckCircle2,
  Calendar,
  ArrowLeft,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react';
import AnimatedCounter from '@/components/common/AnimatedCounter';
import FlipCalendarIcon from '@/components/common/FlipCalendarIcon';
import { ServiceItem, SiteSettings } from '@/lib/types';

const ICON_MAP: Record<string, React.ElementType> = {
  Wrench,
  Building2,
  Boxes,
  Layers,
  Zap,
  ShieldCheck,
  Activity,
  Cpu,
  Sparkles,
  Droplets,
};

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setServices(data.data);
        }
      })
      .catch(() => {});

    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setSettings(data.data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="w-full">
      {/* Top Hero Section */}
      <section className="relative w-full bg-[#0D2137] text-white py-16 sm:py-24 pattern-blueprint-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#5bb8fe] text-xs font-semibold border border-white/15">
              <span className="w-2 h-2 rounded-full bg-[#0EA5E9] animate-pulse"></span>
              الخدمات التشغيلية المعتمدة
            </span>
            <span className="text-white/40">|</span>
            <span className="text-slate-300 text-xs">المقر الرئيسي: الرياض</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
                خدمات هندسية متكاملة <br />
                <span className="text-[#0EA5E9]">لإدارة الأصول والمرافق الحيوية</span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                باقات تشغيلية مدروسة بعناية فائقة لتلائم حجم وتحديات كل منشأة؛ ندمج بين الكوادر الميدانية المتخصصة والتقنيات التنبؤية لضمان استمرارية عملياتكم المؤسسية بأعلى درجات الكفاءة بالرياض.
              </p>
            </div>

            {/* Quick Operational Metrics */}
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>جاهزية الاستجابة الميدانية</span>
                <span className="px-2 py-0.5 rounded bg-white/10 text-white font-mono font-bold">24/7/365</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-white">
                  <AnimatedCounter value="15-30 دقيقة" />
                </span>
                <span className="text-xs text-[#0EA5E9] font-bold">معدل استدامة العمليات (SLA)</span>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div className="bg-[#0EA5E9] h-full rounded-full" style={{ width: '15-30 دقيقة' }}></div>
              </div>
              <p className="text-[11px] text-slate-300 pt-1">
                منشآت حيوية وأبراج إدارية تحت إدارتنا المباشرة في العاصمة الرياض.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Operational Image Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-16 relative z-20">
        <div className="relative rounded-2xl overflow-hidden shadow-xl bg-white border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-8 relative min-h-[340px] lg:min-h-[420px]">
              <img
                src={settings?.images.engineersPhoto || '/images/engineers-team.png'}
                alt="المهندسون والفنيون في فلو تيك"
                className="w-full h-full object-cover"
               width={1200} height={800} loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/80 via-transparent to-transparent lg:hidden"></div>
              <div className="absolute bottom-4 right-4 left-4 p-4 rounded-xl bg-[#0D2137]/90 backdrop-blur-md text-white lg:hidden">
                <span className="text-xs text-[#0EA5E9] block mb-1 font-bold">الرقابة الفنية بالرياض</span>
                <p className="text-xs font-medium">فرق هندسية حاصلة على اعتمادات الهيئة السعودية للمهندسين وتراخيص السلامة الرسمية.</p>
              </div>
            </div>
            <div className="lg:col-span-4 bg-[#0D2137] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[#0EA5E9] text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>الكوادر الوطنية المعتمدة</span>
                </div>
                <h3 className="text-xl font-bold text-white leading-snug">
                  حضور ميداني عالي الاحترافية لمعداتك الاستراتيجية
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  فرقنا لا تنتظر حدوث الأعطال؛ نحن نراقب المنظومات الميكانيكية، المولدات الكهربائية، ووحدات مناولة الهواء بدقة بالغة وفق بروتوكولات الفحص الحراري والاهتزازي الرقمية.
                </p>
              </div>
              <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                  <span>شهادات فحص موثقة ومطابقة للأكواد السعودية</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                  <span>سرعة استجابة للحالات الطارئة خلال 30 دقيقة</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                  <span>تقارير زيارات فورية عبر منصة فلو السحابية</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Deep Service Cards with Photos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-[#075985] text-xs font-bold block mb-1">ركائزنا التشغيلية</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0D2137]">
              الخدمات التشغيلية لتعظيم قيمة الأصول
            </h2>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm max-w-md">
            حلول شاملة مصممة من مرحلة التشخيص الهندسي وحتى الإشراف التنفيذي المستدام.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((srv) => {
            const IconComp = ICON_MAP[srv.icon] || Wrench;
            return (
              <div
                id={srv.slug}
                key={srv.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm card-hover-fx flex flex-col justify-between"
              >
                {/* Embedded Service Photo */}
                <div className="h-48 w-full overflow-hidden relative bg-slate-100">
                  <img
                    src={srv.imageUrl || '/images/engineers-team.png'}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                   width={1200} height={800} loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/85 via-transparent to-transparent"></div>
                  
                  <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#0D2137]/80 backdrop-blur-md text-white text-xs font-bold">
                      {srv.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#075985] text-white text-xs font-bold shadow-xs">
                      {srv.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-4 right-4 left-4 flex items-center gap-3 text-white">
                    <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                      <IconComp className="w-5 h-5 stroke-[2]" />
                    </div>
                    <h3 className="text-lg font-bold text-white drop-shadow-sm truncate">
                      {srv.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {srv.fullDesc || srv.shortDesc}
                  </p>

                  {/* Features List */}
                  {srv.features && srv.features.length > 0 && (
                    <div className="space-y-2.5 bg-slate-50 p-4 rounded-xl border border-slate-100">
                      {srv.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#075985] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600">
                      ضمان 14 يومًا
                    </span>
                    <Link
                      href="/contact#book"
                      className="px-4 py-2 bg-[#075985] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>طلب معاينة لهذه الخدمة</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-slate-100 border-t border-slate-200 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2137]">
            هل تحتاج إلى حل هندسي مخصص لمنشأتك؟
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            مستشارونا الهندسيون في الرياض جاهزون لزيارة موقعك وتحليل احتياجات أنظمة الكهروميكانيك ووضع خطة مخصصة.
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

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
  Clock,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  TrendingUp,
  MapPin,
  ChevronLeft,
  ChevronRight,
  FileText,
  Phone,
  Sparkles,
  Activity,
  Cpu,
  Droplets,
  Briefcase,
} from 'lucide-react';
import AnimatedCounter from '@/components/common/AnimatedCounter';
import FlipCalendarIcon from '@/components/common/FlipCalendarIcon';
import { WhatsAppIcon } from '@/components/common/SocialIcons';
import { CMSContent, SiteSettings, ServiceItem, ProjectItem, ProjectsSettings } from '@/lib/types';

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

export default function HomePage() {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [cms, setCms] = useState<CMSContent['home']>({
    heroBadge: 'حلول تشغيلية متكاملة للمنشآت في المملكة',
    heroTitle: 'حلول تشغيلية تعمل معك بدقة.',
    heroSubtitle: 'خدمات الصيانة الوقائية والطارئة، إدارة المرافق والتشغيل الذكي، وتوريد قطع الغيار وتنفيذ المشاريع التخصصية بكفاءة هندسية وموثوقية رقمية تواكب رؤية 2030.',
    heroCtaText: 'اطلب معاينة ميدانية مجانية',
    activeFacilities: '150+',
    uptimeSla: '99.4%',
    certifiedEngineers: '100%',
    responseTime: '15 - 30 دقيقة',
    guaranteeText: 'ضمان 14 يوماً معتمد على كافة أعمال الصيانة وقطع الغيار',
    emergencyHotline: '056 851 4702',
  });

  const [settings, setSettings] = useState<SiteSettings>({
    brandName: 'فلو تيك | Flow Tech',
    brandTagline: 'الحلول التشغيلية وإدارة المرافق المعتمدة',
    logoUrl: '/images/logo.png',
    phone: '056 851 4702',
    hotline: '920000000',
    whatsapp: '+966568514702',
    email: 'info@flowtech.sa',
    address: 'طريق الملك فهد، حي العليا، برج الأعمال المركزي',
    city: 'الرياض',
    branchName: 'المقر الرئيسي (الرياض)',
    commercialReg: '1010892400',
    workingHours: 'غرفة العمليات المركزية 24/7',
    socialLinks: {
      twitter: '',
      linkedin: '',
      instagram: '',
      whatsapp: '',
      youtube: '',
      facebook: '',
      tiktok: '',
      snapchat: '',
    },
    images: {
      heroBackground: '/images/hero-architectural.png',
      heroSlides: [
        '/images/hero-architectural.png',
        '/images/saudi-facilities.png',
        '/images/engineers-team.png',
        '/images/executive-boardroom.png',
        '/images/spare-parts-supply.jpg',
        '/images/specialized-hospital-riyadh.jpg',
      ],
      engineersPhoto: '/images/engineers-team.png',
      boardroomPhoto: '/images/executive-boardroom.png',
      facilitiesPhoto: '/images/saudi-facilities.png',
      logoImage: '',
    },
  });

  const [services, setServices] = useState<ServiceItem[]>([
    {
      id: 'srv-1',
      title: 'الصيانة الدورية والوقائية المتكاملة',
      slug: 'preventive-maintenance',
      badge: 'PPM معتمد',
      icon: 'Wrench',
      imageUrl: '/images/engineers-team.png',
      shortDesc: 'جداول فحص هندسية وحماية استباقية للأصول الحرجة على مدار العام.',
      fullDesc: '',
      category: 'صيانة وقائية',
      order: 1,
      features: ['فحص مبردات التكييف المركزي', 'التصوير الحراري للوحات الكهرباء'],
    },
    {
      id: 'srv-2',
      title: 'إدارة المرافق والتشغيل الشامل',
      slug: 'facility-management',
      badge: 'تشغيل متكامل 24/7',
      icon: 'Building2',
      imageUrl: '/images/saudi-facilities.png',
      shortDesc: 'إشراف شامل، كفاءة الطاقة، وإدارة أنظمة الأبنية الذكية BMS.',
      fullDesc: '',
      category: 'إدارة مرافق',
      order: 2,
      features: ['تسكين طواقم هندسية مقيمة', 'إدارة غرف التحكم والمراقبة'],
    },
    {
      id: 'srv-3',
      title: 'سلاسل التوريد وقطع الغيار المعتمدة',
      slug: 'parts-supply',
      badge: 'وكلاء معتمدون',
      icon: 'Boxes',
      imageUrl: '/images/spare-parts-supply.jpg',
      shortDesc: 'سلاسل إمداد سريعة وقطع معتمدة أصلية بضمان المصنع المعتمد.',
      fullDesc: '',
      category: 'توريد وقطع غيار',
      order: 3,
      features: ['قطع غيار مطابقة للمواصفات SASO', 'مخزون طوارئ فوري بالرياض'],
    },
    {
      id: 'srv-4',
      title: 'المشاريع الكهروميكانيكية والتنفيذ',
      slug: 'specialized-projects',
      badge: 'MEP تخصصي',
      icon: 'Layers',
      imageUrl: '/images/hero-architectural.png',
      shortDesc: 'تجديد وترميم المقرات وتحديث غرف الخوادم والعزل المائي المعتمد.',
      fullDesc: '',
      category: 'مشاريع تخصصية',
      order: 4,
      features: ['إحلال وتطوير وحدات التكييف', 'تبريد دقيق لغرف الخوادم'],
    },
  ]);

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [projectsSettings, setProjectsSettings] = useState<ProjectsSettings>({
    enabled: true,
    sectionBadge: 'أعمالنا ومشاريعنا المعتمدة بالرياض',
    sectionTitle: 'سجل حافل بالانضباط التشغيلي في كبرى منشآت العاصمة',
    sectionSubtitle: 'نماذج واقعية من مشاريع إدارة المرافق والصيانة الوقائية التي ننفذها ونشرف عليها في الرياض.',
  });

  useEffect(() => {
    fetch('/api/cms', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data?.home) {
          setCms((prev) => ({
            ...prev,
            ...data.data.home,
            certifiedEngineers: data.data.home.certifiedEngineers || '85+',
          }));
        }
      })
      .catch(() => { });

    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          const s = data.data;
          if (!s.images.heroSlides || s.images.heroSlides.length === 0) {
            s.images.heroSlides = [
              s.images.heroBackground || '/images/hero-architectural.png',
              '/images/saudi-facilities.png',
              '/images/engineers-team.png',
              '/images/executive-boardroom.png',
            ];
          }
          setSettings(s);
        }
      })
      .catch(() => { });

    fetch('/api/services', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setServices(data.data);
        }
      })
      .catch(() => { });

    fetch('/api/projects', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          if (Array.isArray(data.data) && data.data.length > 0) setProjects(data.data);
          if (data.settings) setProjectsSettings(data.settings);
        }
      })
      .catch(() => { });
  }, []);

  // Multi-image Hero Carousel Auto-play (every 5.5 seconds)
  const slides = settings.images.heroSlides?.length
    ? settings.images.heroSlides
    : [settings.images.heroBackground || '/images/hero-architectural.png'];

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  const handleNextSlide = () => {
    setCurrentHeroSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentHeroSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="w-full overflow-hidden">

      {/* 1. Multi-Slide Interactive Hero Section */}
      <section
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full overflow-hidden bg-[#0D2137] min-h-[620px] lg:min-h-[760px] flex items-center"
      >
        {/* Animated Background Carousel Slides with Ken Burns Crossfade */}
        {slides.map((slideImg, sIdx) => {
          const isActive = sIdx === currentHeroSlide;
          return (
            <div
              key={sIdx}
              className={`absolute inset-0 w-full h-full overflow-hidden transition-opacity duration-1000 ease-in-out ${isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10'
                }`}
            >
              <div
                className={`w-full h-full bg-cover bg-center transition-transform duration-7000 ease-linear ${isActive ? 'scale-105' : 'scale-100'
                  }`}
                style={{ backgroundImage: `url('${slideImg}')` }}
              />
            </div>
          );
        })}

        {/* Dynamic Architectural Dark Overlays - Smooth Seamless RTL Blending Without Any Hard Lines */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#0D2137] via-[#0D2137]/80 via-40% to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137] via-transparent to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-0 pattern-blueprint-dark opacity-35 z-10 pointer-events-none"></div>

        {/* Hero Content Container */}
        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-28 z-20">
          <div className="max-w-2xl flex flex-col gap-6 text-white">

            {/* Status & Location Badge */}
            <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full w-fit border border-white/20 shadow-sm animate-fadeIn">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9] animate-pulse"></span>
              <span className="text-xs font-semibold text-[#5bb8fe]">
                {cms.heroBadge}
              </span>
              <span className="text-white/30">|</span>
              <span className="text-xs text-white/80 font-mono">
                {settings.branchName}
              </span>
            </div>

            {/* Hero Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.25] sm:leading-[1.2] drop-shadow-sm">
              {cms.heroTitle.includes('تعمل معك بدقة') ? (
                <>
                  حلول تشغيلية <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#5bb8fe]">
                    تعمل معك بدقة.
                  </span>
                </>
              ) : (
                cms.heroTitle
              )}
            </h1>

            {/* Subheading */}
            <p className="text-slate-200 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
              {cms.heroSubtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact#book"
                className="px-6 py-3.5 bg-gradient-to-r from-[#0284C7] to-[#0369a1] hover:from-[#0EA5E9] hover:to-[#0284C7] text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/25 transition-all duration-200 flex items-center gap-2.5 text-xs sm:text-sm hover:-translate-y-0.5 active:translate-y-0 group"
              >
                <FlipCalendarIcon className="w-4 h-4 text-white" />
                <span>{cms.heroCtaText}</span>
                <ArrowLeft className="w-4 h-4 stroke-[2] group-hover:-translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="px-5 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold rounded-xl border border-white/20 transition-all text-xs sm:text-sm"
              >
                استكشف كافة الخدمات
              </Link>
            </div>

            {/* Quick Indicators with Direct Engineers Hotline & WhatsApp */}
            <div className="flex flex-wrap items-center gap-3 pt-4 text-xs text-slate-300">
              <div className="flex items-center gap-2 bg-black/25 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/10">
                <ShieldCheck className="w-4 h-4 text-[#0EA5E9] stroke-[2]" />
                <span>{cms.guaranteeText}</span>
              </div>
              <div className="flex items-center gap-2 bg-black/25 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/10">
                <Clock className="w-4 h-4 text-[#0EA5E9] stroke-[2]" />
                <span>استجابة طارئة: {cms.responseTime}</span>
              </div>
              <a
                href="https://wa.me/966568514702"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-emerald-950/40 hover:bg-emerald-600/70 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-emerald-500/30 hover:border-emerald-400 transition text-emerald-200 hover:text-white"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" size={16} />
                <span>واتساب المهندس: <strong className="font-mono dir-ltr text-emerald-300">056 851 4702</strong></span>
              </a>
              <a
                href="tel:0568514702"
                className="flex items-center gap-2 bg-black/30 hover:bg-[#0284C7]/40 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/15 hover:border-[#0EA5E9] transition text-white"
              >
                <Phone className="w-3.5 h-3.5 text-[#0EA5E9] stroke-[2]" />
                <span>هاتف العمليات: <strong className="font-mono dir-ltr text-[#5bb8fe]">056 851 4702</strong></span>
              </a>
            </div>

          </div>
        </div>

        {/* Hero Slider Controls (Indicators & Arrows) */}
        {slides.length > 1 && (
          <div className="absolute bottom-6 left-6 right-6 z-20 max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
            {/* Slide Dots */}
            <div className="flex items-center gap-2 bg-[#0D2137]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              {slides.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setCurrentHeroSlide(dotIdx)}
                  aria-label={`الشريحة ${dotIdx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${dotIdx === currentHeroSlide
                    ? 'w-7 bg-[#0EA5E9]'
                    : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                />
              ))}
              <span className="text-[10px] font-mono text-slate-300 mr-2 dir-ltr">
                {String(currentHeroSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>

            {/* Prev / Next Arrows */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={handlePrevSlide}
                aria-label="السابق"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md flex items-center justify-center border border-white/15 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextSlide}
                aria-label="التالي"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md flex items-center justify-center border border-white/15 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 2. Visual Bento Services Cards (Each with Photo + Icon + Hover FX) */}
      <section className="relative z-20 max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8 -mt-6 sm:-mt-14 lg:-mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.slice(0, 4).map((card, idx) => {
            const IconComp = ICON_MAP[card.icon] || Wrench;
            return (
              <Link
                key={card.id || idx}
                href={`/services#${card.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl card-hover-fx flex flex-col justify-between min-h-[290px] transition-all duration-300 hover:border-[#0284C7]/50"
              >
                {/* Embedded Card Photo Header */}
                <div className="h-36 w-full overflow-hidden relative bg-slate-100">
                  <img
                    src={card.imageUrl || '/images/engineers-team.png'}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/80 via-[#0D2137]/30 to-transparent"></div>

                  {/* Top Badge and Icon Over Image */}
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-white bg-[#0D2137]/80 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/15">
                      {card.badge}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[#0284C7] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                      <IconComp className="w-4 h-4 stroke-[2]" />
                    </div>
                  </div>

                  <div className="absolute bottom-2.5 right-3 left-3 text-white">
                    <span className="text-[10px] text-[#5bb8fe] font-mono block">
                      {card.category}
                    </span>
                  </div>
                </div>

                {/* Card Text Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#0D2137] group-hover:text-[#0284C7] transition-colors leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-2">
                      {card.shortDesc || card.fullDesc}
                    </p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0284C7]">
                    <span>استكشف تفاصيل الخدمة</span>
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Operational KPIs with Animated Number Counters */}
      <section className="max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8 pt-12 sm:pt-20">
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 lg:p-10 shadow-sm pattern-architectural">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 text-center">
            <div className="p-2.5 sm:p-4 border-l border-slate-200/80">
              <span className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-[#0D2137] block mb-1">
                <AnimatedCounter value={cms.activeFacilities} />
              </span>
              <span className="text-[11px] sm:text-xs text-slate-500 font-semibold block leading-tight">منشأة وبرج مدار بالرياض</span>
            </div>
            <div className="p-2.5 sm:p-4 border-l border-slate-200/80">
              <span className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-[#0284C7] block mb-1">
                <AnimatedCounter value={cms.uptimeSla} />
              </span>
              <span className="text-[11px] sm:text-xs text-slate-500 font-semibold block leading-tight">الالتزام باتفاقية الـ SLA</span>
            </div>
            <div className="p-2.5 sm:p-4 border-l border-slate-200/80">
              <span className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-emerald-600 block mb-1">
                <AnimatedCounter value={cms.certifiedEngineers || '85+'} />
              </span>
              <span className="text-[11px] sm:text-xs text-slate-500 font-semibold block leading-tight">كوادر هندسية معتمدة</span>
            </div>
            <div className="p-2.5 sm:p-4">
              <div className="flex items-baseline justify-center gap-1 mb-1 font-mono">
                <span className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-[#0D2137] dir-ltr">
                  15 - 30
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0D2137]">دقيقة</span>
              </div>
              <span className="text-[11px] sm:text-xs text-slate-500 font-semibold block leading-tight">زمن الاستجابة للطوارئ</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Operational Transparency Section (تشغيل أوضح لمنشأتك) */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Visual with stats */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 group">
              <img
                src={settings.images.engineersPhoto || '/images/engineers-team.png'}
                alt="فريق فلو تيك الميداني"
                className="w-full h-80 sm:h-[450px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/80 via-transparent to-transparent flex items-end p-5 sm:p-7">
                <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 sm:p-5 w-full shadow-lg border border-white/20 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <strong className="text-xs sm:text-sm text-[#0D2137] block">أوامر العمل الرقمية الموثقة</strong>
                      <span className="text-[11px] text-slate-500">تتبع رقمي فوري بنسبة إنجاز 100%</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg shrink-0">
                    SLA: {cms.uptimeSla}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Copy and Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold text-[#0284C7] bg-[#0284C7]/10 px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-2">
                الشفافية التشغيلية بالرياض
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0D2137] leading-tight">
                تشغيل أوضح لمنشأتك.. بلا مفاجآت وبلا فجوات.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                ندرك في فلو تيك أن انقطاع التكييف أو تعطل المصاعد والكهرباء يكلف أعمالك خسائر فادحة؛ لذلك أسسنا منظومة صيانة استباقية تعتمد على الفحص الدوري الدقيق قبل وقوع الأعطال.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {[
                {
                  title: 'إدارة رقمية وتتبع للتذاكر 24/7',
                  desc: 'لوحة تحكم وتطبيق مخصص لمدير المنشأة لمتابعة مراحل كل تذكرة واستجابة المهندسين لحظياً.',
                  icon: Zap,
                },
                {
                  title: 'فريق هندسي سعودي معتمد',
                  desc: 'مهندسون وفنيون مرخصون من الهيئة السعودية للمهندسين متواجدون في قلب العاصمة الرياض.',
                  icon: ShieldCheck,
                },
                {
                  title: 'ضمان ذهبي 14 يوماً على كافة الإصلاحات',
                  desc: 'التزام بإعادة الفحص والتدخل المجاني الفوري لأي ملاحظة تشغيلية بدون أي تكلفة إضافية.',
                  icon: CheckCircle2,
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs card-hover-fx">
                    <div className="w-10 h-10 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#0D2137]">{item.title}</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Link
                href="/about"
                className="px-5 py-2.5 bg-[#0D2137] hover:bg-[#0284C7] text-white text-xs font-bold rounded-xl transition flex items-center gap-2"
              >
                <span>تعرف على قصة فلو تيك</span>
                <ChevronLeft className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Certified 5-Phase Process Banner */}
      <section className="bg-[#0D2137] text-white py-16 sm:py-20 relative overflow-hidden pattern-blueprint-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#0EA5E9] bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-3 border border-white/10">
              دورة العمليات الهندسية المعتمدة
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold">
              كيف نعمل؟ 5 مراحل تضمن انضباط منشأتك
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-2">
              من الفحص والمسح الأولي المجاني بالرياض وحتى الضمان الفني والمراقبة السحابية المستمرة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { num: '01', title: 'المسح والتدقيق', time: 'خلال 48 ساعة' },
              { num: '02', title: 'خطة الـ SLA', time: '3 - 5 أيام' },
              { num: '03', title: 'الانتشار الميداني', time: 'أسبوع واحد' },
              { num: '04', title: 'المراقبة والاستجابة', time: '24/7 فوري' },
              { num: '05', title: 'الضمان المعتمد', time: 'تقارير دورية' },
            ].map((step, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition group text-right card-hover-fx"
              >
                <span className="text-2xl font-bold font-mono text-[#0EA5E9] block mb-2">{step.num}</span>
                <h4 className="text-sm font-bold text-white mb-1">{step.title}</h4>
                <span className="text-[11px] font-mono text-slate-400">{step.time}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/how-we-work"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl transition shadow-lg"
            >
              <span>استكشف تفاصيل ومخرجات المراحل الخمس</span>
              <ArrowLeft className="w-4 h-4 stroke-[2]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Projects Showcase Section (Controlled Dynamically by Admin Master Toggle) */}
      {projectsSettings.enabled && projects.filter((p) => p.active).length > 0 && (
        <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0284C7]/10 text-[#0284C7] text-xs font-bold border border-[#0284C7]/20">
                <Briefcase className="w-3.5 h-3.5" />
                <span>{projectsSettings.sectionBadge || 'أعمالنا ومشاريعنا المعتمدة'}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0D2137]">
                {projectsSettings.sectionTitle || 'سجل حافل بالانضباط التشغيلي في كبرى منشآت العاصمة'}
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {projectsSettings.sectionSubtitle || 'نماذج واقعية من مشاريع إدارة المرافق والصيانة الوقائية التي ننفذها ونشرف عليها في الرياض.'}
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D2137] hover:bg-[#0284C7] text-white text-xs font-bold transition shadow-xs shrink-0 self-start md:self-auto"
            >
              <span>عرض كافة المشاريع ودراسات الحالة</span>
              <ArrowLeft className="w-4 h-4 stroke-[2]" />
            </Link>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects
              .filter((p) => p.active)
              .slice(0, 3)
              .map((prj) => (
                <div
                  key={prj.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm card-hover-fx flex flex-col justify-between group"
                >
                  {/* Photo Header */}
                  <div className="h-52 w-full overflow-hidden relative bg-slate-100">
                    <img
                      src={prj.imageUrl || '/images/hero-architectural.png'}
                      alt={prj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/90 via-[#0D2137]/30 to-transparent"></div>
                    <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-white bg-[#0D2137]/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15">
                        {prj.category}
                      </span>
                      <span className="text-[10px] font-bold text-white bg-emerald-600 px-2 py-0.5 rounded-md">
                        عقد سارٍ
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3 left-3 text-white">
                      <span className="text-[10px] text-[#5bb8fe] font-mono block">
                        العميل: {prj.client}
                      </span>
                      <h3 className="text-base font-bold text-white drop-shadow-sm mt-0.5 line-clamp-1">
                        {prj.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="font-semibold text-slate-700">{prj.location}</span>
                      <span>•</span>
                      <span className="font-mono text-[#0284C7] font-bold">{prj.area}</span>
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {prj.description}
                    </p>

                    {prj.metrics && prj.metrics.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {prj.metrics.slice(0, 2).map((m, mIdx) => (
                          <div key={mIdx} className="p-2 bg-slate-50 rounded-lg text-center border border-slate-100">
                            <span className="text-xs font-bold text-[#0D2137] font-mono block">
                              <AnimatedCounter value={m.value} />
                            </span>
                            <span className="text-[9px] text-slate-500 block truncate">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0284C7]">
                      <Link href="/projects" className="hover:underline flex items-center gap-1.5">
                        <span>تفاصيل العقد ونطاق العمل</span>
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* 7. Booking Form Section (Single Riyadh Branch) */}
      <section id="quote-request" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-slate-200 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold text-[#0284C7] bg-[#0284C7]/10 px-3 py-1 rounded-full uppercase tracking-wider inline-block">
              طلب معاينة ميدانية مجانية
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0D2137]">
              جاهز لرفع كفاءة تشغيل منشأتك بالرياض؟
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              يقوم مهندسونا المتخصصون بزيارة موقعك وإجراء تقييم أولي شامل لكافة أنظمة المنشأة مع خطة مخصصة لترشيد تكاليف الصيانة الدورية.
            </p>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#0D2137] font-bold">
                <MapPin className="w-4 h-4 text-[#0284C7] stroke-[2]" />
                <span>{settings.branchName}: {settings.address}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Phone className="w-4 h-4 text-[#0284C7] stroke-[2]" />
                <span className="font-mono">هاتف العمليات: {settings.phone}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 bg-slate-50/70 border border-slate-200 rounded-2xl text-center space-y-4">
              <FlipCalendarIcon className="w-12 h-12 text-[#0284C7] mx-auto" />
              <h3 className="text-lg font-bold text-[#0D2137]">احجز موعد الزيارة الهندسية الآن</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                قم بالانتقال إلى صفحة طلب المعاينة المباشرة لتعبئة بيانات منشأتك واستلام رقم طلبك الفوري.
              </p>
              <Link
                href="/contact#book"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl transition shadow-md hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>الانتقال لنموذج حجز الفحص الميداني بالرياض</span>
                <ArrowLeft className="w-4 h-4 stroke-[2]" />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

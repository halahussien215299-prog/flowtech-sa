'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Droplets,
  Calendar,
  MessageCircle,
  MapPin,
  ChevronLeft,
  ShieldCheck,
  Building2,
  Wrench,
  Boxes,
  Zap,
  Phone,
  Mail,
  Send,
  Briefcase,
} from 'lucide-react';
import {
  XIcon,
  LinkedInIcon,
  WhatsAppIcon,
  InstagramIcon,
  YouTubeIcon,
  TikTokIcon,
  SnapchatIcon,
  FacebookIcon,
} from '@/components/common/SocialIcons';
import FlipCalendarIcon from '@/components/common/FlipCalendarIcon';
import { SiteSettings, ServiceItem } from '@/lib/types';

export default function Footer() {
  const [projectsEnabled, setProjectsEnabled] = useState(true);
  const [settings, setSettings] = useState<SiteSettings>({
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
      facebook: '',
      tiktok: '',
      snapchat: '',
    },
    images: {
      heroBackground: '/images/hero-architectural.png',
      heroSlides: ['/images/hero-architectural.png'],
      engineersPhoto: '/images/engineers-team.png',
      boardroomPhoto: '/images/executive-boardroom.png',
      facilitiesPhoto: '/images/saudi-facilities.png',
      logoImage: '/images/logo.png',
    },
  });

  const [services, setServices] = useState<ServiceItem[]>([]);

  useEffect(() => {
    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) setSettings(data.data);
      })
      .catch(() => {});

    fetch('/api/services', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) setServices(data.data);
      })
      .catch(() => {});

    fetch('/api/projects', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          setProjectsEnabled(data.settings.enabled !== false);
        }
      })
      .catch(() => {});
  }, []);

  const cleanPhone = settings.phone.replace(/\s+/g, '');
  const waUrl = settings.socialLinks.whatsapp || `https://wa.me/${cleanPhone.replace('+', '')}`;

  return (
    <footer className="bg-[#0D2137] text-white border-t border-white/10 mt-auto pattern-blueprint-dark">
      {/* Top Callout Banner */}
      <div className="border-b border-white/10 bg-[#0A192F]/90 backdrop-blur-sm py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-right">
            <span className="text-[#0EA5E9] text-xs font-bold uppercase tracking-wider bg-[#0EA5E9]/10 px-3 py-1 rounded-full border border-[#0EA5E9]/20 inline-block mb-2">
              جاهزية الاستجابة الميدانية 24/7 بالرياض
            </span>
            <h2 className="text-xl sm:text-3xl font-bold text-white">
              هل أنت مستعد لرفع كفاءة منشأتك وخفض تكاليف الصيانة؟
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl">
              مهندسونا جاهزون لزيارة موقعك بالرياض وإجراء الفحص الأولي وتقديم خطة تشغيلية ملزمة باتفاقية SLA معتمدة.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/contact#book"
              className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#075985] hover:bg-[#0EA5E9] text-white font-bold rounded-xl transition shadow-lg flex items-center gap-2 text-xs sm:text-sm group"
            >
              <FlipCalendarIcon className="w-4 h-4 text-white" />
              <span>حجز موعد فحص فوري</span>
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 sm:px-5 py-2.5 sm:py-3 bg-emerald-700 hover:bg-emerald-500 text-white font-bold rounded-xl transition shadow-lg flex items-center gap-2 text-xs sm:text-sm"
            >
              <MessageCircle className="w-4 h-4 stroke-[2]" />
              واتساب الأعمال
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {settings.images.logoImage || settings.logoUrl ? (
                <img
                  src={settings.images.logoImage || settings.logoUrl}
                  alt={settings.brandName}
                  className="h-10 w-auto object-contain rounded-lg bg-white/10 p-1"
                 width={168} height={168} loading="eager" decoding="async" />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-[#075985] flex items-center justify-center text-white">
                  <Droplets className="w-6 h-6 stroke-[2]" />
                </div>
              )}
              <div>
                <span className="text-xl font-bold text-white block">{settings.brandName}</span>
                <span className="text-[10px] text-slate-300">{settings.brandTagline}</span>
              </div>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              شريكك الهندسي المعتمد لإدارة وتشغيل الأصول العقارية والمرافق الحيوية في المملكة العربية السعودية، ملتزمون بتحقيق أعلى كفاءة تشغيلية ومواءمة أهداف رؤية 2030 للاستدامة.
            </p>

            {/* Social Media Links with Official Modern Vectors */}
            <div className="pt-2">
              <span className="text-[11px] text-slate-300 block mb-2 font-semibold">حسابات التواصل الرسمية:</span>
              <div className="flex flex-wrap items-center gap-2">
                {settings.socialLinks.twitter && (
                  <a
                    href={settings.socialLinks.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#075985] text-white flex items-center justify-center p-2 transition border border-white/10 hover:border-transparent"
                    title="منصة X الرسمية"
                  >
                    <XIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {settings.socialLinks.linkedin && (
                  <a
                    href={settings.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#075985] text-white flex items-center justify-center p-2 transition border border-white/10 hover:border-transparent"
                    title="LinkedIn"
                  >
                    <LinkedInIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {settings.socialLinks.instagram && (
                  <a
                    href={settings.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#075985] text-white flex items-center justify-center p-2 transition border border-white/10 hover:border-transparent"
                    title="Instagram"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {settings.socialLinks.youtube && (
                  <a
                    href={settings.socialLinks.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#075985] text-white flex items-center justify-center p-2 transition border border-white/10 hover:border-transparent"
                    title="YouTube"
                  >
                    <YouTubeIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {settings.socialLinks.whatsapp && (
                  <a
                    href={settings.socialLinks.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-emerald-700 text-white flex items-center justify-center p-2 transition border border-white/10 hover:border-transparent"
                    title="WhatsApp"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {settings.socialLinks.tiktok && (
                  <a
                    href={settings.socialLinks.tiktok}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-black text-white flex items-center justify-center p-2 transition border border-white/10 hover:border-transparent"
                    title="TikTok"
                  >
                    <TikTokIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {(settings.socialLinks.snapchat || true) && (
                  <a
                    href={settings.socialLinks.snapchat || 'https://www.snapchat.com/add/flowtechsd'}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#FFFC00] hover:text-black text-white flex items-center justify-center p-2 transition border border-white/10 hover:border-[#FFFC00]"
                    title="حساب Snapchat الرسمي"
                  >
                    <SnapchatIcon className="w-4 h-4" />
                  </a>
                )}
                {settings.socialLinks.facebook && (
                  <a
                    href={settings.socialLinks.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-blue-600 text-white flex items-center justify-center p-2 transition border border-white/10 hover:border-transparent"
                    title="Facebook"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#075985]"></span>
              روابط المنظومة
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {[
                { label: 'الرئيسية', href: '/' },
                { label: 'عن فلو تيك ورؤيتنا', href: '/about' },
                { label: 'الخدمات الهندسية', href: '/services' },
                ...(projectsEnabled ? [{ label: 'أعمالنا ومشاريعنا المعتمدة', href: '/projects' }] : []),
                { label: 'القطاعات والمنشآت المخدومة', href: '/sectors' },
                { label: 'فلو ديزاين | Flow Design', href: '/flow-design' },
                    { label: 'مراحل العمل', href: '/how-we-work' },
                { label: 'طلب معاينة ميدانية', href: '/contact#book' },
                { label: 'بوابة إدارة العمليات', href: '/admin/login' },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover:text-white transition flex items-center gap-1.5">
                    <ChevronLeft className="w-3.5 h-3.5 text-slate-300 stroke-[2]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services (Dynamic) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              الخدمات التخصصية
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {services.length > 0 ? (
                services.slice(0, 5).map((srv) => (
                  <li key={srv.id}>
                    <Link
                      href={`/services#${srv.slug}`}
                      className="flex items-center gap-2 hover:text-white transition"
                    >
                      <Wrench className="w-3.5 h-3.5 text-[#0EA5E9] stroke-[2]" />
                      <span>{srv.title}</span>
                    </Link>
                  </li>
                ))
              ) : (
                <>
                  <li className="flex items-center gap-2 hover:text-white transition">
                    <Wrench className="w-3.5 h-3.5 text-[#0EA5E9] stroke-[2]" />
                    الصيانة الدورية والوقائية المتكاملة (PPM)
                  </li>
                  <li className="flex items-center gap-2 hover:text-white transition">
                    <Building2 className="w-3.5 h-3.5 text-[#0EA5E9] stroke-[2]" />
                    إدارة المرافق والتشغيل الشامل للمنشآت
                  </li>
                  <li className="flex items-center gap-2 hover:text-white transition">
                    <Boxes className="w-3.5 h-3.5 text-[#0EA5E9] stroke-[2]" />
                    سلاسل التوريد وقطع الغيار المعتمدة
                  </li>
                  <li className="flex items-center gap-2 hover:text-white transition">
                    <Zap className="w-3.5 h-3.5 text-[#0EA5E9] stroke-[2]" />
                    مشاريع الأنظمة الكهروميكانيكية (MEP)
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Single Riyadh Branch - Headquarters */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              المقر الرئيسي ({settings.city})
            </h3>
            <div className="space-y-3.5 text-xs text-slate-300">
              <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl space-y-1.5">
                <div className="flex items-center gap-2 text-white font-bold">
                  <MapPin className="w-4 h-4 text-[#0EA5E9] stroke-[2]" />
                  <span>{settings.branchName}</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed pr-6">
                  {settings.address}
                </p>
                <div className="text-[11px] font-mono text-[#5bb8fe] pr-6 flex items-center gap-1.5 pt-1">
                  <Phone className="w-3 h-3 text-[#0EA5E9]" />
                  <span>هاتف: {settings.phone}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1">
                <span className="text-[11px] text-slate-300 block">البريد الإلكتروني للعمليات والعقود:</span>
                <a href={`mailto:${settings.email}`} className="text-white hover:text-[#0EA5E9] font-mono block">
                  {settings.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10 py-5 px-4 sm:px-6 lg:px-8 text-xs text-slate-300 bg-[#081524]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-right">
          <p>© {new Date().getFullYear()} {settings.brandName}. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>المقر: {settings.city} • سجل تجاري: {settings.commercialReg}</span>
            <span>مرخص رسمياً بالمملكة</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

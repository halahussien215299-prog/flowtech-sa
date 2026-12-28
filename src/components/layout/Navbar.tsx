'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Droplets,
  Phone,
  ShieldCheck,
  MapPin,
  Lock,
  Menu,
  X,
  ArrowLeft,
  Calendar,
} from 'lucide-react';
import FlipCalendarIcon from '@/components/common/FlipCalendarIcon';
import { WhatsAppIcon } from '@/components/common/SocialIcons';
import { SiteSettings } from '@/lib/types';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectsEnabled, setProjectsEnabled] = useState(true);
  const [settings, setSettings] = useState<SiteSettings>({
    brandName: 'فلو تيك',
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
    workingHours: 'على مدار الساعة 24/7',
    socialLinks: {
      twitter: '',
      linkedin: '',
      instagram: '',
      whatsapp: 'https://wa.me/966568514702',
      youtube: '',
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

  useEffect(() => {
    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setSettings(data.data);
        }
      })
      .catch((err) => console.error('Failed to load settings:', err));

    fetch('/api/projects', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          setProjectsEnabled(data.settings.enabled !== false);
        }
      })
      .catch((err) => console.error('Failed to load projects settings:', err));
  }, []);

  const navLinks = [
    { label: 'الرئيسية', href: '/' },
    { label: 'من نحن', href: '/about' },
    { label: 'خدماتنا', href: '/services' },
    ...(projectsEnabled ? [{ label: 'أعمالنا', href: '/projects' }] : []),
    { label: 'القطاعات', href: '/sectors' },
    { label: 'كيف نعمل', href: '/how-we-work' },
    { label: 'فلو ديزاين', href: '/flow-design' },
    { label: 'تواصل معنا', href: '/contact' },
  ];

  const cleanPhone = settings.phone.replace(/\s+/g, '');

  return (
    <>
      {/* Top Corporate Bar - Desktop Only */}
      <div className="bg-[#0D2137] text-white/80 text-xs py-2 px-4 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-white/90">
              <ShieldCheck className="w-3.5 h-3.5 text-[#075985] stroke-[2]" />
              صيانة وتشغيل وإدارة مرافق في الرياض
            </span>
            <span className="text-white/30">|</span>
            <span className="flex items-center gap-1.5 text-white/80">
              <MapPin className="w-3.5 h-3.5 text-amber-500 stroke-[2]" />
              {settings.branchName}: {settings.address.split('،')[0]}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-white/90">
              <Phone className="w-3.5 h-3.5 text-[#0EA5E9] stroke-[2]" />
              غرفة العمليات:
              <a
                href={`tel:${cleanPhone}`}
                className="text-white font-semibold hover:text-[#0EA5E9] font-mono dir-ltr transition"
              >
                {settings.phone}
              </a>
            </span>
            <span className="text-white/30">|</span>
            <span className="flex items-center gap-1.5 text-emerald-300 font-semibold">
              <Phone className="w-3.5 h-3.5 text-emerald-400 stroke-[2]" />
              طوارئ المهندسين:
              <a
                href="tel:0568514702"
                className="text-emerald-400 font-bold hover:text-white font-mono dir-ltr transition"
              >
                056 851 4702
              </a>
            </span>
            <span className="text-white/30">|</span>
            <Link
              href="/admin/dashboard"
              className="text-[#5bb8fe] hover:text-white flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white/5 hover:bg-white/10 transition"
            >
              <Lock className="w-3 h-3 stroke-[2]" />
              بوابة الإدارة
            </Link>
          </div>
        </div>
      </div>

      {/* Main Frosted Header */}
      <header className="sticky top-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#0D2137]/10 transition-[transform,opacity] duration-200 w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">

          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0">
            {settings.images.logoImage || settings.logoUrl ? (
              <img
                src={settings.images.logoImage || settings.logoUrl}
                alt={settings.brandName}
                className="h-8 sm:h-11 w-auto object-contain rounded-lg shrink-0"
               width={168} height={168} loading="eager" decoding="async" />
            ) : (
              <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl bg-[#0D2137] flex items-center justify-center text-white shadow-md group-hover:bg-[#075985] transition-colors duration-300 shrink-0">
                <Droplets className="w-4 h-4 sm:w-6 sm:h-6 text-[#0EA5E9] group-hover:text-white stroke-[2]" />
              </div>
            )}
            <div className="min-w-0">
              <div className="text-base sm:text-2xl font-bold text-[#0D2137] flex items-center gap-1.5 truncate">
                <span className="truncate">{settings.brandName.split('|')[0].trim()}</span>
                <span className="text-[9px] sm:text-xs uppercase tracking-wider text-[#075985] font-semibold bg-[#075985]/10 px-1.5 py-0.5 rounded hidden sm:inline-block">
                  FLOW TECH
                </span>
              </div>
              <p className="text-[10px] text-slate-600 font-medium hidden sm:block truncate">
                {settings.brandTagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-white/90 border border-[#0D2137]/10 rounded-full px-2 xl:px-3 py-1 shadow-xs shrink-0">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-[transform,opacity] duration-200 ${isActive
                      ? 'bg-[#0D2137] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0D2137] hover:bg-slate-100'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs Desktop */}
          <div className="hidden sm:flex items-center gap-2 xl:gap-2.5 shrink-0 whitespace-nowrap">
            <a
              href="https://wa.me/966568514702"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 xl:px-3 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-700 hover:text-white border border-emerald-200 rounded-lg transition shadow-2xs flex items-center gap-1.5 shrink-0"
              title="محادثة واتساب مباشرة مع المهندس المناوب"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" size={14} />
              <span className="hidden xl:inline">واتساب المهندس</span>
              <span className="xl:hidden">واتساب</span>
            </a>
            <a
              href={`tel:${cleanPhone}`}
              className="px-2.5 xl:px-3 py-2 text-xs font-semibold text-[#0D2137] bg-white border border-slate-200 rounded-lg hover:border-[#075985] hover:text-[#075985] transition shadow-2xs flex items-center gap-1.5 shrink-0"
              title="اتصال هاتفي بغرفة العمليات"
            >
              <Phone className="w-3.5 h-3.5 text-[#075985] stroke-[2]" />
              <span className="dir-ltr font-mono font-bold">{settings.phone}</span>
            </a>
            <Link
              href="/contact#book"
              className="px-3 xl:px-3.5 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#075985] to-[#0C4A6E] rounded-lg shadow-sm hover:from-[#0369A1] hover:to-[#075985] transition flex items-center gap-1.5 group shrink-0"
            >
              <FlipCalendarIcon className="w-3.5 h-3.5 text-white" />
              <span>طلب معاينة</span>
            </Link>
          </div>

          {/* Mobile Right Controls (Clean, Compact, Never Overflows) */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
            <Link
              href="/contact#book"
              className="px-2.5 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#075985] to-[#0C4A6E] rounded-lg shadow-sm hover:from-[#0369A1] hover:to-[#075985] transition flex items-center gap-1.5 group"
              title="طلب معاينة ميدانية"
            >
              <FlipCalendarIcon className="w-3.5 h-3.5 text-white" />
              <span>معاينة</span>
            </Link>
            <a
              href={`tel:${cleanPhone}`}
              className="p-1.5 rounded-xl bg-slate-100 hover:bg-[#075985] hover:text-white text-[#075985] transition"
              title="اتصال مباشر"
            >
              <Phone className="w-4 h-4 stroke-[2]" />
            </a>
            <a
              href="https://wa.me/966568514702"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-800 transition"
              title="واتساب مباشر"
            >
              <WhatsAppIcon className="w-4 h-4" size={16} />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-xl text-[#0D2137] hover:bg-slate-100 transition"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[2]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[2]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition ${isActive
                      ? 'bg-[#0D2137] text-white'
                      : 'text-slate-800 hover:bg-slate-50'
                    }`}
                >
                  <span>{link.label}</span>
                  <ArrowLeft className="w-4 h-4 stroke-[2] opacity-60" />
                </Link>
              );
            })}

            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
              <a
                href="https://wa.me/966568514702"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
              >
                <WhatsAppIcon className="w-4 h-4" size={16} />
                <span>واتساب المهندس</span>
              </a>
              <a
                href={`tel:${cleanPhone}`}
                className="py-2.5 px-3 rounded-xl bg-[#0D2137] hover:bg-[#075985] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
              >
                <Phone className="w-3.5 h-3.5 stroke-[2]" />
                <span>اتصال فوري</span>
              </a>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-semibold text-[#0D2137]">
                  <MapPin className="w-3.5 h-3.5 text-amber-500 stroke-[2]" />
                  المقر: {settings.city} - {settings.address.split('،')[0]}
                </span>
                <span className="font-mono text-[11px] text-[#075985] font-bold">{settings.phone}</span>
              </div>
              <Link
                href="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5 text-[#075985] stroke-[2]" />
                بوابة الإدارة والتشغيل السحابية
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

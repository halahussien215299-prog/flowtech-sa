'use client';

import React, { useState, useEffect } from 'react';
import { PhoneCall } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';

export default function FloatingContact() {
  const [mounted, setMounted] = useState(false);
  const [settings, setSettings] = useState({
    phone: '056 851 4702',
    whatsapp: '966568514702',
  });

  useEffect(() => {
    setMounted(true);
    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setSettings({
            phone: data.data.phone || '056 851 4702',
            whatsapp: data.data.whatsapp || '966568514702',
          });
        }
      })
      .catch(() => {});
  }, []);

  if (!mounted) return null;

  const cleanPhone = settings.phone.replace(/\s+/g, '');
  const cleanWhatsApp = settings.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(
    'مرحباً شركة فلو تيك، أود الاستفسار عن خدمات إدارة المرافق والصيانة الاستباقية بالرياض.'
  )}`;

  return (
    <aside
      aria-label="قنوات التواصل السريع"
      className="fixed bottom-24 sm:bottom-8 left-4 sm:left-6 z-40 flex flex-col gap-2.5 sm:gap-3 items-start pointer-events-auto"
    >
      {/* 1. Ultra-Modern WhatsApp Button with Tooltip and Glow */}
      <div className="relative group flex items-center">
        {/* WhatsApp Floating Action Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="محادثة مباشرة عبر واتساب"
          className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#128C7E] via-[#25D366] to-[#25D366] text-white flex items-center justify-center shadow-[0_8px_25px_rgba(37,211,102,0.4)] border-2 border-white/90 hover:scale-110 active:scale-95 transition-[transform,opacity] duration-300 group-hover:shadow-[0_10px_30px_rgba(37,211,102,0.6)] shrink-0"
        >
          {/* Subtle Radar Ripple */}
          <span className="absolute -inset-1 rounded-full bg-emerald-400/30 animate-ping opacity-60 pointer-events-none"></span>

          <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-sm" size={26} />

          {/* Active Status Dot */}
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full"></span>
        </a>

        {/* Desktop Tooltip Badge (appears to the right of the button) */}
        <div
          role="tooltip"
          className="hidden sm:flex items-center gap-2 bg-[#0D2137]/95 text-white text-xs px-3 py-1.5 rounded-xl shadow-xl border border-white/10 backdrop-blur-md opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-[transform,opacity] duration-300 pointer-events-none whitespace-nowrap mr-3"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <div className="text-right">
            <span className="font-bold block text-white text-[11px]">واتساب المهندس المناوب</span>
            <span className="text-[10px] text-emerald-300 font-mono dir-ltr">+966 56 851 4702</span>
          </div>
        </div>
      </div>

      {/* 2. Ultra-Modern Phone Call Button with Tooltip and Wave */}
      <div className="relative group flex items-center">
        {/* Call Floating Action Button */}
        <a
          href={`tel:${cleanPhone}`}
          aria-label="اتصال هاتفي مباشر بغرفة العمليات"
          className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#0D2137] via-[#0284C7] to-[#0EA5E9] text-white flex items-center justify-center shadow-[0_8px_25px_rgba(2,132,199,0.4)] border-2 border-white/90 hover:scale-110 active:scale-95 transition-[transform,opacity] duration-300 hover:shadow-[0_10px_30px_rgba(2,132,199,0.6)] shrink-0"
        >
          <PhoneCall className="w-5 h-5 sm:w-6 sm:h-6 drop-shadow-sm group-hover:animate-bounce" />
          
          {/* Active 24/7 badge */}
          <span className="absolute -bottom-1 -right-1 bg-[#0D2137] text-[#5bb8fe] text-[8px] sm:text-[9px] font-bold px-1.5 py-0.2 rounded-full border border-white/40 shadow-xs">
            24/7
          </span>
        </a>

        {/* Desktop Tooltip Badge (appears to the right of the button) */}
        <div
          role="tooltip"
          className="hidden sm:flex items-center gap-2 bg-[#0D2137]/95 text-white text-xs px-3 py-1.5 rounded-xl shadow-xl border border-white/10 backdrop-blur-md opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-[transform,opacity] duration-300 pointer-events-none whitespace-nowrap mr-3"
        >
          <span className="w-2 h-2 rounded-full bg-[#0EA5E9] animate-pulse"></span>
          <div className="text-right">
            <span className="font-bold block text-white text-[11px]">اتصال هاتفي مباشر 24/7</span>
            <span className="text-[10px] text-[#5bb8fe] font-mono dir-ltr">{settings.phone}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

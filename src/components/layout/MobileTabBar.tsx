'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Wrench,
  Building2,
  GitCommit,
  CalendarCheck,
} from 'lucide-react';
import FlipCalendarIcon from '@/components/common/FlipCalendarIcon';

export default function MobileTabBar() {
  const pathname = usePathname();

  // If in admin portal, do not show public bottom tab bar
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const tabs = [
    { label: 'الرئيسية', href: '/', icon: Home },
    { label: 'خدماتنا', href: '/services', icon: Wrench },
    { label: 'معاينة', href: '/contact', icon: CalendarCheck, highlight: true },
    { label: 'القطاعات', href: '/sectors', icon: Building2 },
    { label: 'كيف نعمل', href: '/how-we-work', icon: GitCommit },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-lg border-t border-[#0D2137]/10 py-1.5 px-3 shadow-2xl">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          const IconComponent = tab.icon;

          if (tab.highlight) {
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="flex flex-col items-center justify-center -mt-6 group"
              >
                <div className="w-13 h-13 rounded-full bg-gradient-to-r from-[#0284C7] to-[#0A192F] text-white flex items-center justify-center shadow-xl border-3 border-[#FDFBF7] group-active:scale-95 transition-transform">
                  <FlipCalendarIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-[10px] font-bold text-[#0D2137] mt-1">{tab.label}</span>
              </Link>
            );
          }

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-colors ${
                isActive ? 'text-[#0284C7] font-bold' : 'text-slate-500 hover:text-[#0D2137]'
              }`}
            >
              <IconComponent className={`w-5 h-5 stroke-[1.75] ${isActive ? 'text-[#0284C7]' : 'text-slate-400'}`} />
              <span className="text-[10px] mt-1">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

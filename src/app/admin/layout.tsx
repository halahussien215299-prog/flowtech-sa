'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  MailCheck,
  FileEdit,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Menu,
  X,
  Droplets,
  Eye,
  Wrench,
  Image as ImageIcon,
  Globe,
  Sliders,
  Briefcase,
} from 'lucide-react';
import { AdminUser, SiteSettings } from '@/lib/types';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isLoginPage = pathname === '/admin/login';

  const [authChecked, setAuthChecked] = useState(isLoginPage);

  useEffect(() => {
    if (!isLoginPage) {
      fetch('/api/auth')
        .then((res) => {
          if (!res.ok) {
            router.push('/admin/login');
            return null;
          }
          return res.json();
        })
        .then((authData) => {
          if (authData && authData.authenticated) {
            setAuthChecked(true);
            // Fetch profile & settings
            fetch('/api/profile')
              .then((res) => res.json())
              .then((data) => {
                if (data.success) setUser(data.data);
              })
              .catch((err) => console.error(err));

            fetch('/api/settings')
              .then((res) => res.json())
              .then((data) => {
                if (data.success) setSettings(data.data);
              })
              .catch((err) => console.error(err));
          } else {
            router.push('/admin/login');
          }
        })
        .catch(() => {
          router.push('/admin/login');
        });
    }
  }, [isLoginPage, router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth', { method: 'DELETE' });
      router.push('/admin/login');
    } catch (err) {
      router.push('/admin/login');
    }
  };

  if (isLoginPage) {
    return <div className="min-h-screen bg-[#0D2137]">{children}</div>;
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#0D2137] flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-3 border-[#0EA5E9] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-slate-300 text-sm font-semibold">جاري التحقق من الصلاحيات الأمنية...</p>
        </div>
      </div>
    );
  }

  const menuItems = [
    { label: 'لوحة التحكم والتشغيل', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'طلبات المعاينة الهندسية', href: '/admin/requests', icon: MailCheck },
    { label: 'إدارة وتعديل الخدمات', href: '/admin/services', icon: Wrench },
    { label: 'معرض أعمالنا ومشاريعنا', href: '/admin/projects', icon: Briefcase },
    { label: 'محرر صفحات الموقع (CMS)', href: '/admin/cms', icon: FileEdit },
    { label: 'الشعار والصور وبيانات التواصل', href: '/admin/site-settings', icon: ImageIcon },
    { label: 'إعدادات الـ SEO وأكواد البكسل', href: '/admin/seo', icon: Globe },
    { label: 'إعدادات الحساب والأمان', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col md:flex-row text-[#191c1d]">
      {/* Sidebar for Desktop */}
      <aside className="w-64 bg-[#0D2137] text-white shrink-0 hidden md:flex flex-col border-l border-white/10 shadow-xl">
        {/* Brand Header */}
        <div className="p-6 border-b border-white/10">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            {settings?.images?.logoImage || settings?.logoUrl ? (
              <img
                src={settings?.images?.logoImage || settings?.logoUrl}
                alt="Logo"
                className="w-10 h-10 object-contain rounded-xl bg-white/10 p-1"
              />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-[#0284C7] flex items-center justify-center text-white shadow-sm">
                <Droplets className="w-6 h-6 stroke-[2]" />
              </div>
            )}
            <div>
              <span className="text-base font-bold text-white block tracking-tight">
                {settings?.brandName?.split('|')[0] || 'فلو تيك'}
              </span>
              <span className="text-[10px] text-[#5bb8fe] font-mono tracking-wider uppercase block">
                بوابة الإدارة المركزية
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 flex-1 space-y-1 overflow-y-auto">
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 px-3 py-2">
            القوائم والعمليات
          </div>
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#0284C7] text-white shadow-sm font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 stroke-[2] ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="pt-4 text-[10px] uppercase font-bold tracking-wider text-slate-400 px-3 py-2">
            الروابط الخارجية
          </div>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/5 transition"
          >
            <span className="flex items-center gap-3">
              <ExternalLink className="w-4 h-4 text-slate-400 stroke-[2]" />
              <span>معاينة الموقع الحي</span>
            </span>
            <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-slate-400">RTL</span>
          </a>
        </nav>

        {/* User Footer Profile */}
        <div className="p-4 border-t border-white/10 bg-[#0A192F]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#0284C7]/20 border border-[#0284C7]/40 flex items-center justify-center text-[#5bb8fe] font-bold text-xs">
                م.ع
              </div>
              <div className="overflow-hidden">
                <span className="text-xs font-bold text-white block truncate">{user?.name || 'م. عبد العزيز'}</span>
                <span className="text-[10px] text-slate-400 block truncate">{user?.jobTitle || 'مدير العمليات بالرياض'}</span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="تسجيل الخروج"
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-white/5 transition"
            >
              <LogOut className="w-4 h-4 stroke-[2]" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header for Mobile & Desktop */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">المنظومة السحابية</span>
              <span className="text-slate-300">/</span>
              <span className="font-bold text-[#0D2137]">
                {menuItems.find((i) => i.href === pathname)?.label || 'لوحة التحكم'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs px-3 py-1 rounded-full font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>خادم الرياض متصل</span>
            </div>

            <a
              href="/"
              target="_blank"
              className="px-3 py-1.5 text-xs font-semibold text-[#0D2137] bg-slate-100 hover:bg-slate-200 rounded-lg transition flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5 stroke-[2]" />
              <span className="hidden sm:inline">عرض الموقع</span>
            </a>

            <button
              onClick={handleLogout}
              className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5 stroke-[2]" />
              <span className="hidden sm:inline">خروج</span>
            </button>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {sidebarOpen && (
          <div className="md:hidden bg-[#0D2137] text-white p-4 border-b border-white/10 space-y-1.5 animate-fadeIn">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold ${
                    pathname === item.href ? 'bg-[#0284C7] text-white' : 'text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[2]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <a href="/" target="_blank" className="text-xs text-[#5bb8fe]">
                معاينة الموقع الحي
              </a>
              <button onClick={handleLogout} className="text-xs text-red-400">
                تسجيل الخروج
              </button>
            </div>
          </div>
        )}

        {/* Page Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

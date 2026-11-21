'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Droplets,
  Mail,
  Lock,
  LogIn,
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@flowtech.sa');
  const [password, setPassword] = useState('admin123');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, remember })
      });

      const data = await res.json();
      if (data.success) {
        router.push('/admin/dashboard');
      } else {
        setError(data.error || 'تعذر تسجيل الدخول، يرجى التأكد من البيانات');
      }
    } catch (err) {
      setError('حدث خطأ في الاتصال بالخادم');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D2137] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Architectural Patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#0EA5E9_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#0284C7]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#0A192F] rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full relative z-10">
        {/* Card Container */}
        <div className="bg-white/95 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-7">
          
          {/* Logo & Header */}
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-[#0D2137] text-white flex items-center justify-center mx-auto shadow-lg border border-white/10">
              <Droplets className="w-8 h-8 text-[#0EA5E9] stroke-[2]" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0D2137]">
                فلو تيك | Flow Tech
              </h1>
              <p className="text-xs text-[#0284C7] font-semibold mt-1">
                المنظومة التشغيلية السحابية • بوابة فرع الرياض
              </p>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 stroke-[2]" />
              <span>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                البريد الإلكتروني المؤسسي
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 top-3 stroke-[2]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@flowtech.sa"
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none transition font-mono"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold text-slate-700">كلمة المرور</label>
                <span className="text-[11px] text-slate-400">افتراضية: admin123</span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-3 stroke-[2]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none transition font-mono"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded text-[#0284C7] focus:ring-[#0284C7]"
                />
                <span>تذكر بيانات الدخول</span>
              </label>
              <span className="text-slate-400 text-[11px]">تشفير آمن 256-bit</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 bg-gradient-to-r from-[#0284C7] to-[#0D2137] hover:from-[#0EA5E9] hover:to-[#0284C7] text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-xs sm:text-sm disabled:opacity-50 mt-2"
            >
              {loading ? (
                <span>جارٍ التحقق...</span>
              ) : (
                <>
                  <LogIn className="w-4 h-4 stroke-[2]" />
                  <span>تسجيل الدخول إلى لوحة العمليات</span>
                </>
              )}
            </button>
          </form>

          {/* Back to Public Site */}
          <div className="pt-3 border-t border-slate-100 text-center">
            <Link
              href="/"
              className="text-xs text-slate-500 hover:text-[#0284C7] font-semibold transition flex items-center justify-center gap-1.5"
            >
              <span>العودة إلى الموقع العام الرئيسي</span>
              <ArrowLeft className="w-3.5 h-3.5 stroke-[2]" />
            </Link>
          </div>

        </div>

        {/* Footer Security Badge */}
        <div className="text-center mt-6 text-slate-400 text-xs flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 stroke-[2]" />
          <span>المقر الرئيسي: الرياض • المملكة العربية السعودية</span>
        </div>
      </div>
    </div>
  );
}

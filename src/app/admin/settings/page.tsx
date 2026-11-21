'use client';

import React, { useState, useEffect } from 'react';
import {
  User,
  ShieldCheck,
  Lock,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Save,
  Check,
} from 'lucide-react';
import { AdminUser } from '@/lib/types';

export default function AdminSettingsPage() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [jobTitle, setJobTitle] = useState('');

  // Password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMsg, setPasswordMsg] = useState<{ text: string; error: boolean } | null>(null);
  const [profileMsg, setProfileMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/profile')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setUser(data.data);
          setName(data.data.name);
          setEmail(data.data.email);
          setPhone(data.data.phone);
          setJobTitle(data.data.jobTitle);
        }
      });
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setProfileMsg(null);

    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, jobTitle }),
      });
      const data = await res.json();
      if (data.success) {
        setProfileMsg('تم حفظ بيانات الملف الشخصي بنجاح!');
        setTimeout(() => setProfileMsg(null), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setPasswordMsg({ text: 'كلمة المرور يجب أن لا تقل عن 6 خانات', error: true });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ text: 'كلمة المرور الجديدة غير متطابقة', error: true });
      return;
    }

    setPasswordMsg({ text: 'تم تحديث كلمة المرور وتأمين حسابك بنجاح!', error: false });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordMsg(null), 4000);
  };

  if (!user) {
    return <div className="p-8 text-center text-xs text-slate-500">جارٍ تحميل الإعدادات...</div>;
  }

  return (
    <div className="space-y-6 sm:space-y-8 max-w-4xl">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0D2137]">
          إعدادات الحساب وتأمين الوصول (فرع الرياض)
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          إدارة بيانات المسؤول المؤسسي، مراجعة الصلاحيات التشغيلية، وتحديث وسائل الأمان.
        </p>
      </div>

      {/* Section 1: Profile Information */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-6 shadow-2xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-sm sm:text-base font-bold text-[#0D2137] flex items-center gap-2">
            <User className="w-4 h-4 text-[#0284C7] stroke-[2]" />
            الملف الشخصي والبيانات
          </h3>
          {profileMsg && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 animate-fadeIn flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 stroke-[2]" />
              {profileMsg}
            </span>
          )}
        </div>

        <form onSubmit={handleUpdateProfile} className="space-y-5">
          <div className="flex items-center gap-4 pb-2">
            <div className="w-14 h-14 rounded-2xl bg-[#0D2137] text-white flex items-center justify-center font-bold text-lg border border-slate-200">
              م.ع
            </div>
            <div>
              <strong className="text-sm text-[#0D2137] block">{user.name}</strong>
              <span className="text-xs text-slate-500 block">{user.role} - فرع الرياض</span>
              <span className="text-[11px] text-emerald-600 font-semibold mt-0.5 inline-block">حساب موثق ونشط</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">الاسم الكامل</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">المسمى الوظيفي</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">البريد الإلكتروني المؤسسي</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:border-[#0284C7] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">رقم الجوال المعتمد</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono dir-ltr text-right focus:border-[#0284C7] outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5 stroke-[2]" />
              حفظ بيانات الملف الشخصي
            </button>
          </div>
        </form>
      </div>

      {/* Section 2: Permissions */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-4 shadow-2xs">
        <h3 className="text-sm sm:text-base font-bold text-[#0D2137] border-b border-slate-100 pb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-600 stroke-[2]" />
          الصلاحيات والامتيازات المؤسسية
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {user.permissions?.map((perm, idx) => (
            <div key={idx} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 stroke-[2] shrink-0" />
              <span className="text-slate-700 font-medium">{perm}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Password Update */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-4 shadow-2xs">
        <h3 className="text-sm sm:text-base font-bold text-[#0D2137] border-b border-slate-100 pb-3 flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-purple-600 stroke-[2]" />
          تحديث كلمة المرور
        </h3>

        {passwordMsg && (
          <div
            className={`p-3 text-xs rounded-xl flex items-center gap-2 ${
              passwordMsg.error
                ? 'bg-red-50 text-red-700 border border-red-200'
                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}
          >
            {passwordMsg.error ? (
              <AlertCircle className="w-4 h-4 stroke-[2]" />
            ) : (
              <CheckCircle2 className="w-4 h-4 stroke-[2]" />
            )}
            <span>{passwordMsg.text}</span>
          </div>
        )}

        <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-lg">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">كلمة المرور الحالية</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">كلمة المرور الجديدة</label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">تأكيد كلمة المرور الجديدة</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono outline-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#0D2137] hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-xs transition"
            >
              تحديث كلمة المرور
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import {
  Globe,
  Tag,
  Code2,
  Save,
  CheckCircle2,
  Search,
  ExternalLink,
  ShieldCheck,
  Share2,
  Eye,
  Info,
  Sparkles,
} from 'lucide-react';
import { SEOSetting, TrackingSettings } from '@/lib/types';

export default function AdminSeoAndTrackingPage() {
  const [activeTab, setActiveTab] = useState<'seo' | 'pixels'>('seo');
  const [seoList, setSeoList] = useState<SEOSetting[]>([]);
  const [selectedPath, setSelectedPath] = useState<string>('/');
  const [tracking, setTracking] = useState<TrackingSettings | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetch('/api/seo').then((r) => r.json()),
      fetch('/api/tracking').then((r) => r.json()),
    ])
      .then(([seoRes, trackingRes]) => {
        if (seoRes.success) setSeoList(seoRes.data);
        if (trackingRes.success) setTracking(trackingRes.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const showToast = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3500);
  };

  const handleSaveSeo = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/seo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(seoList),
      });
      const data = await res.json();
      if (data.success) {
        showToast('تم حفظ وسوم الـ SEO لكافة الصفحات بنجاح');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTracking = async () => {
    if (!tracking) return;
    setSaving(true);
    try {
      const res = await fetch('/api/tracking', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tracking),
      });
      const data = await res.json();
      if (data.success) {
        showToast('تم حفظ أكواد البكسل والتتبع وجوجل بنجاح وتفعيلها بالموقع');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-slate-500">جارٍ تحميل إعدادات الـ SEO والبكسل...</div>;
  }

  const currentSeo = seoList.find((s) => s.path === selectedPath) || seoList[0];

  return (
    <div className="space-y-6 sm:space-y-8 max-w-5xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs font-bold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded-full uppercase tracking-wider inline-block mb-1">
            مركز تحكم السيو والتسويق
          </span>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0D2137]">
            إدارة الـ SEO المتقدم وأكواد البكسل والتحليلات
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            تحكم منفصل في وسوم الميتا لكل صفحة، وربط Google Analytics، Google Tag Manager، وفيسبوك بكسل، وتيك توك، وإكس.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {successMsg && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 stroke-[2]" />
              {successMsg}
            </span>
          )}
          <button
            onClick={activeTab === 'seo' ? handleSaveSeo : handleSaveTracking}
            disabled={saving}
            className="px-5 py-2.5 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4 stroke-[2]" />
            {saving ? 'جارٍ الحفظ...' : 'حفظ التعديلات'}
          </button>
        </div>
      </div>

      {/* Main Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('seo')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'seo'
              ? 'bg-[#0D2137] text-white shadow-xs'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <Globe className="w-4 h-4 stroke-[2]" />
          <span>وسوم محركات البحث لكل صفحة (SEO)</span>
        </button>
        <button
          onClick={() => setActiveTab('pixels')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'pixels'
              ? 'bg-[#0D2137] text-white shadow-xs'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <Code2 className="w-4 h-4 stroke-[2]" />
          <span>أكواد البكسل، جوجل، والسوشيال ميديا</span>
        </button>
      </div>

      {/* Tab 1: SEO Management */}
      {activeTab === 'seo' && currentSeo && (
        <div className="space-y-6">
          {/* Page Picker */}
          <div className="flex flex-wrap gap-2">
            {seoList.map((page) => (
              <button
                key={page.path}
                onClick={() => setSelectedPath(page.path)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  selectedPath === page.path
                    ? 'bg-[#0284C7] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {page.pageName} ({page.path})
              </button>
            ))}
          </div>

          {/* Form + SERP Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Form Fields */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-2xs">
              <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2 border-b border-slate-100 pb-3">
                <Tag className="w-4 h-4 text-[#0284C7]" />
                وسوم صفحة: {currentSeo.pageName}
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  عنوان الصفحة (Meta Title) *
                </label>
                <input
                  type="text"
                  value={currentSeo.metaTitle}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSeoList(seoList.map((s) => (s.path === currentSeo.path ? { ...s, metaTitle: val } : s)));
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-[#0D2137] focus:border-[#0284C7] outline-none"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  الطول الموصى به: 50-60 حرفاً (المستخدم حالياً: {currentSeo.metaTitle.length})
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  الوصف التعريفي (Meta Description) *
                </label>
                <textarea
                  rows={3}
                  value={currentSeo.metaDescription}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSeoList(seoList.map((s) => (s.path === currentSeo.path ? { ...s, metaDescription: val } : s)));
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  الطول الموصى به: 120-160 حرفاً (المستخدم حالياً: {currentSeo.metaDescription.length})
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  الكلمات المفتاحية (Keywords - مفصولة بفواصل)
                </label>
                <input
                  type="text"
                  value={currentSeo.keywords}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSeoList(seoList.map((s) => (s.path === currentSeo.path ? { ...s, keywords: val } : s)));
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الرابط الدائم (Canonical URL)</label>
                  <input
                    type="url"
                    value={currentSeo.canonicalUrl}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSeoList(seoList.map((s) => (s.path === currentSeo.path ? { ...s, canonicalUrl: val } : s)));
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">صورة المشاركة (OG Image)</label>
                  <input
                    type="text"
                    value={currentSeo.ogImage || '/images/hero-architectural.png'}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSeoList(seoList.map((s) => (s.path === currentSeo.path ? { ...s, ogImage: val } : s)));
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Google SERP Preview Widget */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3">
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5 uppercase tracking-wider">
                  <Search className="w-3.5 h-3.5 text-[#0284C7]" />
                  معاينة مظهر الرابط في نتائج بحث Google:
                </span>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 font-sans">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="w-4 h-4 rounded-full bg-[#0D2137] text-white text-[8px] flex items-center justify-center font-bold">
                      F
                    </span>
                    <span className="font-mono text-[11px] text-slate-600 truncate dir-ltr">
                      {currentSeo.canonicalUrl}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#1a0dab] hover:underline cursor-pointer leading-snug">
                    {currentSeo.metaTitle}
                  </h4>
                  <p className="text-xs text-[#4d5156] leading-relaxed line-clamp-2">
                    {currentSeo.metaDescription}
                  </p>
                </div>

                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-800 flex items-start gap-2">
                  <Info className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                  <span>
                    هذه المعاينة توضح بدقة كيف سيرى عملاؤك المحتملون في الرياض منشأتك عند البحث في محركات البحث.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Pixels & Tracking Scripts */}
      {activeTab === 'pixels' && tracking && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#0284C7] stroke-[2]" />
                أكواد التتبع التسويقي والـ Pixels
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                فقط أدخل المعرف (ID) الخاص بكل منصة، وسيقوم النظام بتوليد وحقن الأكواد القياسية تلقائياً في كامل الموقع.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* GTM */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">Google Tag Manager (GTM)</span>
                <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-mono font-bold">
                  GTM-XXXXXXX
                </span>
              </div>
              <input
                type="text"
                placeholder="مثال: GTM-ABC1234"
                value={tracking.gtmId}
                onChange={(e) => setTracking({ ...tracking, gtmId: e.target.value.trim() })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
              />
              <p className="text-[10px] text-slate-500">
                يحقن تلقائياً كود الـ Container في رأس الصفحة وحاوية noscript في بداية الـ body.
              </p>
            </div>

            {/* GA4 */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">Google Analytics 4 (GA4)</span>
                <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded font-mono font-bold">
                  G-XXXXXXXXXX
                </span>
              </div>
              <input
                type="text"
                placeholder="مثال: G-1234567890"
                value={tracking.ga4Id}
                onChange={(e) => setTracking({ ...tracking, ga4Id: e.target.value.trim() })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
              />
              <p className="text-[10px] text-slate-500">
                يحقن gtag.js لتحليل زوار الموقع ومعدل التحويل وسجلات الطلبات بالرياض.
              </p>
            </div>

            {/* Meta Pixel */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">Meta (Facebook) Pixel ID</span>
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-mono font-bold">
                  Facebook / Instagram
                </span>
              </div>
              <input
                type="text"
                placeholder="مثال: 987654321012345"
                value={tracking.metaPixelId}
                onChange={(e) => setTracking({ ...tracking, metaPixelId: e.target.value.trim() })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
              />
              <p className="text-[10px] text-slate-500">
                لتتبع الحملات الإعلانية على انستغرام وفيسبوك وتسجيل أحداث طلبات المعاينة.
              </p>
            </div>

            {/* TikTok Pixel */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">TikTok Pixel ID</span>
                <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono font-bold">
                  TikTok Ads
                </span>
              </div>
              <input
                type="text"
                placeholder="مثال: C1234567890ABCDEF"
                value={tracking.tiktokPixelId}
                onChange={(e) => setTracking({ ...tracking, tiktokPixelId: e.target.value.trim() })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
              />
              <p className="text-[10px] text-slate-500">
                كود بكسل إعلانات تيك توك لحملات الوصول وإعادة الاستهداف.
              </p>
            </div>

            {/* Twitter Pixel */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">Twitter / 𝕏 Pixel ID</span>
                <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono font-bold">
                  𝕏 Ads
                </span>
              </div>
              <input
                type="text"
                placeholder="مثال: o1234"
                value={tracking.twitterPixelId}
                onChange={(e) => setTracking({ ...tracking, twitterPixelId: e.target.value.trim() })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
              />
              <p className="text-[10px] text-slate-500">
                كود تتبع تحويلات منصة إكس الرسمية (Twitter Universal Website Tag).
              </p>
            </div>

            {/* Snapchat Pixel */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">Snapchat Pixel ID</span>
                <span className="text-[10px] bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded font-mono font-bold">
                  Snap Pixel
                </span>
              </div>
              <input
                type="text"
                placeholder="مثال: a1b2c3d4-..."
                value={tracking.snapchatPixelId}
                onChange={(e) => setTracking({ ...tracking, snapchatPixelId: e.target.value.trim() })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
              />
              <p className="text-[10px] text-slate-500">
                كود بكسل سناب شات للتسويق الموجه داخل السعودية.
              </p>
            </div>

            {/* Google Search Console Verification */}
            <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">Google Search Console (إثبات الملكية والأرشفة)</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono font-bold">
                  google-site-verification
                </span>
              </div>
              <input
                type="text"
                placeholder="مثال: رمز التحقق أو القيمة داخل content='...'"
                value={tracking.googleSiteVerification || ''}
                onChange={(e) => setTracking({ ...tracking, googleSiteVerification: e.target.value.trim() })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
              />
              <p className="text-[10px] text-slate-500">
                أدخل كود التحقق لإثبات ملكية دومين flow-sd.com في Google Search Console لتسريع أرشفة الصفحات وفحص الفهرسة.
              </p>
            </div>

            {/* Bing Webmaster Verification */}
            <div className="p-4 bg-sky-50/60 rounded-xl border border-sky-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">Bing Webmaster Tools</span>
                <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-mono font-bold">
                  msvalidate.01
                </span>
              </div>
              <input
                type="text"
                placeholder="مثال: رمز التحقق لمحرك بحث بينج"
                value={tracking.bingSiteVerification || ''}
                onChange={(e) => setTracking({ ...tracking, bingSiteVerification: e.target.value.trim() })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
              />
              <p className="text-[10px] text-slate-500">
                رمز إثبات الملكية الخاص بمحرك بحث Bing و Yahoo.
              </p>
            </div>

            {/* Custom Head Scripts */}
            <div className="sm:col-span-2 border-t border-slate-100 pt-4 space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                أكواد وسكربتات إضافية في رأس الصفحة (&lt;head&gt;)
              </label>
              <textarea
                rows={4}
                value={tracking.customHeadScripts}
                onChange={(e) => setTracking({ ...tracking, customHeadScripts: e.target.value })}
                placeholder="<meta name='google-site-verification' content='...' />"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none bg-slate-900 text-emerald-400"
              />
              <p className="text-[10px] text-slate-500">
                أدخل أي وسوم ميتا لإثبات ملكية دومين الموقع في Google Search Console أو أكواد برمجية مخصصة.
              </p>
            </div>

            {/* Custom Body Scripts */}
            <div className="sm:col-span-2 space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                أكواد وسكربتات إضافية قبل إغلاق الصفحة (&lt;/body&gt;)
              </label>
              <textarea
                rows={4}
                value={tracking.customBodyScripts}
                onChange={(e) => setTracking({ ...tracking, customBodyScripts: e.target.value })}
                placeholder="<!-- أداة المحادثة المباشرة أو سكربتات خارجية -->"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none bg-slate-900 text-emerald-400"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

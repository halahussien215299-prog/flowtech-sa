'use client';

import React, { useState, useEffect } from 'react';
import {
  Image as ImageIcon,
  Building2,
  Phone,
  Mail,
  MapPin,
  Share2,
  Save,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  Eye,
  RefreshCw,
  Sparkles,
  Plus,
  Trash2,
  Layers,
} from 'lucide-react';
import { SiteSettings } from '@/lib/types';
import ImageUploader from '@/components/common/ImageUploader';
import { SnapchatIcon } from '@/components/common/SocialIcons';

export default function AdminSiteSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'branding' | 'heroSlider' | 'media' | 'contact' | 'social'>('heroSlider');

  useEffect(() => {
    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const s: SiteSettings = data.data;
          // Ensure heroSlides is an array
          if (!s.images.heroSlides || !Array.isArray(s.images.heroSlides)) {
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
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    setSavedSuccess(false);
    setError(null);

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSavedSuccess(true);
        if (data.data) {
          setSettings(data.data);
        }
        setTimeout(() => setSavedSuccess(false), 4000);
      } else {
        setError(data.error || 'تعذر حفظ التعديلات، يرجى المحاولة مرة أخرى');
      }
    } catch (err: any) {
      console.error(err);
      setError('حدث خطأ في الاتصال بالخادم أثناء الحفظ');
    } finally {
      setSaving(false);
    }
  };

  const handleAddHeroSlide = (uploadedUrl: string) => {
    if (!settings || !uploadedUrl) return;
    const currentSlides = settings.images.heroSlides || [];
    setSettings({
      ...settings,
      images: {
        ...settings.images,
        heroSlides: [...currentSlides, uploadedUrl],
        heroBackground: currentSlides[0] || uploadedUrl,
      },
    });
  };

  const handleRemoveHeroSlide = (index: number) => {
    if (!settings) return;
    const currentSlides = [...(settings.images.heroSlides || [])];
    currentSlides.splice(index, 1);
    setSettings({
      ...settings,
      images: {
        ...settings.images,
        heroSlides: currentSlides,
        heroBackground: currentSlides[0] || '/images/hero-architectural.png',
      },
    });
  };

  if (loading || !settings) {
    return <div className="p-8 text-center text-xs text-slate-500">جارٍ تحميل إعدادات الموقع...</div>;
  }

  const heroSlides = settings.images.heroSlides || [];

  return (
    <div className="space-y-6 sm:space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs font-bold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded-full uppercase tracking-wider inline-block mb-1">
            الهوية والوسائط وسلايدر الهيرو
          </span>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0D2137]">
            إدارة صور الهيرو، الشعار، والرفع من الجوال
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            إضافة أكثر من صورة للهيرو في سلايدر متحرك، رفع مباشر من كاميرا ومعرض الجوال، وتعديل الشعار ومعلومات التواصل.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedSuccess && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 stroke-[2]" />
              تم حفظ التعديلات ونشرها بنجاح!
            </span>
          )}
          {error && (
            <span className="text-xs font-bold text-red-600 bg-red-50 px-3 py-1.5 rounded-xl border border-red-200 flex items-center gap-1 animate-fadeIn">
              <AlertCircle className="w-4 h-4 stroke-[2]" />
              {error}
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2.5 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4 stroke-[2]" />
            {saving ? 'جارٍ الحفظ...' : 'حفظ ونشر التعديلات'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        {[
          { key: 'heroSlider', label: 'سلايدر صور الهيرو', icon: Layers },
          { key: 'branding', label: 'الشعار والهوية', icon: Building2 },
          { key: 'media', label: 'مكتبة صور الأقسام', icon: ImageIcon },
          { key: 'contact', label: 'بيانات التواصل والمقر', icon: Phone },
          { key: 'social', label: 'روابط السوشيال ميديا', icon: Share2 },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeTab === tab.key
                  ? 'bg-[#0D2137] text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5 stroke-[2]" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Hero Multi-Image Slider Manager */}
      {activeTab === 'heroSlider' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#0284C7]" />
                سلايدر صور الهيرو التفاعلي ({heroSlides.length} صور حالياً)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                تتحرك هذه الصور تلقائياً في خلفية الصفحة الرئيسية مع تأثير التكبير السينمائي (Ken Burns) ومؤشرات التنقل.
              </p>
            </div>
          </div>

          {/* Upload new slide from mobile or desktop */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <span className="text-xs font-bold text-[#0D2137] block">
              إضافة صورة جديدة لسلايدر الهيرو:
            </span>
            <ImageUploader
              onUploadComplete={(newUrl) => {
                if (newUrl) handleAddHeroSlide(newUrl);
              }}
              helperText="التقط صورة بكاميرا الجوال، أو اختر من المعرض أو جهازك ليتم إضافتها فوراً لسلايدر الهيرو."
            />
          </div>

          {/* Grid of current Hero Slides */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-700 block">
              الصور النشطة في سلايدر الهيرو:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {heroSlides.map((slideUrl, idx) => (
                <div
                  key={idx}
                  className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 group shadow-2xs flex flex-col"
                >
                  <div className="h-40 w-full overflow-hidden relative">
                    <img
                      src={slideUrl}
                      alt={`Hero Slide ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2 bg-[#0D2137]/80 text-white text-[10px] font-mono px-2 py-0.5 rounded-md font-bold">
                      شريحة #{idx + 1}
                    </div>
                    {idx === 0 && (
                      <div className="absolute bottom-2 right-2 bg-[#0284C7] text-white text-[9px] px-2 py-0.5 rounded-md font-bold">
                        الصورة الافتراضية
                      </div>
                    )}
                  </div>

                  <div className="p-3 bg-white flex items-center justify-between border-t border-slate-100 text-xs">
                    <span className="text-[10px] text-slate-400 font-mono truncate max-w-[120px]">
                      {slideUrl}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveHeroSlide(idx)}
                      disabled={heroSlides.length <= 1}
                      title="حذف هذه الشريحة"
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition disabled:opacity-30"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Branding & Logo */}
      {activeTab === 'branding' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xs">
          <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="w-4 h-4 text-[#0284C7] stroke-[2]" />
            شعار وهوية المنشأة
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">اسم الشركة الرسمي</label>
              <input
                type="text"
                value={settings.brandName}
                onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">الوصف التسويقي (Tagline)</label>
              <input
                type="text"
                value={settings.brandTagline}
                onChange={(e) => setSettings({ ...settings, brandTagline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            {/* Direct Mobile/Desktop Logo Uploader */}
            <div className="sm:col-span-2 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
              <span className="text-xs font-bold text-slate-700 block">
                رفع شعار الشركة (Logo Image):
              </span>
              <ImageUploader
                currentUrl={settings.images.logoImage || settings.logoUrl}
                onUploadComplete={(uploadedUrl) => {
                  setSettings({
                    ...settings,
                    logoUrl: uploadedUrl,
                    images: { ...settings.images, logoImage: uploadedUrl },
                  });
                }}
                helperText="ارفع ملف الشعار مباشرة من جوالك أو كمبيوترك (PNG بخلفية شفافة مفضل)."
              />
            </div>

            {/* Live Logo Preview in Header bar */}
            <div className="sm:col-span-2 p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">معاينة ظهور الشعار في الهيدر:</span>
                <span className="text-[11px] text-slate-500">يتكيف تلقائياً مع أحجام الشاشات المختلفة.</span>
              </div>
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                {settings.images.logoImage || settings.logoUrl ? (
                  <img
                    src={settings.images.logoImage || settings.logoUrl}
                    alt="Logo Preview"
                    className="h-10 w-auto object-contain"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-[#0D2137] flex items-center justify-center text-white">
                    <Sparkles className="w-5 h-5 text-[#0EA5E9]" />
                  </div>
                )}
                <div>
                  <span className="font-bold text-sm text-[#0D2137] block">
                    {settings.brandName.split('|')[0] || 'فلو تيك'}
                  </span>
                  <span className="text-[9px] text-[#0284C7] font-semibold">FLOW TECH</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Media Library with Direct Upload */}
      {activeTab === 'media' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#0284C7] stroke-[2]" />
                مكتبة صور الموقع الرئيسية (الرفع من الجوال والكمبيوتر)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                يمكنك التقاط صورة أو اختيار أي ملف من جهازك لاستبدال الصور في ثوانٍ.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Image 1: Engineers Team */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">صورة الطاقم الهندسي الميداني</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-mono">
                  صفحة الخدمات ومن نحن
                </span>
              </div>
              <ImageUploader
                currentUrl={settings.images.engineersPhoto}
                onUploadComplete={(url) => {
                  if (url) {
                    setSettings({
                      ...settings,
                      images: { ...settings.images, engineersPhoto: url },
                    });
                  }
                }}
              />
            </div>

            {/* Image 2: Boardroom Photo */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">صورة غرفة العمليات والتخطيط التنفيذي</span>
                <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded font-mono">
                  صفحة كيف نعمل
                </span>
              </div>
              <ImageUploader
                currentUrl={settings.images.boardroomPhoto}
                onUploadComplete={(url) => {
                  if (url) {
                    setSettings({
                      ...settings,
                      images: { ...settings.images, boardroomPhoto: url },
                    });
                  }
                }}
              />
            </div>

            {/* Image 3: Facilities Photo */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">صورة الأبراج والمرافق الحيوية</span>
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-mono">
                  صفحة القطاعات
                </span>
              </div>
              <ImageUploader
                currentUrl={settings.images.facilitiesPhoto}
                onUploadComplete={(url) => {
                  if (url) {
                    setSettings({
                      ...settings,
                      images: { ...settings.images, facilitiesPhoto: url },
                    });
                  }
                }}
              />
            </div>

            {/* Image 4: Primary Hero Background */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D2137]">صورة خلفية الهيدر الأساسية</span>
                <span className="text-[10px] bg-[#0284C7]/10 text-[#0284C7] px-2 py-0.5 rounded font-mono">
                  الهيدر الثابت
                </span>
              </div>
              <ImageUploader
                currentUrl={settings.images.heroBackground}
                onUploadComplete={(url) => {
                  if (url) {
                    setSettings({
                      ...settings,
                      images: { ...settings.images, heroBackground: url },
                    });
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Contact & Headquarters */}
      {activeTab === 'contact' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xs">
          <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2 border-b border-slate-100 pb-3">
            <Phone className="w-4 h-4 text-[#0284C7] stroke-[2]" />
            أرقام الهواتف والمقر الرئيسي (الرياض)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                رقم الهاتف الرئيسي / غرفة العمليات
              </label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">الرقم الموحد للطوارئ (Hotline)</label>
              <input
                type="text"
                value={settings.hotline}
                onChange={(e) => setSettings({ ...settings, hotline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">رقم واتساب الأعمال المباشر</label>
              <input
                type="text"
                value={settings.whatsapp}
                onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">البريد الإلكتروني للعمليات</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                عنوان المقر الرئيسي بالرياض (فرع الرياض الوحيد)
              </label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">المدينة</label>
              <input
                type="text"
                value={settings.city}
                onChange={(e) => setSettings({ ...settings, city: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">رقم السجل التجاري الرسمي</label>
              <input
                type="text"
                value={settings.commercialReg}
                onChange={(e) => setSettings({ ...settings, commercialReg: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Social Media */}
      {activeTab === 'social' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xs">
          <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2 border-b border-slate-100 pb-3">
            <Share2 className="w-4 h-4 text-[#0284C7] stroke-[2]" />
            روابط شبكات التواصل الاجتماعي
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">حساب منصة 𝕏 (تويتر)</label>
              <input
                type="url"
                value={settings.socialLinks.twitter}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    socialLinks: { ...settings.socialLinks, twitter: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">صفحة لينكد إن (LinkedIn)</label>
              <input
                type="url"
                value={settings.socialLinks.linkedin}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    socialLinks: { ...settings.socialLinks, linkedin: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">حساب انستغرام (Instagram)</label>
              <input
                type="url"
                value={settings.socialLinks.instagram}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    socialLinks: { ...settings.socialLinks, instagram: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">رابط واتساب الأعمال</label>
              <input
                type="url"
                value={settings.socialLinks.whatsapp}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    socialLinks: { ...settings.socialLinks, whatsapp: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">قناة يوتيوب (YouTube)</label>
              <input
                type="url"
                value={settings.socialLinks.youtube}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    socialLinks: { ...settings.socialLinks, youtube: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">حساب تيك توك (TikTok)</label>
              <input
                type="url"
                value={settings.socialLinks.tiktok}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    socialLinks: { ...settings.socialLinks, tiktok: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <SnapchatIcon className="w-3.5 h-3.5 text-amber-500" />
                <span>حساب سناب شات (Snapchat)</span>
              </label>
              <input
                type="url"
                value={settings.socialLinks.snapchat || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    socialLinks: { ...settings.socialLinks, snapchat: e.target.value },
                  })
                }
                placeholder="https://snapchat.com/add/flowtech.sa"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
              />
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Save Action Bar */}
      <div className="sticky bottom-4 z-40 bg-[#0D2137]/95 backdrop-blur-md text-white p-4 rounded-2xl shadow-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#0EA5E9]" />
          <span className="text-xs font-semibold">هل قمت بتعديل أرقام الهواتف أو الصور؟ اضغط حفظ لتطبيق التغييرات فورياً</span>
        </div>
        <div className="flex items-center gap-3">
          {savedSuccess && (
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4" />
              تم حفظ ونشر التعديلات بنجاح!
            </span>
          )}
          {error && (
            <span className="text-xs font-bold text-red-400 flex items-center gap-1 animate-fadeIn">
              <AlertCircle className="w-4 h-4" />
              {error}
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2.5 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl shadow-lg transition flex items-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4 stroke-[2]" />
            {saving ? 'جارٍ الحفظ الفوري...' : 'حفظ ونشر التعديلات الآن'}
          </button>
        </div>
      </div>
    </div>
  );
}

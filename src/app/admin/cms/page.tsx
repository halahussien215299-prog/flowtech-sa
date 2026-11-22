'use client';

import React, { useState, useEffect } from 'react';
import {
  FileBadge,
  UploadCloud,
  CheckCircle2,
  Layers,
  Sparkles,
  Building2,
  ShieldCheck,
  Zap,
  BarChart3,
  Calendar,
  Clock,
  Activity,
  Plus,
  Trash2,
} from 'lucide-react';
import { CMSContent, OperationalPhase } from '@/lib/types';

export default function AdminCmsEditorPage() {
  const [cms, setCms] = useState<CMSContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'howWeWork' | 'sectors'>('home');
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);

  useEffect(() => {
    fetch('/api/cms')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setCms(data.data);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!cms) return;
    setSaving(true);
    setSavedSuccess(false);

    try {
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cms),
      });
      const data = await res.json();
      if (data.success) {
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3500);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading || !cms) {
    return <div className="p-8 text-center text-xs text-slate-500">جارٍ تحميل محرر المحتوى الشامل...</div>;
  }

  const currentPhase = cms.howWeWork.phases[activePhaseIndex];

  return (
    <div className="space-y-6 sm:space-y-8 max-w-5xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs font-bold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded-full uppercase tracking-wider inline-block mb-1">
            محرر المحتوى الشامل (CMS)
          </span>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0D2137]">
            التحكم في نصوص ومحتويات صفحات الموقع
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            تعديل فوري للرسائل التسويقية، الأرقام والإحصائيات، الرؤية والرسالة، ومراحل العمل التشغيلية.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedSuccess && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 stroke-[2]" />
              تم الحفظ والنشر بنجاح!
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2.5 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2 disabled:opacity-50"
          >
            <UploadCloud className="w-4 h-4 stroke-[2]" />
            {saving ? 'جارٍ النشر...' : 'حفظ ونشر التعديلات'}
          </button>
        </div>
      </div>

      {/* Page Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        {[
          { key: 'home', label: 'الصفحة الرئيسية', icon: Sparkles },
          { key: 'about', label: 'صفحة من نحن', icon: Building2 },
          { key: 'howWeWork', label: 'صفحة كيف نعمل (المراحل)', icon: Layers },
          { key: 'sectors', label: 'صفحة القطاعات', icon: Activity },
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

      {/* Tab 1: Home Page CMS */}
      {activeTab === 'home' && cms.home && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xs">
          <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2 border-b border-slate-100 pb-3">
            <Sparkles className="w-4 h-4 text-[#0284C7]" />
            نصوص ومؤشرات الصفحة الرئيسية
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">شارة الهيدر الترحيبية (Badge)</label>
              <input
                type="text"
                value={cms.home.heroBadge || ''}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    home: { ...cms.home, heroBadge: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">العنوان الرئيسي (Hero Headline)</label>
              <input
                type="text"
                value={cms.home.heroTitle}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    home: { ...cms.home, heroTitle: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-[#0D2137] focus:border-[#0284C7] outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">الوصف الفرعي للهيدر (Subtitle)</label>
              <textarea
                rows={3}
                value={cms.home.heroSubtitle}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    home: { ...cms.home, heroSubtitle: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">نص زر الإجراء الرئيسي (CTA Button)</label>
              <input
                type="text"
                value={cms.home.heroCtaText || 'اطلب معاينة ميدانية مجانية'}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    home: { ...cms.home, heroCtaText: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">هاتف الطوارئ المعروض</label>
              <input
                type="text"
                value={cms.home.emergencyHotline || '056 851 4702'}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    home: { ...cms.home, emergencyHotline: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono dir-ltr focus:border-[#0284C7] outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">نص الضمان المعتمد</label>
              <input
                type="text"
                value={cms.home.guaranteeText || 'ضمان 14 يوماً معتمد على كافة الأعمال'}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    home: { ...cms.home, guaranteeText: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            {/* KPI Numbers Grid */}
            <div className="sm:col-span-2 border-t border-slate-100 pt-4">
              <span className="text-xs font-bold text-slate-700 block mb-3">
                الأرقام والإحصائيات التفاعلية (مع تأثير الحركة التلقائي Animated Counters):
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block mb-1">المنشآت النشطة</span>
                  <input
                    type="text"
                    value={cms.home.activeFacilities}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        home: { ...cms.home, activeFacilities: e.target.value },
                      })
                    }
                    className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono font-bold"
                  />
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block mb-1">الالتزام بـ SLA</span>
                  <input
                    type="text"
                    value={cms.home.uptimeSla}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        home: { ...cms.home, uptimeSla: e.target.value },
                      })
                    }
                    className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono font-bold"
                  />
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block mb-1">الكوادر المعتمدة</span>
                  <input
                    type="text"
                    value={cms.home.certifiedEngineers || '100%'}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        home: { ...cms.home, certifiedEngineers: e.target.value },
                      })
                    }
                    className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono font-bold"
                  />
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block mb-1">زمن الاستجابة</span>
                  <input
                    type="text"
                    value={cms.home.responseTime || '15 - 30 دقيقة'}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        home: { ...cms.home, responseTime: e.target.value },
                      })
                    }
                    className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-bold"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: About Page CMS */}
      {activeTab === 'about' && cms.about && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xs">
          <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="w-4 h-4 text-[#0284C7]" />
            محتوى ورؤية صفحة: من نحن
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">العنوان الرئيسي</label>
              <input
                type="text"
                value={cms.about.title}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    about: { ...cms.about, title: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-[#0D2137] focus:border-[#0284C7] outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">المقدمة والرسالة</label>
              <textarea
                rows={3}
                value={cms.about.subtitle}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    about: { ...cms.about, subtitle: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">الرؤية الاستراتيجية 2030</label>
              <textarea
                rows={3}
                value={cms.about.vision}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    about: { ...cms.about, vision: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">مهمتنا التشغيلية</label>
              <textarea
                rows={3}
                value={cms.about.mission}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    about: { ...cms.about, mission: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">المساحات المدارة</label>
              <input
                type="text"
                value={cms.about.managedSqmMeters || '1.2M+ م²'}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    about: { ...cms.about, managedSqmMeters: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">عدد المهندسين والفنيين</label>
              <input
                type="text"
                value={cms.about.engineersCount || '85+'}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    about: { ...cms.about, engineersCount: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono font-bold"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: How We Work CMS */}
      {activeTab === 'howWeWork' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-2xs">
            <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2 border-b border-slate-100 pb-3">
              <FileBadge className="w-4 h-4 text-[#0284C7]" />
              مقدمة صفحة كيف نعمل
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">العنوان الرئيسي</label>
                <input
                  type="text"
                  value={cms.howWeWork.heroTitle}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      howWeWork: { ...cms.howWeWork, heroTitle: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-[#0D2137]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">الوصف التوضيحي</label>
                <textarea
                  rows={2}
                  value={cms.howWeWork.heroSubtitle}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      howWeWork: { ...cms.howWeWork, heroSubtitle: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            </div>
          </div>

          {/* Phase Detail Editor */}
          {currentPhase && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex gap-1.5">
                  {cms.howWeWork.phases.map((p, idx) => (
                    <button
                      key={p.id}
                      onClick={() => setActivePhaseIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                        activePhaseIndex === idx
                          ? 'bg-[#0284C7] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      المرحلة {p.id}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-bold text-[#0284C7]">المرحلة #{currentPhase.id}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">عنوان المرحلة</label>
                  <input
                    type="text"
                    value={currentPhase.title}
                    onChange={(e) => {
                      const updatedPhases = [...cms.howWeWork.phases];
                      updatedPhases[activePhaseIndex] = { ...currentPhase, title: e.target.value };
                      setCms({ ...cms, howWeWork: { ...cms.howWeWork, phases: updatedPhases } });
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-[#0D2137]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الوصف الفرعي</label>
                  <input
                    type="text"
                    value={currentPhase.subtitle}
                    onChange={(e) => {
                      const updatedPhases = [...cms.howWeWork.phases];
                      updatedPhases[activePhaseIndex] = { ...currentPhase, subtitle: e.target.value };
                      setCms({ ...cms, howWeWork: { ...cms.howWeWork, phases: updatedPhases } });
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الالتزام الزمني (SLA Time)</label>
                  <input
                    type="text"
                    value={currentPhase.slaDays}
                    onChange={(e) => {
                      const updatedPhases = [...cms.howWeWork.phases];
                      updatedPhases[activePhaseIndex] = { ...currentPhase, slaDays: e.target.value };
                      setCms({ ...cms, howWeWork: { ...cms.howWeWork, phases: updatedPhases } });
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-[#0284C7]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">الشرح التفصيلي للمرحلة</label>
                  <textarea
                    rows={3}
                    value={currentPhase.description}
                    onChange={(e) => {
                      const updatedPhases = [...cms.howWeWork.phases];
                      updatedPhases[activePhaseIndex] = { ...currentPhase, description: e.target.value };
                      setCms({ ...cms, howWeWork: { ...cms.howWeWork, phases: updatedPhases } });
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Sectors CMS */}
      {activeTab === 'sectors' && cms.sectors && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xs">
          <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2 border-b border-slate-100 pb-3">
            <Activity className="w-4 h-4 text-[#0284C7]" />
            محتوى صفحة القطاعات المخدومة
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">العنوان الرئيسي للقطاعات</label>
              <input
                type="text"
                value={cms.sectors.heroTitle}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    sectors: { ...cms.sectors, heroTitle: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-[#0D2137]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">الوصف التوضيحي للقطاعات</label>
              <textarea
                rows={3}
                value={cms.sectors.heroSubtitle}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    sectors: { ...cms.sectors, heroSubtitle: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

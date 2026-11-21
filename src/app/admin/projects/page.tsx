'use client';

import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  X,
  Save,
  Eye,
  EyeOff,
  Building2,
  MapPin,
  Calendar,
  Layers,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  ListPlus,
  TrendingUp,
} from 'lucide-react';
import { ProjectItem, ProjectsSettings } from '@/lib/types';
import ImageUploader from '@/components/common/ImageUploader';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [settings, setSettings] = useState<ProjectsSettings>({
    enabled: true,
    sectionBadge: 'أعمالنا ومشاريعنا المعتمدة بالرياض',
    sectionTitle: 'سجل حافل بالانضباط التشغيلي في كبرى منشآت العاصمة',
    sectionSubtitle: 'نماذج واقعية من مشاريع إدارة المرافق والصيانة الوقائية التي ننفذها ونشرف عليها في الرياض.',
  });

  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [editingProject, setEditingProject] = useState<Partial<ProjectItem> | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // New scope item input state
  const [newScopeText, setNewScopeText] = useState('');

  const loadData = () => {
    setLoading(true);
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          if (Array.isArray(data.data)) setProjects(data.data);
          if (data.settings) setSettings(data.settings);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const handleToggleEnabled = async () => {
    const newEnabled = !settings.enabled;
    const updated = { ...settings, enabled: newEnabled };
    setSettings(updated);

    try {
      setSavingSettings(true);
      const res = await fetch('/api/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: updated }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(
          newEnabled
            ? 'تم تفعيل وإظهار قسم وصفحة أعمالنا بنجاح بالموقع'
            : 'تم إخفاء قسم وصفحة أعمالنا من الموقع بنجاح'
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingSettings(false);
    }
  };

  const handleSaveSettings = async () => {
    try {
      setSavingSettings(true);
      const res = await fetch('/api/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('تم حفظ إعدادات وعناوين قسم أعمالنا بنجاح');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingSettings(false);
    }
  };

  const handleOpenAddModal = () => {
    setEditingProject({
      title: '',
      slug: `project-${Date.now().toString().slice(-4)}`,
      client: '',
      facilityType: 'برج إداري / مجمع تجاري',
      location: 'الرياض - حي العليا',
      completionYear: '2025 - مستمر',
      area: '35,000 م²',
      imageUrl: '/images/hero-architectural.png',
      category: 'إدارة مرافق وأبراج',
      description: '',
      scopeOfWork: ['صيانة وقائية دورية للأنظمة', 'إشراف هندسي معتمد مع تقارير حية'],
      metrics: [
        { label: 'الالتزام بـ SLA', value: '99.8%' },
        { label: 'خفض تكاليف التشغيل', value: '18%' },
      ],
      featured: true,
      active: true,
    });
    setModalOpen(true);
  };

  const handleOpenEditModal = (prj: ProjectItem) => {
    setEditingProject({ ...prj });
    setModalOpen(true);
  };

  const handleSaveProject = async () => {
    if (!editingProject || !editingProject.title) {
      alert('الرجاء إدخال اسم المشروع');
      return;
    }

    try {
      const isEdit = !!editingProject.id;
      const res = await fetch('/api/projects', {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProject),
      });
      const data = await res.json();
      if (data.success) {
        showToast(isEdit ? 'تم تحديث بيانات المشروع بنجاح' : 'تمت إضافة المشروع الجديد بنجاح');
        setModalOpen(false);
        setEditingProject(null);
        loadData();
      } else {
        alert(data.error || 'حدث خطأ أثناء الحفظ');
      }
    } catch (err) {
      console.error(err);
      alert('فشل الاتصال بالخادم');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/projects?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast('تم حذف المشروع بنجاح');
        setDeleteConfirmId(null);
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addScopeItem = () => {
    if (!newScopeText.trim() || !editingProject) return;
    const currentScope = editingProject.scopeOfWork || [];
    setEditingProject({
      ...editingProject,
      scopeOfWork: [...currentScope, newScopeText.trim()],
    });
    setNewScopeText('');
  };

  const removeScopeItem = (idx: number) => {
    if (!editingProject) return;
    const currentScope = [...(editingProject.scopeOfWork || [])];
    currentScope.splice(idx, 1);
    setEditingProject({
      ...editingProject,
      scopeOfWork: currentScope,
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-6xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs font-bold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded-full uppercase tracking-wider inline-block mb-1">
            إدارة سابقة الأعمال والمشاريع
          </span>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0D2137]">
            معرض أعمالنا ومشاريعنا المعتمدة (الرياض)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            التحكم في ظهور أو إخفاء قسم وصفحة أعمالنا بنقرة واحدة، وإضافة وتعديل المشاريع مع رفع صورها من الجوال.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {feedbackMsg && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 stroke-[2]" />
              {feedbackMsg}
            </span>
          )}
          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2.5 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4 stroke-[2]" />
            إضافة مشروع جديد
          </button>
        </div>
      </div>

      {/* Master Toggle Control Card */}
      <div className="bg-gradient-to-r from-slate-900 to-[#0D2137] text-white rounded-2xl p-6 border border-slate-800 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${settings.enabled ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`}></span>
              <strong className="text-base font-bold text-white">
                حالة قسم وصفحة أعمالنا في الموقع العام:
              </strong>
            </div>
            <p className="text-xs text-slate-300">
              {settings.enabled
                ? 'القسم وصفحة /projects مفعلان وظاهران حالياً في القائمة العلوية والفوتر والصفحة الرئيسية.'
                : 'القسم مخفي تماماً حالياً من الموقع؛ البيانات محفوظة وجاهزة لتفعيلها فور رغبتك.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleEnabled}
            disabled={savingSettings}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-md ${
              settings.enabled
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
            }`}
          >
            {settings.enabled ? (
              <>
                <Eye className="w-4 h-4" />
                <span>القسم ظاهر (اضغط للإخفاء)</span>
              </>
            ) : (
              <>
                <EyeOff className="w-4 h-4" />
                <span>القسم مخفي (اضغط للتفعيل والإظهار)</span>
              </>
            )}
          </button>
        </div>

        {/* Section Intro Texts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">شارة القسم (Badge)</label>
            <input
              type="text"
              value={settings.sectionBadge}
              onChange={(e) => setSettings({ ...settings, sectionBadge: e.target.value })}
              className="w-full px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs text-white focus:border-[#0284C7] outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">العنوان الرئيسي للقسم</label>
            <input
              type="text"
              value={settings.sectionTitle}
              onChange={(e) => setSettings({ ...settings, sectionTitle: e.target.value })}
              className="w-full px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs text-white focus:border-[#0284C7] outline-none"
            />
          </div>

          <div className="sm:col-span-3 flex items-center justify-between gap-4 pt-2">
            <input
              type="text"
              value={settings.sectionSubtitle}
              onChange={(e) => setSettings({ ...settings, sectionSubtitle: e.target.value })}
              placeholder="الوصف التوضيحي للقسم..."
              className="flex-1 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs text-white focus:border-[#0284C7] outline-none"
            />
            <button
              onClick={handleSaveSettings}
              disabled={savingSettings}
              className="px-4 py-1.5 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-lg transition shrink-0"
            >
              حفظ نصوص القسم
            </button>
          </div>
        </div>
      </div>

      {/* Projects List Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#0D2137] flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#0284C7]" />
            قائمة المشاريع وقاعدة البيانات ({projects.length} مشاريع مسجلة)
          </h3>
          <span className="text-xs text-slate-500 font-mono">
            {projects.filter((p) => p.active).length} نشط • {projects.filter((p) => !p.active).length} مسودة
          </span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-xs text-slate-500">جارٍ تحميل المشاريع...</div>
        ) : projects.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
            <p className="text-xs text-slate-500 mb-3">لا توجد مشاريع مضافة حالياً.</p>
            <button
              onClick={handleOpenAddModal}
              className="px-4 py-2 bg-[#0284C7] text-white text-xs font-bold rounded-xl"
            >
              إضافة أول مشروع
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((prj) => (
              <div
                key={prj.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
              >
                {/* Project Image Banner */}
                <div className="h-48 w-full overflow-hidden relative bg-slate-100">
                  <img
                    src={prj.imageUrl || '/images/hero-architectural.png'}
                    alt={prj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/85 via-transparent to-black/20"></div>

                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold bg-[#0D2137]/90 text-white px-2.5 py-1 rounded-lg backdrop-blur-md">
                      {prj.category}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${
                        prj.active
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-400 text-white'
                      }`}
                    >
                      {prj.active ? 'منشور بالموقع' : 'مسودة'}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 left-3 text-white">
                    <span className="text-[10px] text-[#5bb8fe] font-mono block">
                      العميل: {prj.client}
                    </span>
                    <h4 className="text-base font-bold text-white drop-shadow-sm truncate">
                      {prj.title}
                    </h4>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1 font-semibold text-[#0D2137]">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      {prj.location}
                    </span>
                    <span>•</span>
                    <span className="font-mono">{prj.area}</span>
                    <span>•</span>
                    <span className="font-mono">{prj.completionYear}</span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {prj.description}
                  </p>

                  {/* Metrics preview */}
                  {prj.metrics && prj.metrics.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                      {prj.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="p-2 bg-slate-50 rounded-lg text-center">
                          <span className="text-xs font-mono font-bold text-[#0284C7] block">
                            {m.value}
                          </span>
                          <span className="text-[9px] text-slate-400 truncate block">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Actions Footer */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-[10px] font-mono text-slate-400">/{prj.slug}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEditModal(prj)}
                        className="px-3 py-1.5 text-xs text-[#0D2137] bg-slate-100 hover:bg-[#0284C7] hover:text-white rounded-lg transition font-semibold flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5 stroke-[2]" />
                        تعديل والصورة
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(prj.id)}
                        className="px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="حذف المشروع"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[2]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Project Modal with Mobile Image Uploader */}
      {modalOpen && editingProject && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0D2137] flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#0284C7]" />
                {editingProject.id ? 'تعديل بيانات وصورة المشروع' : 'إضافة مشروع جديد لمعرض الأعمال'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم المنشأة أو المشروع *</label>
                <input
                  type="text"
                  value={editingProject.title || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  placeholder="مثال: برج التميز الإداري - طريق الملك فهد"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-bold"
                />
              </div>

              {/* Direct Mobile & Desktop Project Image Uploader */}
              <div className="sm:col-span-2 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <span className="text-xs font-bold text-slate-700 block">
                  صورة المشروع المعماري (رفع مباشر من كاميرا أو معرض الجوال):
                </span>
                <ImageUploader
                  currentUrl={editingProject.imageUrl || ''}
                  onUploadComplete={(uploadedUrl) => {
                    setEditingProject({ ...editingProject, imageUrl: uploadedUrl });
                  }}
                  helperText="يمكنك التقاط صورة للمشروع بكاميرا هاتفك أو اختيار صورة من المعرض ليتم حفظها وعرضها."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم العميل أو الجهة المالكة</label>
                <input
                  type="text"
                  value={editingProject.client || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })}
                  placeholder="شركة أرباح العقارية"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الموقع داخل الرياض</label>
                <input
                  type="text"
                  value={editingProject.location || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                  placeholder="الرياض - حي العليا"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">تصنيف المنشأة</label>
                <input
                  type="text"
                  value={editingProject.category || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                  placeholder="أبراج إدارية / مستشفيات / مراكز لوجستية"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">المساحة الإجمالية</label>
                <input
                  type="text"
                  value={editingProject.area || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, area: e.target.value })}
                  placeholder="45,000 م²"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">فترة الإنجاز أو التعاقد</label>
                <input
                  type="text"
                  value={editingProject.completionYear || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, completionYear: e.target.value })}
                  placeholder="2025 - مستمر"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">حالة المشروع</label>
                <select
                  value={editingProject.active ? 'true' : 'false'}
                  onChange={(e) => setEditingProject({ ...editingProject, active: e.target.value === 'true' })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none bg-white font-semibold"
                >
                  <option value="true">نشط (يظهر في الموقع وصفحة أعمالنا)</option>
                  <option value="false">مسودة (محفوظ للإطلاق لاحقاً)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">الوصف الهندسي لنطاق العمل</label>
                <textarea
                  rows={3}
                  value={editingProject.description || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                  placeholder="شرح موجز عن طبيعة المنظومة التشغيلية والصيانة المنفذة..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
              </div>

              {/* Dynamic Scope of work list */}
              <div className="sm:col-span-2 border-t border-slate-100 pt-3 space-y-2">
                <label className="block text-xs font-bold text-slate-700">بنود الأعمال المنجزة (Scope of Work):</label>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newScopeText}
                    onChange={(e) => setNewScopeText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addScopeItem())}
                    placeholder="أدخل بنداً تم إنجازه ثم اضغط إضافة..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                  />
                  <button
                    type="button"
                    onClick={addScopeItem}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition flex items-center gap-1"
                  >
                    <ListPlus className="w-3.5 h-3.5" />
                    إضافة
                  </button>
                </div>

                <div className="space-y-1.5 max-h-36 overflow-y-auto pt-1">
                  {(editingProject.scopeOfWork || []).map((sc, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7]" />
                        <span>{sc}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeScopeItem(sIdx)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleSaveProject}
                className="px-5 py-2 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2"
              >
                <Save className="w-4 h-4 stroke-[2]" />
                حفظ المشروع
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6 stroke-[2]" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#0D2137]">تأكيد حذف المشروع</h4>
              <p className="text-xs text-slate-500 mt-1">
                هل أنت متأكد من رغبتك في حذف هذا المشروع نهائياً من معرض أعمال الموقع؟
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                تراجع
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition shadow-xs"
              >
                نعم، احذف المشروع
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

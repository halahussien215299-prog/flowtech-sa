'use client';

import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Building2,
  Boxes,
  Layers,
  Zap,
  ShieldCheck,
  Activity,
  Cpu,
  Sparkles,
  Droplets,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  X,
  Save,
  ListPlus,
  Image as ImageIcon,
} from 'lucide-react';
import { ServiceItem } from '@/lib/types';
import ImageUploader from '@/components/common/ImageUploader';

const ICON_MAP: Record<string, React.ElementType> = {
  Wrench,
  Building2,
  Boxes,
  Layers,
  Zap,
  ShieldCheck,
  Activity,
  Cpu,
  Sparkles,
  Droplets,
};

export default function AdminServicesManagerPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [newFeatureText, setNewFeatureText] = useState('');

  const loadServices = () => {
    setLoading(true);
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setServices(data.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadServices();
  }, []);

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const handleOpenAddModal = () => {
    setEditingService({
      title: '',
      slug: `service-${Date.now().toString().slice(-4)}`,
      badge: 'خدمة جديدة',
      icon: 'Wrench',
      category: 'صيانة وقائية',
      imageUrl: '/images/engineers-team.png',
      shortDesc: '',
      fullDesc: '',
      features: ['فحص هندسي دوري وشامل للأصول', 'تقارير فنية موثقة رقمياً'],
      order: services.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEditModal = (service: ServiceItem) => {
    setEditingService({ ...service });
    setModalOpen(true);
  };

  const handleSaveModal = async () => {
    if (!editingService || !editingService.title) {
      alert('الرجاء إدخال عنوان الخدمة');
      return;
    }

    try {
      const isEdit = !!editingService.id;
      const res = await fetch('/api/services', {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingService),
      });
      const data = await res.json();
      if (data.success) {
        showToast(isEdit ? 'تم تحديث بيانات الخدمة وصورتها بنجاح' : 'تمت إضافة الخدمة الجديدة بنجاح');
        setModalOpen(false);
        setEditingService(null);
        loadServices();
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
      const res = await fetch(`/api/services?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast('تم حذف الخدمة بنجاح');
        setDeleteConfirmId(null);
        loadServices();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addFeatureToEditing = () => {
    if (!newFeatureText.trim() || !editingService) return;
    const currentFeatures = editingService.features || [];
    setEditingService({
      ...editingService,
      features: [...currentFeatures, newFeatureText.trim()],
    });
    setNewFeatureText('');
  };

  const removeFeatureFromEditing = (idx: number) => {
    if (!editingService) return;
    const currentFeatures = [...(editingService.features || [])];
    currentFeatures.splice(idx, 1);
    setEditingService({
      ...editingService,
      features: currentFeatures,
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-5xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs font-bold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded-full uppercase tracking-wider inline-block mb-1">
            إدارة الخدمات الهندسية
          </span>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0D2137]">
            خدمات فلو تيك التشغيلية (إضافة، تعديل، صور، وحذف)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            التحكم في كافة الخدمات المعروضة وربط صورة هندسية مخصصة لكل خدمة من الجوال أو الكمبيوتر.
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
            إضافة خدمة جديدة
          </button>
        </div>
      </div>

      {/* Services List Grid */}
      {loading ? (
        <div className="p-8 text-center text-xs text-slate-500">جارٍ تحميل قائمة الخدمات...</div>
      ) : services.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500 mb-3">لا توجد خدمات مسجلة حالياً.</p>
          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2 bg-[#0284C7] text-white text-xs font-bold rounded-xl"
          >
            إضافة أول خدمة
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((srv, idx) => {
            const IconComponent = ICON_MAP[srv.icon] || Wrench;
            return (
              <div
                key={srv.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md transition-all duration-200 group"
              >
                {/* Service Image Banner */}
                <div className="h-44 w-full overflow-hidden relative bg-slate-100">
                  <img
                    src={srv.imageUrl || '/images/engineers-team.png'}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/85 via-transparent to-black/20"></div>

                  {/* Badges on Image */}
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold bg-[#0D2137]/90 text-white px-2.5 py-1 rounded-lg backdrop-blur-md">
                      #{idx + 1} {srv.category}
                    </span>
                    <span className="text-[10px] font-bold bg-[#0284C7] text-white px-2.5 py-1 rounded-lg shadow-xs">
                      {srv.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 left-3 flex items-center gap-2.5 text-white">
                    <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                      <IconComponent className="w-5 h-5 stroke-[2]" />
                    </div>
                    <h3 className="text-base font-bold text-white drop-shadow-sm truncate">
                      {srv.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {srv.shortDesc || srv.fullDesc}
                  </p>

                  {/* Features preview */}
                  {srv.features && srv.features.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 block">المميزات والتفاصيل:</span>
                      {srv.features.slice(0, 2).map((feat, fIdx) => (
                        <div key={fIdx} className="text-[11px] text-slate-600 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                      {srv.features.length > 2 && (
                        <span className="text-[10px] text-slate-400 block pr-4">
                          +{srv.features.length - 2} بنود أخرى
                        </span>
                      )}
                    </div>
                  )}

                  {/* Actions Footer */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-[10px] font-mono text-slate-400">/{srv.slug}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEditModal(srv)}
                        className="px-3 py-1.5 text-xs text-[#0D2137] bg-slate-100 hover:bg-[#0284C7] hover:text-white rounded-lg transition font-semibold flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5 stroke-[2]" />
                        تعديل والصورة
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(srv.id)}
                        className="px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="حذف الخدمة"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[2]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal with Image Uploader */}
      {modalOpen && editingService && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0D2137] flex items-center gap-2">
                <Wrench className="w-5 h-5 text-[#0284C7]" />
                {editingService.id ? 'تعديل بيانات وصورة الخدمة' : 'إضافة خدمة هندسية جديدة'}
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
                <label className="block text-xs font-bold text-slate-700 mb-1">عنوان الخدمة *</label>
                <input
                  type="text"
                  value={editingService.title || ''}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  placeholder="مثال: الصيانة الدورية لأنظمة التكييف المركزي"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-bold"
                />
              </div>

              {/* Service Image Uploader */}
              <div className="sm:col-span-2 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <span className="text-xs font-bold text-slate-700 block">
                  صورة الخدمة المخصصة (رفع من الجوال أو الكمبيوتر):
                </span>
                <ImageUploader
                  currentUrl={editingService.imageUrl || ''}
                  onUploadComplete={(uploadedUrl) => {
                    setEditingService({ ...editingService, imageUrl: uploadedUrl });
                  }}
                  helperText="يمكنك التقاط صورة للمعدة أو المنشأة من كاميرا الجوال، أو اختيار صورة من المعرض."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الرابط الفرعي (Slug)</label>
                <input
                  type="text"
                  value={editingService.slug || ''}
                  onChange={(e) => setEditingService({ ...editingService, slug: e.target.value })}
                  placeholder="hvac-maintenance"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none font-mono dir-ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الشارة الترويجية (Badge)</label>
                <input
                  type="text"
                  value={editingService.badge || ''}
                  onChange={(e) => setEditingService({ ...editingService, badge: e.target.value })}
                  placeholder="PPM معتمد / 24/7"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">التصنيف</label>
                <input
                  type="text"
                  value={editingService.category || ''}
                  onChange={(e) => setEditingService({ ...editingService, category: e.target.value })}
                  placeholder="صيانة وقائية / تشغيل مرافق"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">رمز الأيقونة (Lucide Icon)</label>
                <select
                  value={editingService.icon || 'Wrench'}
                  onChange={(e) => setEditingService({ ...editingService, icon: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none bg-white font-mono"
                >
                  <option value="Wrench">Wrench (مفتاح صيانة)</option>
                  <option value="Building2">Building2 (برج ومبنى)</option>
                  <option value="Boxes">Boxes (صناديق وتوريد)</option>
                  <option value="Layers">Layers (طبقات ومشاريع)</option>
                  <option value="Zap">Zap (طاقة وكهرباء)</option>
                  <option value="ShieldCheck">ShieldCheck (أمان وسلامة)</option>
                  <option value="Activity">Activity (مراقبة ونشاط طبي)</option>
                  <option value="Cpu">Cpu (تحكم رقمي وأنظمة ذكية)</option>
                  <option value="Droplets">Droplets (فلو تيك / مياه وتكييف)</option>
                  <option value="Sparkles">Sparkles (جودة وتميز)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">الوصف المختصر (للبطاقات الرئيسية)</label>
                <textarea
                  rows={2}
                  value={editingService.shortDesc || ''}
                  onChange={(e) => setEditingService({ ...editingService, shortDesc: e.target.value })}
                  placeholder="وصف ملخص يظهر في بطاقات الصفحة الرئيسية..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">الوصف الهندسي الكامل</label>
                <textarea
                  rows={3}
                  value={editingService.fullDesc || ''}
                  onChange={(e) => setEditingService({ ...editingService, fullDesc: e.target.value })}
                  placeholder="شرح هندسي تفصيلي يظهر في صفحة الخدمات..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                />
              </div>

              {/* Dynamic Features List */}
              <div className="sm:col-span-2 border-t border-slate-100 pt-3 space-y-2">
                <label className="block text-xs font-bold text-slate-700">بنود ومميزات الخدمة:</label>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newFeatureText}
                    onChange={(e) => setNewFeatureText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addFeatureToEditing())}
                    placeholder="أدخل ميزة جديدة ثم اضغط إضافة..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                  />
                  <button
                    type="button"
                    onClick={addFeatureToEditing}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition flex items-center gap-1"
                  >
                    <ListPlus className="w-3.5 h-3.5" />
                    إضافة
                  </button>
                </div>

                <div className="space-y-1.5 max-h-36 overflow-y-auto pt-1">
                  {(editingService.features || []).map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7]" />
                        <span>{feat}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFeatureFromEditing(fIdx)}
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
                onClick={handleSaveModal}
                className="px-5 py-2 bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2"
              >
                <Save className="w-4 h-4 stroke-[2]" />
                حفظ الخدمة والصورة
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
              <h4 className="text-base font-bold text-[#0D2137]">تأكيد حذف الخدمة</h4>
              <p className="text-xs text-slate-500 mt-1">
                هل أنت متأكد من رغبتك في حذف هذه الخدمة نهائياً من الموقع العام؟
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
                نعم، احذف الخدمة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

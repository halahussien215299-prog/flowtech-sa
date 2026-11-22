'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Building2,
  Clock,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Eye,
  PlusCircle,
  FileEdit,
  X,
  Calendar,
  Phone,
  MapPin,
  AlertCircle,
  Check,
  Wrench,
  Globe,
  Image as ImageIcon,
  ArrowLeft,
  Activity,
  Code2,
} from 'lucide-react';
import { InspectionRequest, ServiceItem, SiteSettings, TrackingSettings } from '@/lib/types';
import AnimatedCounter from '@/components/common/AnimatedCounter';

export default function AdminDashboardPage() {
  const [requests, setRequests] = useState<InspectionRequest[]>([]);
  const [servicesCount, setServicesCount] = useState<number>(4);
  const [trackingSet, setTrackingSet] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const [selectedReq, setSelectedReq] = useState<InspectionRequest | null>(null);

  useEffect(() => {
    Promise.all([
      fetch('/api/requests').then((r) => r.json()),
      fetch('/api/services').then((r) => r.json()),
      fetch('/api/tracking').then((r) => r.json()),
    ])
      .then(([reqRes, srvRes, trkRes]) => {
        if (reqRes.success) setRequests(reqRes.data);
        if (srvRes.success && Array.isArray(srvRes.data)) setServicesCount(srvRes.data.length);
        if (trkRes.success && trkRes.data) {
          const t: TrackingSettings = trkRes.data;
          setTrackingSet(!!(t.gtmId || t.ga4Id || t.metaPixelId || t.tiktokPixelId));
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id: string, newStatus: InspectionRequest['status']) => {
    try {
      const res = await fetch('/api/requests', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setRequests((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
        );
        if (selectedReq && selectedReq.id === id) {
          setSelectedReq({ ...selectedReq, status: newStatus });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status: InspectionRequest['status']) => {
    switch (status) {
      case 'new':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            طلب جديد
          </span>
        );
      case 'contacted':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            تم التواصل
          </span>
        );
      case 'inspected':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
            تمت المعاينة
          </span>
        );
      case 'proposal_sent':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200">
            تم إرسال العرض
          </span>
        );
      case 'contracted':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            عقد معتمد
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
            {status}
          </span>
        );
    }
  };

  const newRequestsCount = requests.filter((r) => r.status === 'new').length;
  const activeContractsCount = requests.filter((r) => r.status === 'contracted').length;

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl">
      {/* Top Welcome Banner */}
      <div className="bg-[#0D2137] bg-gradient-to-r from-[#0D2137] via-[#0A1E34] to-[#0A192F] text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-xl border border-white/10">
        <div className="absolute inset-0 pattern-blueprint-dark opacity-35 pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 bg-[#0284C7]/20 border border-[#0284C7]/40 px-3 py-1 rounded-full text-[11px] font-semibold text-[#5bb8fe]">
            <span className="w-2 h-2 rounded-full bg-[#0284C7] animate-pulse"></span>
            غرفة العمليات المركزية بالرياض • متصل 100%
          </div>
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white drop-shadow-sm">
            مرحباً بك في لوحة الإدارة والتحكم الشاملة
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            تحكم كامل في كافة صفحات الموقع، الخدمات التشغيلية، الشعار والصور، وأكواد البكسل ومحركات البحث.
          </p>
        </div>

        {/* Quick Action Pills */}
        <div className="relative z-10 pt-5 flex flex-wrap gap-2.5">
          <Link
            href="/admin/services"
            className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold border border-white/20 transition flex items-center gap-1.5 shadow-sm"
          >
            <Wrench className="w-3.5 h-3.5 text-[#38BDF8]" />
            إدارة الخدمات ({servicesCount})
          </Link>
          <Link
            href="/admin/site-settings"
            className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold border border-white/20 transition flex items-center gap-1.5 shadow-sm"
          >
            <ImageIcon className="w-3.5 h-3.5 text-amber-300" />
            الشعار والصور وبيانات التواصل
          </Link>
          <Link
            href="/admin/seo"
            className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold border border-white/20 transition flex items-center gap-1.5 shadow-sm"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-300" />
            الـ SEO وأكواد البكسل
          </Link>
          <Link
            href="/admin/cms"
            className="px-3.5 py-2 bg-[#0284C7] hover:bg-[#0EA5E9] text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-md border border-[#0284C7]/50"
          >
            <FileEdit className="w-3.5 h-3.5" />
            محرر المحتوى (CMS)
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* KPI 1 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-3 card-hover-fx">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">طلبات المعاينة الجديدة</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4 stroke-[2]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-[#0D2137]">
              <AnimatedCounter value={newRequestsCount} />
            </span>
            <span className="text-[11px] font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
              تحتاج للمتابعة
            </span>
          </div>
          <p className="text-[11px] text-slate-400">إجمالي الطلبات الواردة: {requests.length}</p>
        </div>

        {/* KPI 2 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-3 card-hover-fx">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">الخدمات التشغيلية النشطة</span>
            <div className="w-9 h-9 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center">
              <Wrench className="w-4 h-4 stroke-[2]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-[#0D2137]">
              <AnimatedCounter value={servicesCount} />
            </span>
            <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              معروضة بالموقع
            </span>
          </div>
          <p className="text-[11px] text-slate-400">يمكنك إضافة خدمات وتعديلها فورياً</p>
        </div>

        {/* KPI 3 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-3 card-hover-fx">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">العقود المعتمدة بالرياض</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 stroke-[2]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-[#0D2137]">
              <AnimatedCounter value={activeContractsCount} />
            </span>
            <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              اتفاقيات SLA سارية
            </span>
          </div>
          <p className="text-[11px] text-slate-400">نسبة التزام SLA تفوق 99.4%</p>
        </div>

        {/* KPI 4 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-3 card-hover-fx">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">حالة الـ SEO والبكسل</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Code2 className="w-4 h-4 stroke-[2]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl sm:text-2xl font-extrabold text-[#0D2137]">
              {trackingSet ? 'مفعل وجاهز' : 'جاهز للربط'}
            </span>
            <span className="text-[11px] font-semibold text-purple-600 bg-purple-50 px-2 py-0.5 rounded">
              6 صفحات
            </span>
          </div>
          <p className="text-[11px] text-slate-400">يدعم GTM و GA4 و Meta Pixel</p>
        </div>
      </div>

      {/* Main Table: Recent Requests */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-[#0D2137] flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#0284C7]" />
              أحدث طلبات المعاينة الميدانية بالرياض
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              متابعة المهندسين والتحكم في حالة كل منشأة خطوة بخطوة.
            </p>
          </div>
          <Link
            href="/admin/requests"
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-[#0D2137] rounded-xl text-xs font-bold transition flex items-center gap-1.5 self-start"
          >
            <span>عرض كل الطلبات ({requests.length})</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">رقم الطلب</th>
                <th className="py-3 px-4">المنشأة</th>
                <th className="py-3 px-4">المسؤول</th>
                <th className="py-3 px-4">الموقع بالرياض</th>
                <th className="py-3 px-4">تاريخ المعاينة</th>
                <th className="py-3 px-4">الحالة</th>
                <th className="py-3 px-4 text-center">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.slice(0, 5).map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#0284C7]">{req.id}</td>
                  <td className="py-3 px-4 font-bold text-[#0D2137]">{req.facilityName}</td>
                  <td className="py-3 px-4 text-slate-700">{req.clientName}</td>
                  <td className="py-3 px-4 text-slate-600">{req.city}</td>
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-500">
                    {req.preferredDate || new Date(req.createdAt).toLocaleDateString('ar-SA')}
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(req.status)}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => setSelectedReq(req)}
                      className="px-2.5 py-1 text-[11px] font-bold text-[#0284C7] bg-[#0284C7]/10 hover:bg-[#0284C7] hover:text-white rounded-lg transition"
                    >
                      متابعة
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details & Status Modal */}
      {selectedReq && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl animate-scaleUp max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono text-[#0284C7] font-bold block">{selectedReq.id}</span>
                <h3 className="text-base font-bold text-[#0D2137]">{selectedReq.facilityName}</h3>
              </div>
              <button
                onClick={() => setSelectedReq(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-400 block text-[10px]">المسؤول / المهندس:</span>
                  <span className="font-bold text-[#0D2137]">{selectedReq.clientName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">اسم الشركة:</span>
                  <span className="font-bold text-[#0D2137]">{selectedReq.company}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">رقم الجوال:</span>
                  <a href={`tel:${selectedReq.phone}`} className="font-mono font-bold text-[#0284C7] dir-ltr inline-block">
                    {selectedReq.phone}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">البريد:</span>
                  <span className="font-mono text-slate-700">{selectedReq.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">الموقع:</span>
                  <span className="font-semibold text-slate-700">{selectedReq.city}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">المساحة التقديرية:</span>
                  <span className="font-semibold text-slate-700">{selectedReq.area}</span>
                </div>
              </div>

              {selectedReq.notes && (
                <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100">
                  <span className="text-[10px] font-bold text-[#0284C7] block mb-1">ملاحظات وطلب العميل:</span>
                  <p className="text-slate-700 leading-relaxed">{selectedReq.notes}</p>
                </div>
              )}

              {/* Status Update Buttons */}
              <div className="pt-2 border-t border-slate-100">
                <label className="block text-xs font-bold text-slate-700 mb-2">تحديث حالة المعاينة:</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: 'new', label: 'طلب جديد' },
                    { key: 'contacted', label: 'تم التواصل' },
                    { key: 'inspected', label: 'تمت المعاينة' },
                    { key: 'proposal_sent', label: 'عرض سعر' },
                    { key: 'contracted', label: 'عقد معتمد' },
                    { key: 'cancelled', label: 'إلغاء' },
                  ].map((s) => (
                    <button
                      key={s.key}
                      onClick={() => handleStatusChange(selectedReq.id, s.key as any)}
                      className={`py-2 px-2.5 rounded-xl font-bold text-[11px] transition ${
                        selectedReq.status === s.key
                          ? 'bg-[#0284C7] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

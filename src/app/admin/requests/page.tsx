'use client';

import React, { useState, useEffect } from 'react';
import {
  FileText,
  Search,
  CheckCircle2,
  Eye,
  X,
  Filter,
  Calendar,
  Building2,
  MapPin,
  Clock,
  Phone,
  Mail,
  ShieldCheck,
  RefreshCw,
  UserCheck,
} from 'lucide-react';
import { InspectionRequest } from '@/lib/types';

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState<InspectionRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedReq, setSelectedReq] = useState<InspectionRequest | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const fetchRequests = () => {
    setLoading(true);
    fetch('/api/requests')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setRequests(data.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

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
        if (selectedReq?.id === id) {
          setSelectedReq({ ...selectedReq, status: newStatus });
        }
        showToast('تم تحديث حالة الطلب بنجاح');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredRequests = requests.filter((r) => {
    const matchesStatus = filterStatus === 'all' || r.status === filterStatus;
    const matchesSearch =
      searchTerm === '' ||
      r.facilityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: InspectionRequest['status']) => {
    switch (status) {
      case 'new':
        return <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full text-[10px] font-bold">طلب جديد</span>;
      case 'contacted':
        return <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full text-[10px] font-bold">تم التواصل</span>;
      case 'inspected':
        return <span className="bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 rounded-full text-[10px] font-bold">تمت المعاينة</span>;
      case 'proposal_sent':
        return <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-full text-[10px] font-bold">عرض سعر مرسل</span>;
      case 'contracted':
        return <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-bold">عقد معتمد</span>;
      case 'cancelled':
        return <span className="bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded-full text-[10px] font-bold">ملغي</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs font-bold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded-full uppercase tracking-wider inline-block mb-1">
            غرفة العمليات المركزية (الرياض)
          </span>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0D2137]">
            إدارة طلبات المعاينة الميدانية وعقود التشغيل
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            سجل حي لكافة طلبات المعاينة الهندسية الواردة من منشآت وأبراج ومستشفيات مدينة الرياض.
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
            onClick={fetchRequests}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            تحديث القائمة
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
        {/* Status Pills */}
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { key: 'all', label: `الجميع (${requests.length})` },
            { key: 'new', label: 'طلبات جديدة' },
            { key: 'contacted', label: 'تم التواصل' },
            { key: 'inspected', label: 'تمت المعاينة' },
            { key: 'proposal_sent', label: 'عروض مرسلة' },
            { key: 'contracted', label: 'عقود معتمدة' },
          ].map((st) => (
            <button
              key={st.key}
              onClick={() => setFilterStatus(st.key)}
              className={`px-3 py-1.5 rounded-lg font-medium transition ${
                filterStatus === st.key
                  ? 'bg-[#0D2137] text-white shadow-2xs font-bold'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
          <input
            type="text"
            placeholder="بحث بالاسم أو المنشأة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-9 pl-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0284C7] outline-none"
          />
        </div>
      </div>

      {/* Table of Requests */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-[#0D2137] text-white uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">رقم المعاينة</th>
                <th className="py-3 px-4">اسم المنشأة / البرج</th>
                <th className="py-3 px-4">المسؤول / الشركة</th>
                <th className="py-3 px-4">نوع المنشأة</th>
                <th className="py-3 px-4">الموقع بالرياض</th>
                <th className="py-3 px-4">تاريخ الطلب</th>
                <th className="py-3 px-4">الحالة</th>
                <th className="py-3 px-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRequests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#0284C7]">{req.id}</td>
                  <td className="py-3 px-4 font-bold text-[#0D2137]">{req.facilityName}</td>
                  <td className="py-3 px-4">
                    <span className="block font-semibold text-slate-800">{req.clientName}</span>
                    <span className="block text-[10px] text-slate-400">{req.company}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{req.facilityType}</td>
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
                      تفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Request Details Modal */}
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
                  <span className="text-slate-400 block text-[10px]">البريد المهني:</span>
                  <a href={`mailto:${selectedReq.email}`} className="font-mono text-slate-700">
                    {selectedReq.email}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">نوع المنشأة والمساحة:</span>
                  <span className="font-semibold text-slate-700">{selectedReq.facilityType} ({selectedReq.area})</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">الموقع:</span>
                  <span className="font-semibold text-slate-700">{selectedReq.city}</span>
                </div>
              </div>

              {selectedReq.notes && (
                <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100">
                  <span className="text-[10px] font-bold text-[#0284C7] block mb-1">ملاحظات وطلب العميل:</span>
                  <p className="text-slate-700 leading-relaxed">{selectedReq.notes}</p>
                </div>
              )}

              {/* Status Update Controller */}
              <div className="pt-2 border-t border-slate-100">
                <label className="block text-xs font-bold text-slate-700 mb-2">تحديث حالة الطلب:</label>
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

'use client';

import React, { useState, useEffect } from 'react';
import {
  Headphones,
  Phone,
  Mail,
  MessageCircle,
  Building2,
  MapPin,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Send,
  ChevronDown,
  ChevronUp,
  Clock,
  ShieldCheck,
  Share2,
} from 'lucide-react';
import { SiteSettings } from '@/lib/types';
import FlipCalendarIcon from '@/components/common/FlipCalendarIcon';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    clientName: '',
    company: '',
    phone: '',
    email: '',
    facilityType: 'مجمع مكتبي / برج إداري',
    city: 'الرياض (المقر الرئيسي)',
    area: '',
    preferredDate: '',
    notes: '',
  });

  const [settings, setSettings] = useState<SiteSettings>({
    brandName: 'فلو تيك | Flow Tech',
    brandTagline: 'الحلول التشغيلية وإدارة المرافق المعتمدة',
    logoUrl: '',
    phone: '011 800 2400',
    hotline: '920000000',
    whatsapp: '+966118002400',
    email: 'info@flowtech.sa',
    address: 'طريق الملك فهد، حي العليا، برج الأعمال المركزي',
    city: 'الرياض',
    branchName: 'المقر الرئيسي (الرياض)',
    commercialReg: '1010892400',
    workingHours: 'غرفة العمليات المركزية 24/7 على مدار الساعة',
    socialLinks: {
      twitter: '',
      linkedin: '',
      instagram: '',
      whatsapp: '',
      youtube: '',
      facebook: '',
      tiktok: '',
      snapchat: '',
    },
    images: {
      heroBackground: '/images/hero-architectural.png',
      heroSlides: ['/images/hero-architectural.png'],
      engineersPhoto: '/images/engineers-team.png',
      boardroomPhoto: '/images/executive-boardroom.png',
      facilitiesPhoto: '/images/saudi-facilities.png',
      logoImage: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) setSettings(data.data);
      })
      .catch(() => {});
  }, []);

  const faqs = [
    {
      q: 'هل الزيارة الميدانية الأولى والمعاينة مجانية بالكامل؟',
      a: 'نعم، يقدم مهندسو فلو تيك زيارة المعاينة والتدقيق الفني الأولي مجاناً لكافة المنشآت والمجمعات المؤهلة في مدينة الرياض، ويتم تسليمكم تقريراً فنياً بحالة الأصول وتوصيات الصيانة.'
    },
    {
      q: 'أين يقع مقر الشركة وما هي مناطق التغطية؟',
      a: 'يقع مقر شركة فلو تيك الرئيسي في العاصمة الرياض (طريق الملك فهد، حي العليا)، ونقدم خدماتنا التشغيلية المتكاملة لمنشآت ومجمعات الرياض والمشاريع الحيوية بالمملكة.'
    },
    {
      q: 'ما هو متوسط زمن الاستجابة للبلاغات الطارئة في اتفاقية الـ SLA؟',
      a: 'تلتزم فلو تيك بزمن استجابة ميداني يتراوح بين 15 إلى 30 دقيقة للأعطال الحرجة التي تؤثر على استمرارية العمل في الرياض (مثل انقطاع التكييف المركزي، مضخات الحريق، أو اللوحات الكهربائية الرئيسية).'
    },
    {
      q: 'هل توفرون قطع الغيار الأصلية المعتمدة مع الضمان؟',
      a: 'بالتأكيد، نمتلك سلاسل توريد مباشرة مع كبرى الشركات المصنعة لمعدات الـ HVAC ومضخات المياه ولوحات التحكم، وتخضع كافة القطع لضمان فني معتمد بحد أدنى 12 شهراً إلى جانب ضمان فلو تيك التشغيلي الذهبي (14 يوماً).'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          facilityName: formData.company || `${formData.facilityType} - الرياض`,
          clientName: formData.clientName,
          company: formData.company,
          phone: formData.phone,
          email: formData.email,
          facilityType: formData.facilityType,
          city: 'الرياض',
          area: formData.area ? `${formData.area} م²` : 'غير محدد',
          preferredDate: formData.preferredDate || new Date().toISOString().split('T')[0],
          notes: formData.notes
        })
      });

      const data = await res.json();
      if (data.success && data.data?.id) {
        setSubmittedId(data.data.id);
      } else {
        setErrorMsg(data.error || 'حدث خطأ أثناء إرسال الطلب، يرجى المحاولة ثانية');
      }
    } catch (err) {
      setErrorMsg('تعذر الاتصال بالخادم، يرجى التحقق من اتصالك');
    } finally {
      setLoading(false);
    }
  };

  const cleanPhone = settings.phone.replace(/\s+/g, '');
  const cleanWa = settings.whatsapp.replace(/[^0-9]/g, '');

  return (
    <div className="w-full">
      {/* Top Hero Section */}
      <section className="bg-[#0D2137] text-white py-14 sm:py-20 lg:py-24 relative overflow-hidden pattern-blueprint-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl text-right">
            <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1 rounded-full text-xs font-semibold text-[#5bb8fe] mb-4 border border-white/15">
              <Headphones className="w-4 h-4 text-[#0EA5E9] stroke-[2]" />
              <span>غرفة العمليات المركزية ومكتب الدعم الهندسي</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-normal sm:leading-relaxed">
              مهندسونا جاهزون لخدمتك.. تواصل مع فريق فلو تيك
            </h1>
            <p className="text-slate-300 text-xs sm:text-base leading-relaxed">
              سواء كنت تبحث عن استشارة هندسية استباقية، أو ترغب في جدولة معاينة ميدانية فنية لمنشأتك بالرياض، فريقنا مستعد لخدمتك على مدار الساعة.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form & Contact Section */}
      <section id="book" className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Booking Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-8 border border-slate-200 shadow-lg">
            <div className="mb-6 border-b border-slate-100 pb-4">
              <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider block mb-1">
                طلب زيارة هندسية وتقييم للموقع
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0D2137]">
                احجز فحصاً ميدانياً مجانياً بالرياض
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                قم بتعبئة بيانات منشأتك وسيتولى مستشارونا الفنيون دراسة الاحتياج والتنسيق المباشر.
              </p>
            </div>

            {submittedId ? (
              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7 stroke-[2]" />
                </div>
                <h3 className="text-lg font-bold text-emerald-900">تم تسجيل طلب المعاينة بنجاح!</h3>
                <p className="text-xs text-emerald-700 max-w-md mx-auto">
                  تم قيد طلبكم برقم المتابعة: <strong className="font-mono text-sm underline">{submittedId}</strong>. سيتواصل معكم مهندس العمليات الميدانية بالرياض خلال ساعات العمل القادمة لتأكيد موعد الزيارة.
                </p>
                <div className="pt-3">
                  <button
                    onClick={() => {
                      setSubmittedId(null);
                      setFormData({
                        clientName: '',
                        company: '',
                        phone: '',
                        email: '',
                        facilityType: 'مجمع مكتبي / برج إداري',
                        city: 'الرياض (المقر الرئيسي)',
                        area: '',
                        preferredDate: '',
                        notes: '',
                      });
                    }}
                    className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl transition"
                  >
                    تقديم طلب معاينة آخر
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      اسم المسؤول / المهندس <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.clientName}
                      onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                      placeholder="م. سعد القحطاني"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      اسم المنشأة أو الشركة <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="برج التميز / شركة الأفق"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      رقم الجوال <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0500000000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none transition font-mono dir-ltr text-right"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      البريد الإلكتروني المهني
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="contact@company.sa"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">نوع المنشأة</label>
                    <select
                      value={formData.facilityType}
                      onChange={(e) => setFormData({ ...formData, facilityType: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none bg-white"
                    >
                      <option value="مجمع مكتبي / برج إداري">مجمع مكتبي / برج إداري</option>
                      <option value="مركز طبي / مستشفى">مركز طبي / مستشفى</option>
                      <option value="مستودع لوجستي / مصنع">مستودع لوجستي / مصنع</option>
                      <option value="مركز تجاري / مول">مركز تجاري / مول</option>
                      <option value="صرح تعليمي / جامعة">صرح تعليمي / جامعة</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">المدينة والفرع</label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none bg-white"
                    >
                      <option value="الرياض (المقر الرئيسي)">الرياض (المقر الرئيسي)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">المساحة (م²)</label>
                    <input
                      type="text"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      placeholder="مثال: 25,000"
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <FlipCalendarIcon className="w-4 h-4 text-[#0284C7]" />
                    <span>تاريخ المعاينة المفضل بالرياض</span>
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    تفاصيل ونطاق العمل المطلوب
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="اذكر أبرز الأنظمة التي تحتاج فحصاً (تكييف مركزي، مضخات، لوحات كهرباء، شبكات حريق)..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 bg-gradient-to-r from-[#0284C7] to-[#0369a1] hover:from-[#0EA5E9] hover:to-[#0284C7] text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs sm:text-sm disabled:opacity-50"
                >
                  {loading ? (
                    <span>جارٍ قيد الطلب...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 stroke-[2]" />
                      <span>إرسال طلب المعاينة الهندسية</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact Direct Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Direct Channels */}
            <div className="bg-[#0D2137] text-white rounded-2xl p-6 sm:p-7 space-y-5 shadow-lg">
              <h4 className="text-sm font-bold text-white border-b border-white/10 pb-3 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0EA5E9] stroke-[2]" />
                قنوات الاتصال المباشر بالرياض 24/7
              </h4>

              <div className="space-y-3">
                <a
                  href={`tel:${cleanPhone}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0284C7] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition">
                    <Phone className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-300 block">هاتف العمليات الموحد ({settings.city})</span>
                    <strong className="text-sm font-mono text-white dir-ltr block text-right font-bold">
                      {settings.phone}
                    </strong>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${cleanWa}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition">
                    <MessageCircle className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-300 block">واتساب الطوارئ والدعم السريع</span>
                    <strong className="text-sm font-mono text-emerald-400 dir-ltr block text-right font-bold">
                      {settings.whatsapp}
                    </strong>
                  </div>
                </a>

                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition group"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition">
                    <Mail className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-300 block">بريد العقود والاتفاقيات</span>
                    <strong className="text-xs font-mono text-white block">
                      {settings.email}
                    </strong>
                  </div>
                </a>
              </div>

              {/* Single Riyadh Headquarters Card */}
              <div className="pt-3 border-t border-white/10">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0284C7]/15 border border-[#0284C7]/30">
                  <MapPin className="w-5 h-5 text-[#0EA5E9] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs text-white block mb-0.5">{settings.branchName}</strong>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      {settings.address}
                    </p>
                    <span className="text-[10px] text-[#5bb8fe] block mt-1 font-mono">
                      السجل التجاري: {settings.commercialReg}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Commitment badge */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <strong className="text-xs sm:text-sm text-[#0D2137] block font-bold">
                  التزام رسمي باتفاقية مستوى الخدمة SLA
                </strong>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  استجابة ميدانية خلال 15 - 30 دقيقة للأعطال الحرجة بالرياض، مع تقرير فني رقمي فور اكتمال العمل.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider block mb-1">
              الأسئلة الشائعة
            </span>
            <h2 className="text-xl sm:text-3xl font-bold text-[#0D2137]">
              كل ما تود معرفته عن خدمات فلو تيك بالرياض
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs transition"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-4 sm:p-5 text-right flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-[#0D2137]"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-[#0284C7] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

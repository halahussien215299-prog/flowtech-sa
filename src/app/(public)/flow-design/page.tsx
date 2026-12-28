import Link from 'next/link';

const SOCIAL = [
  { label: 'إنستغرام فلو ديزاين', href: 'https://www.instagram.com/flowdesignsd' },
  { label: 'فيسبوك فلو ديزاين', href: 'https://www.facebook.com/flowdesignsd' },
  { label: 'يوتيوب فلو ديزاين', href: 'https://www.youtube.com/@flowdesignsd' },
  { label: 'تيك توك فلو ديزاين', href: 'https://www.tiktok.com/@flowdesignsd' },
  { label: 'لينكدإن فلو ديزاين', href: 'https://www.linkedin.com/company/flowdesignsd' },
  { label: 'إكس فلو ديزاين', href: 'https://x.com/flowdesignsd' },
];

const SERVICES = [
  'تصميم وتنفيذ داخلي',
  'واجهات',
  'مساحات خضراء وهارد سكيب',
  'استشارات تصميم',
  'مقاولات وتشطيبات',
  'تصميم قابل للصيانة والتشغيل',
];

export default function FlowDesignPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'فلو ديزاين | Flow Design',
    slogan: 'تصميم يُصان — نصمم ليعيش وننفذ ليُصان',
    url: 'https://www.flow-sd.com/flow-design',
    telephone: '+966568514702',
    email: 'ahmed@flow-sd.com',
    areaServed: { '@type': 'City', name: 'الرياض' },
    parentOrganization: { '@type': 'Organization', name: 'Flow Tech', url: 'https://www.flow-sd.com' },
    sameAs: SOCIAL.map((s) => s.href),
  };

  return (
    <div className="w-full bg-[#F3EDE2]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-[#071D38] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 min-h-[520px] flex flex-col justify-center">
          <p className="text-[#F3EDE2] font-bold mb-3">تصميم يُصان</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">فلو ديزاين | Flow Design</h1>
          <p className="mt-5 text-lg text-slate-200 max-w-2xl leading-relaxed">
            نصمم ليعيش وننفذ ليُصان. تصميم وتنفيذ داخلي في الرياض، واجهات، مساحات خضراء وهارد سكيب، واستشارات تصميم قابلة للتشغيل والصيانة.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://wa.me/966568514702" target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 rounded-xl bg-[#B85C38] hover:bg-[#9A4A2C] text-white font-bold">
              واتساب 0568514702
            </a>
            <Link href="/contact#book" className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 font-bold">
              اطلب معاينة
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071D38]">خدمات فلو ديزاين</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((service) => (
            <article key={service} className="bg-white rounded-2xl border border-[#071D38]/10 p-6">
              <h3 className="font-bold text-[#071D38]">{service}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">نطاق يحدد بعد المعاينة وقياس الموقع واحتياج العميل.</p>
            </article>
          ))}
        </div>

        <h2 className="mt-14 text-2xl sm:text-3xl font-extrabold text-[#071D38]">حسابات فلو ديزاين الرسمية</h2>
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SOCIAL.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="block bg-white rounded-xl border border-[#071D38]/10 px-5 py-4 font-bold text-[#075985] hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { ArrowDownLeft, MessageCircle } from 'lucide-react';
import {
  BRAND_CORE,
  COMPANIES,
  CONTACT_INFO,
  HERO_CAPABILITIES,
  buildWhatsAppUrl,
} from '../data/flowData';
import { SafeMedia } from './SafeMedia';

interface HeroSectionProps {
  onFocusCompany: (nodeId: string) => void;
}

/**
 * بطل بملء الشاشة تقريباً (Full-bleed architectural hero)
 * بصورة المملكة العربية السعودية المضغوطة WebP، بارالاكس فائق الهدوء لسطح المكتب فقط،
 * وأسطح شبه معتمة نظيفة بدون backdrop-blur لتحقيق سلاسة تامة.
 */
export function HeroSection({ onFocusCompany }: HeroSectionProps) {
  const flowTech = COMPANIES[0];
  const flowDesign = COMPANIES[1];
  const bgLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bgEl = bgLayerRef.current;
    if (!bgEl || typeof window === 'undefined') return;

    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      if (mqReduced.matches || !mqDesktop.matches) {
        bgEl.style.transform = '';
        return;
      }
      const scrollY = Math.min(window.scrollY, 800);
      const imgShift = Math.round(scrollY * 0.055 * 10) / 10;
      bgEl.style.transform = `translate3d(0, ${imgShift}px, 0) scale(1.06)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    mqReduced.addEventListener('change', onScroll);
    mqDesktop.addEventListener('change', onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mqReduced.removeEventListener('change', onScroll);
      mqDesktop.removeEventListener('change', onScroll);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-76px)] flex-col justify-between overflow-hidden bg-[#22102B] text-[#FFF1DC]"
      aria-labelledby="hero-heading"
    >
      {/* خلفية الصورة المعمارية الكاملة مع بارالاكس بطيء لسطح المكتب فقط */}
      <div className="absolute inset-0 overflow-hidden">
        <div ref={bgLayerRef} className="h-full w-full">
          <SafeMedia
            imageKey="heroFacade"
            loading="eager"
            fetchPriority="high"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-center"
          />
        </div>
        {/* تدرج غسق نجدي مبسّط (طبقتان فقط لتخفيف الرسم وضمان تباين WCAG عالٍ) */}
        <div
          className="absolute inset-0 bg-[linear-gradient(102deg,rgba(23,10,31,0.48)_0%,rgba(34,16,43,0.82)_48%,rgba(23,10,31,0.95)_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#22102B] to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* المحتوى الرئيسي للبطل */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-12 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <span
              className="inline-block h-[2px] w-12 rounded-full bg-[#B64324]"
              aria-hidden="true"
            />
            <p className="font-display text-sm font-bold tracking-wide text-[#E9A13B]">
              {BRAND_CORE.heroEyebrow}
            </p>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-[2.3rem] font-black leading-[1.18] tracking-tight text-[#FFF1DC] sm:text-5xl lg:text-[3.75rem]"
          >
            {BRAND_CORE.heroHeadline}
          </h1>

          <p className="mt-6 max-w-[58ch] text-base leading-[1.9] text-[#FFF1DC]/85 sm:text-[1.1rem]">
            {BRAND_CORE.heroSubtitle}
          </p>

          {/* شعارا الشركتين */}
          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onFocusCompany(flowTech.nodeId)}
              className="flow-hover-lift rounded-2xl border border-[#7AD3CE]/40 bg-[#170A1F]/84 px-5 py-3.5 text-right hover:border-[#7AD3CE] hover:bg-[#0E7C7B]/30"
            >
              <span className="block font-display text-sm font-black text-[#7AD3CE]">
                {flowTech.nameAr} · {flowTech.nameEn}
              </span>
              <span className="mt-1 block text-xs text-[#FFF1DC]/85">
                «{flowTech.slogan}»
              </span>
            </button>

            <button
              type="button"
              onClick={() => onFocusCompany(flowDesign.nodeId)}
              className="flow-hover-lift rounded-2xl border border-[#E9A13B]/45 bg-[#170A1F]/84 px-5 py-3.5 text-right hover:border-[#E9A13B] hover:bg-[#C7512F]/30"
            >
              <span className="block font-display text-sm font-black text-[#E9A13B]">
                {flowDesign.nameAr} · {flowDesign.nameEn}
              </span>
              <span className="mt-1 block text-xs text-[#FFF1DC]/85">
                «{flowDesign.slogan}»
              </span>
            </button>
          </div>

          {/* CTA مزدوج */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#tree"
              className="flow-hover-lift inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#B64324] px-8 py-4 font-display text-sm font-extrabold text-[#FFF1DC] shadow-md shadow-[#170A1F]/35 hover:bg-[#9A371B] sm:text-base"
            >
              <span>استكشف شجرة النمو التفاعلية</span>
              <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={buildWhatsAppUrl(CONTACT_INFO.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flow-hover-lift inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-2xl border border-[#FFF1DC]/32 bg-[#22102B]/84 px-7 py-4 font-display text-sm font-extrabold text-[#FFF1DC] hover:border-[#7AD3CE]/60 hover:bg-[#1B7051]/50 sm:text-base"
            >
              <MessageCircle className="h-4 w-4 text-[#7AD3CE]" aria-hidden="true" />
              <span className="tabular-nums">واتساب {CONTACT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* شريط مؤشرات القدرات (بدون أرقام إنجاز غير موثقة) */}
      <div className="relative z-10 border-t border-[#FFF1DC]/12 bg-[#170A1F]/92">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#FFF1DC]/10 px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-x-reverse lg:px-8">
          {HERO_CAPABILITIES.map((cap) => (
            <div key={cap.label} className="py-5 sm:px-5 lg:py-6">
              <p className="font-display text-[11px] font-bold text-[#E9A13B]">
                {cap.label}
              </p>
              <p className="mt-1 font-display text-sm font-extrabold text-[#FFF1DC]">
                {cap.value}
              </p>
              <p className="mt-1 text-[11.5px] leading-5 text-[#FFF1DC]/70">
                {cap.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

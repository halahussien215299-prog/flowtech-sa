import { useEffect, useRef } from 'react';
import { ArrowDownLeft, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { AssistantChatBox } from '../components/AssistantChatBox';
import { PreviousWorkSection } from '../components/PreviousWorkSection';
import { Reveal } from '../components/Reveal';
import { SafeMedia } from '../components/SafeMedia';
import { SectorsGallerySection } from '../components/SectorsGallerySection';

/**
 * الموقع المستقل لشركة «فلو تك | Flow Tech» (/flow-tech) مترجم للغات السبع.
 */
export function FlowTechPage() {
  const { dict } = useI18n();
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
      const shift = Math.round(scrollY * 0.055 * 10) / 10;
      bgEl.style.transform = `translate3d(0, ${shift}px, 0) scale(1.06)`;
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

  if (!dict) return null;
  const tp = dict.techPage;

  const scrollToSection = (id: string) => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      <section
        id="top"
        aria-labelledby="tech-hero-heading"
        className="relative flex min-h-[78vh] flex-col justify-between overflow-hidden bg-[#170A1F] text-[#FFF1DC]"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div ref={bgLayerRef} className="h-full w-full">
            <SafeMedia
              imageKey="techEngineer"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full"
              imgClassName="h-full w-full object-cover object-center"
            />
          </div>
          <div
            className="absolute inset-0 bg-[linear-gradient(102deg,rgba(14,124,123,0.42)_0%,rgba(23,10,31,0.82)_45%,rgba(23,10,31,0.95)_100%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#170A1F] to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span
                className="inline-block h-[2px] w-12 rounded-full bg-[#7AD3CE]"
                aria-hidden="true"
              />
              <p className="font-display text-sm font-bold text-[#7AD3CE]">{tp.heroEyebrow}</p>
            </div>

            <h1
              id="tech-hero-heading"
              className="font-display text-3xl font-black leading-[1.2] tracking-tight text-[#FFF1DC] sm:text-5xl lg:text-[3.5rem]"
            >
              {tp.heroSlogan}
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-[1.9] text-[#FFF1DC]/85 sm:text-lg">
              {tp.heroDesc}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(dict.header.techCtaWhatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="flow-hover-lift inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#0E7C7B] px-7 py-3.5 font-display text-sm font-extrabold text-[#FFF1DC] hover:bg-[#0B6A69] sm:text-base"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">
                  {tp.heroPrimaryCta} · <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('assistant')}
                className="flow-hover-lift inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-2xl border border-[#E9A13B]/60 bg-[#22102B]/85 px-6 py-3.5 font-display text-sm font-extrabold text-[#FFF1DC] hover:bg-[#341A42] sm:text-base"
              >
                <span>{tp.heroSecondaryCta}</span>
                <ArrowDownLeft className="h-4 w-4 text-[#E9A13B] ltr:-scale-x-100" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        aria-labelledby="tech-services-heading"
        className="border-b border-[#CFE0DE] bg-[#EDF4EE] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-display text-sm font-bold text-[#0A6160]">{tp.servicesEyebrow}</p>
                <h2
                  id="tech-services-heading"
                  className="mt-2 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl lg:text-[2.65rem]"
                >
                  {tp.servicesHeading}
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm leading-[1.85] text-[#4A374C]">
                {tp.servicesNote}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {tp.services.map((service, idx) => (
              <Reveal key={service.index} delayMs={idx * 65}>
                <article className="flow-card-luxury flex h-full flex-col justify-between rounded-3xl p-7">
                  <div>
                    <p className="font-display text-xs font-black tabular-nums text-[#0A6160]">
                      {service.index} · {service.keyword}
                    </p>
                    <h3 className="mt-3 font-display text-xl font-black text-[#22102B]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.85] text-[#4A374C]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E3CCB5] pt-4">
                    <a
                      href={buildWhatsAppUrl(
                        tp.serviceWhatsappTemplate
                          .replace('{service}', service.title)
                          .replace('{title}', service.title)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 font-display text-xs font-extrabold text-[#0A6160] underline-offset-4 hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tp.serviceWhatsappCta}</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="workflow"
        aria-labelledby="tech-workflow-heading"
        className="border-b border-[#E3CCB5] bg-[#FBECE0] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-display text-sm font-bold text-[#8B570B]">{tp.workflowEyebrow}</p>
              <h2
                id="tech-workflow-heading"
                className="mt-2 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl"
              >
                {tp.workflowHeading}
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tp.workflowSteps.map((step, idx) => (
              <Reveal key={step.index} delayMs={idx * 65}>
                <div className="h-full rounded-3xl border border-[#E3CCB5] bg-[#FFF3E2] p-6">
                  <span className="font-display text-2xl font-black tabular-nums text-[#0A6160]">
                    {step.index}
                  </span>
                  <h3 className="mt-3 font-display text-base font-black text-[#22102B]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.85] text-[#4A374C] sm:text-sm">
                    {step.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PreviousWorkSection />
      <SectorsGallerySection onJumpToNode={() => scrollToSection('assistant')} />
      <AssistantChatBox assistantId="tech" sectionId="assistant" />

      <section className="bg-[#EDF4EE] py-16 lg:py-20" aria-labelledby="tech-cta-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flow-frame-luxury flex flex-col justify-between gap-8 rounded-[2rem] bg-[linear-gradient(125deg,#170A1F_0%,#22102B_52%,#0E7C7B_100%)] p-8 text-[#FFF1DC] sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-bold text-[#E9A13B]">{tp.ctaEyebrow}</p>
              <h2 id="tech-cta-heading" className="mt-2 font-display text-2xl font-black sm:text-3xl">
                {tp.ctaHeading}
              </h2>
              <p className="mt-3 text-sm leading-[1.85] text-[#FFF1DC]/85">{tp.ctaBody}</p>
            </div>
            <a
              href={buildWhatsAppUrl(dict.header.techCtaWhatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="flow-hover-lift inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#FFF1DC] px-7 py-3.5 font-display text-sm font-black text-[#22102B] hover:bg-[#FFF3E2]"
            >
              <MessageCircle className="h-4 w-4 text-[#0A6160]" aria-hidden="true" />
              <span className="tabular-nums">
                {tp.ctaButtonPrefix} <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

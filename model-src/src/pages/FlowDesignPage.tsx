import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownLeft, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, TREE_NODES, buildWhatsAppUrl } from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { AssistantChatBox } from '../components/AssistantChatBox';
import { Reveal } from '../components/Reveal';
import { SafeMedia } from '../components/SafeMedia';

const DesignProductsGallery = lazy(() =>
  import('../components/DesignProductsGallery').then((m) => ({
    default: m.DesignProductsGallery,
  }))
);
const GrowthTreeSection = lazy(() =>
  import('../components/GrowthTreeSection').then((m) => ({ default: m.GrowthTreeSection }))
);
const ShowcaseAndInsightsSection = lazy(() =>
  import('../components/ShowcaseAndInsightsSection').then((m) => ({
    default: m.ShowcaseAndInsightsSection,
  }))
);
const SustainabilityAndFaqSection = lazy(() =>
  import('../components/SustainabilityAndFaqSection').then((m) => ({
    default: m.SustainabilityAndFaqSection,
  }))
);

function SectionSkeleton({ bgClass, heightClass }: { bgClass: string; heightClass: string }) {
  return <div aria-hidden="true" className={`w-full ${bgClass} ${heightClass}`} />;
}

const DEFAULT_EXPANDED = ['flow-tech', 'flow-design'];

/**
 * الموقع المستقل لشركة «فلو ديزاين | Flow Design» (/flow-design) مترجم للغات السبع.
 */
export function FlowDesignPage() {
  const { dict } = useI18n();
  const [selectedNodeId, setSelectedNodeId] = useState<string>('flow-design');
  const [expandedIds, setExpandedIds] = useState<string[]>(DEFAULT_EXPANDED);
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

  const scrollToSection = useCallback((id: string) => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const handleSelectNode = useCallback((nodeId: string) => {
    setSelectedNodeId(nodeId);
    const target = TREE_NODES.find((node) => node.id === nodeId);
    if (target?.parentId === 'flow-tech' || target?.id === 'flow-tech') {
      setExpandedIds((prev) => (prev.includes('flow-tech') ? prev : [...prev, 'flow-tech']));
    }
    if (target?.parentId === 'flow-design' || target?.id === 'flow-design') {
      setExpandedIds((prev) => (prev.includes('flow-design') ? prev : [...prev, 'flow-design']));
    }
  }, []);

  const handleToggleExpand = useCallback((branchId: string) => {
    setExpandedIds((prev) =>
      prev.includes(branchId) ? prev.filter((id) => id !== branchId) : [...prev, branchId]
    );
  }, []);

  const handleReset = useCallback(() => {
    setSelectedNodeId('flow-design');
    setExpandedIds(DEFAULT_EXPANDED);
  }, []);

  const handleJumpToNode = useCallback(
    (nodeId: string) => {
      handleSelectNode(nodeId);
      scrollToSection('tree');
    },
    [handleSelectNode, scrollToSection]
  );

  if (!dict) return null;
  const dp = dict.designPage;

  return (
    <>
      <section
        id="top"
        aria-labelledby="design-hero-heading"
        className="relative flex min-h-[78vh] flex-col justify-between overflow-hidden bg-[#22102B] text-[#FFF1DC]"
      >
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
          <div
            className="absolute inset-0 bg-[linear-gradient(102deg,rgba(182,67,36,0.34)_0%,rgba(34,16,43,0.82)_46%,rgba(23,10,31,0.95)_100%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#22102B] to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span
                className="inline-block h-[2px] w-12 rounded-full bg-[#E9A13B]"
                aria-hidden="true"
              />
              <p className="font-display text-sm font-bold text-[#E9A13B]">{dp.heroEyebrow}</p>
            </div>

            <h1
              id="design-hero-heading"
              className="font-display text-3xl font-black leading-[1.2] tracking-tight text-[#FFF1DC] sm:text-5xl lg:text-[3.5rem]"
            >
              {dp.heroSlogan}
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-[1.9] text-[#FFF1DC]/85 sm:text-lg">
              {dp.heroDesc}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('products')}
                className="flow-hover-lift inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#B64324] px-7 py-3.5 font-display text-sm font-extrabold text-[#FFF1DC] hover:bg-[#9A371B] sm:text-base"
              >
                <span>{dp.heroPrimaryCta}</span>
                <ArrowDownLeft className="h-4 w-4 ltr:-scale-x-100" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('assistant')}
                className="flow-hover-lift inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-2xl border border-[#FFF1DC]/35 bg-[#22102B]/84 px-6 py-3.5 font-display text-sm font-extrabold text-[#FFF1DC] hover:bg-[#341A42] sm:text-base"
              >
                <span>{dp.heroSecondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<SectionSkeleton bgClass="bg-[#FBECE0]" heightClass="min-h-[540px]" />}>
        <DesignProductsGallery />
      </Suspense>

      <section
        id="design-services"
        aria-labelledby="design-services-heading"
        className="border-b border-[#E3CCB5] bg-[#FBE7D3] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-display text-sm font-bold text-[#A23D20]">{dp.servicesEyebrow}</p>
                <h2
                  id="design-services-heading"
                  className="mt-2 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl"
                >
                  {dp.servicesHeading}
                </h2>
              </div>
              <a
                href={buildWhatsAppUrl(dp.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-fit items-center gap-2 font-display text-xs font-extrabold text-[#A23D20] underline-offset-4 hover:underline"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {dp.servicesConsultCta} (<span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>)
                </span>
              </a>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {dp.services.map((service, idx) => (
              <Reveal key={service.index} delayMs={idx * 65}>
                <article className="flow-card-luxury flex h-full flex-col justify-between rounded-3xl p-7">
                  <div>
                    <p className="font-display text-xs font-black tabular-nums text-[#A23D20]">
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
                    <button
                      type="button"
                      onClick={() => handleJumpToNode(service.targetNodeId)}
                      className="font-display text-xs font-extrabold text-[#22102B] underline-offset-4 hover:text-[#A23D20] hover:underline"
                    >
                      {dp.servicesJumpTree}
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AssistantChatBox assistantId="design" sectionId="assistant" />

      <Suspense fallback={<SectionSkeleton bgClass="bg-[#EDF4EE]" heightClass="min-h-[640px]" />}>
        <GrowthTreeSection
          selectedNodeId={selectedNodeId}
          onSelectNode={handleSelectNode}
          expandedIds={expandedIds}
          onToggleExpand={handleToggleExpand}
          onReset={handleReset}
        />
      </Suspense>

      <Suspense fallback={<SectionSkeleton bgClass="bg-[#E9F2F1]" heightClass="min-h-[520px]" />}>
        <ShowcaseAndInsightsSection onJumpToNode={handleJumpToNode} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton bgClass="bg-[#22102B]" heightClass="min-h-[480px]" />}>
        <SustainabilityAndFaqSection onJumpToNode={handleJumpToNode} />
      </Suspense>
    </>
  );
}

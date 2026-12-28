import { CSSProperties, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Building2, ExternalLink, Wrench } from 'lucide-react';
import {
  PREVIOUS_WORK_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { KiaAljabrLogo } from './KiaAljabrLogo';
import { Reveal } from './Reveal';

type PortfolioFilter = 'all' | PortfolioCategory;

interface MergedPortfolioItem extends PortfolioItem {
  openWebsiteAria: string;
}

interface PortfolioCardProps {
  item: MergedPortfolioItem;
  dir: 'rtl' | 'ltr';
  isDuplicate?: boolean;
  isStaticGrid?: boolean;
  failedLogos: Record<string, boolean>;
  onLogoError: (id: string) => void;
}

function PortfolioCard({
  item,
  dir,
  isDuplicate = false,
  isStaticGrid = false,
  failedLogos,
  onLogoError,
}: PortfolioCardProps) {
  const isContracting = item.category === 'contracting';
  const Icon = isContracting ? Building2 : Wrench;
  const hasInlineLogo = item.inlineLogoId === 'kia-aljabr';
  const showLogo = hasInlineLogo || Boolean(item.logoUrl && !failedLogos[item.id]);
  const logoStageBg =
    item.logoBg === 'light'
      ? 'border-[#E3CCB5] bg-[#FFF3E2]'
      : 'border-[#FFF1DC]/16 bg-[#170A1F]';

  const sizeClass = isStaticGrid
    ? 'h-[168px] w-full'
    : 'h-[168px] w-[248px] shrink-0 sm:w-[276px]';

  const stageContent = hasInlineLogo ? (
    <KiaAljabrLogo
      decorative={isDuplicate}
      className="h-7 w-auto max-w-full object-contain sm:h-8"
    />
  ) : showLogo ? (
    <img
      src={item.logoUrl}
      alt={isDuplicate ? '' : item.logoAlt ?? item.name}
      loading="lazy"
      decoding="async"
      onError={() => onLogoError(item.id)}
      className="max-h-11 w-auto max-w-full object-contain"
    />
  ) : (
    <div className="flex items-center justify-center gap-2.5 text-center">
      <span
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
          isContracting
            ? 'border-[#E9A13B]/40 bg-[#C7512F]/22 text-[#E9A13B]'
            : 'border-[#7AD3CE]/35 bg-[#0E7C7B]/25 text-[#7AD3CE]'
        }`}
        aria-hidden="true"
      >
        <Icon className="h-4 w-4" />
      </span>
      <span
        dir="auto"
        className="font-display text-base font-black leading-tight text-[#FFF1DC]"
      >
        {item.name}
      </span>
    </div>
  );

  const stageFrameClasses = `flex h-[74px] w-full items-center justify-center rounded-2xl border px-4 transition-colors duration-200 ${
    showLogo ? logoStageBg : 'border-[#FFF1DC]/14 bg-[#22102B]/90'
  }`;

  return (
    <article
      dir={dir}
      aria-hidden={isDuplicate ? true : undefined}
      className={`group flex flex-col justify-between rounded-3xl border border-[#FFF1DC]/14 bg-[#2A1436] p-4 transition-colors duration-250 hover:border-[#E9A13B]/60 hover:bg-[#341A42] ${sizeClass}`}
    >
      {item.websiteUrl ? (
        <a
          href={item.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isDuplicate ? -1 : undefined}
          aria-label={isDuplicate ? undefined : item.openWebsiteAria}
          className={`${stageFrameClasses} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A13B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A1436] group-hover:border-[#E9A13B]/55`}
        >
          {stageContent}
        </a>
      ) : (
        <div className={stageFrameClasses}>{stageContent}</div>
      )}

      <div className="mt-3 flex items-end justify-between gap-2 px-1">
        <div className="min-w-0">
          <h3
            dir="auto"
            className="truncate font-display text-sm font-extrabold leading-snug text-[#FFF1DC]"
          >
            {item.name}
          </h3>
          <p
            className={`mt-0.5 font-display text-[11px] font-bold ${
              isContracting ? 'text-[#E9A13B]' : 'text-[#7AD3CE]'
            }`}
          >
            {item.categoryLabel}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 pb-0.5">
          {item.websiteUrl && (
            <ExternalLink
              className="h-3.5 w-3.5 text-[#E9A13B]/80"
              aria-hidden="true"
            />
          )}
          <span
            dir="ltr"
            className="font-display text-[11px] font-black tabular-nums text-[#FFF1DC]/50"
          >
            {item.index}
          </span>
        </div>
      </div>
    </article>
  );
}

/**
 * قسم «أعمال سابقة» (#portfolio) مترجم للغات السبع:
 * يحفظ تماماً «رزيق الجدراوي» في العربية والشعارات والروابط الرسمية كما هي.
 */
export function PreviousWorkSection() {
  const { dict, dir } = useI18n();
  const [activeTab, setActiveTab] = useState<PortfolioFilter>('all');
  const [isPressed, setIsPressed] = useState(false);
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isOffscreen, setIsOffscreen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsOffscreen(!entry.isIntersecting);
        }
      },
      { threshold: 0, rootMargin: '120px 0px 120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!dict) return null;
  const pw = dict.previousWork;
  const tabs = pw.tabs;

  const mergedItems: MergedPortfolioItem[] = PREVIOUS_WORK_ITEMS.map((item) => {
    const loc = pw.items.find((x) => x.id === item.id);
    const displayName = loc?.name ?? item.name;
    return {
      ...item,
      name: displayName,
      categoryLabel: loc?.categoryLabel ?? item.categoryLabel,
      logoAlt: loc?.logoAlt ?? item.logoAlt,
      openWebsiteAria: pw.openWebsiteAria.replace('{name}', displayName),
    };
  });

  const visibleItems =
    activeTab === 'all'
      ? mergedItems
      : mergedItems.filter((item) => item.category === activeTab);

  const fillerCopies = Math.max(0, Math.ceil(6 / Math.max(visibleItems.length, 1)) - 1);
  const groupItemCount = visibleItems.length * (1 + fillerCopies);
  const marqueeDurationSec = Math.max(26, Math.round(groupItemCount * 5.2));

  const handleLogoError = (id: string) => {
    setFailedLogos((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = tabs.length - 1;
    let nextIndex: number | null = null;
    const goNext = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const goPrev = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';

    if (e.key === goNext) {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (e.key === goPrev) {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTab(tabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const activeTabLabel = tabs.find((t) => t.id === activeTab)?.label ?? '';

  const renderMarqueeGroup = (isMirrorGroup: boolean) => (
    <div
      aria-hidden={isMirrorGroup ? true : undefined}
      className={`flex shrink-0 items-stretch gap-4 pe-4 sm:gap-5 sm:pe-5 ${
        isMirrorGroup ? 'flow-marquee-duplicate' : ''
      }`}
    >
      {visibleItems.map((item) => (
        <PortfolioCard
          key={`${isMirrorGroup ? 'mirror' : 'primary'}-${item.id}`}
          item={item}
          dir={dir}
          isDuplicate={isMirrorGroup}
          failedLogos={failedLogos}
          onLogoError={handleLogoError}
        />
      ))}

      {Array.from({ length: fillerCopies }).map((_, copyIdx) =>
        visibleItems.map((item) => (
          <PortfolioCard
            key={`${isMirrorGroup ? 'mirror' : 'primary'}-fill-${copyIdx}-${item.id}`}
            item={item}
            dir={dir}
            isDuplicate
            failedLogos={failedLogos}
            onLogoError={handleLogoError}
          />
        ))
      )}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="scroll-mt-20 overflow-x-clip border-b border-[#341A42] bg-[linear-gradient(160deg,#22102B_0%,#170A1F_100%)] py-24 text-[#FFF1DC] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span
                  className="inline-block h-[2px] w-8 rounded-full bg-[#E9A13B]"
                  aria-hidden="true"
                />
                <p className="font-display text-sm font-bold text-[#E9A13B]">{pw.eyebrow}</p>
              </div>
              <h2
                id="portfolio-heading"
                className="mt-3 font-display text-3xl font-black tracking-tight text-[#FFF1DC] sm:text-4xl lg:text-[2.75rem]"
              >
                {pw.title}
              </h2>
              <p className="mt-3 max-w-[56ch] text-sm leading-[1.85] text-[#FFF1DC]/80 sm:text-base">
                {pw.subtitle}
              </p>
            </div>

            <div className="flex flex-col items-start gap-2 lg:items-end">
              <div
                role="tablist"
                aria-label={pw.filterAria}
                className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#FFF1DC]/14 bg-[#170A1F]/55 p-1.5"
              >
                {tabs.map((tab, idx) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`portfolio-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="portfolio-tabpanel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl px-4 py-2 font-display text-xs font-extrabold transition-all duration-200 sm:px-5 sm:text-sm ${
                        isSelected
                          ? 'bg-[#FFF1DC] text-[#22102B] shadow-md'
                          : 'text-[#FFF1DC]/80 hover:bg-[#FFF1DC]/10 hover:text-[#FFF1DC]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p
                role="status"
                aria-live="polite"
                className="text-xs font-medium text-[#FFF1DC]/70"
              >
                {pw.countLabel
                  .replace('{tab}', activeTabLabel)
                  .replace('{count}', String(visibleItems.length))}
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        id="portfolio-tabpanel"
        role="tabpanel"
        aria-labelledby={`portfolio-tab-${activeTab}`}
        className="mt-12"
      >
        {prefersReducedMotion ? (
          <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-5 lg:px-8">
            {visibleItems.map((item) => (
              <PortfolioCard
                key={item.id}
                item={item}
                dir={dir}
                isStaticGrid
                failedLogos={failedLogos}
                onLogoError={handleLogoError}
              />
            ))}
          </div>
        ) : (
          <div
            dir="ltr"
            data-paused={isPressed ? 'true' : 'false'}
            data-offscreen={isOffscreen ? 'true' : 'false'}
            onPointerDown={() => setIsPressed(true)}
            onPointerUp={() => setIsPressed(false)}
            onPointerCancel={() => setIsPressed(false)}
            onPointerLeave={() => setIsPressed(false)}
            onTouchStart={() => setIsPressed(true)}
            onTouchEnd={() => setIsPressed(false)}
            onTouchCancel={() => setIsPressed(false)}
            className="flow-marquee-viewport py-2"
            style={
              {
                '--flow-marquee-duration': `${marqueeDurationSec}s`,
              } as CSSProperties
            }
          >
            <div key={activeTab} className="flow-marquee-track">
              {renderMarqueeGroup(false)}
              {renderMarqueeGroup(true)}
            </div>
          </div>
        )}

        {!prefersReducedMotion && (
          <p className="mx-auto mt-5 max-w-7xl px-4 text-center text-[11.5px] text-[#FFF1DC]/60 sm:px-6 lg:px-8">
            {pw.marqueeHint}
          </p>
        )}
      </div>
    </section>
  );
}

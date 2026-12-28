import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from 'lucide-react';
import {
  DESIGN_PRODUCT_CATEGORIES,
  DesignProductCategoryId,
  MEDIA_ASSETS,
  buildWhatsAppUrl,
} from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SafeMedia } from './SafeMedia';

/**
 * معرض «منتجاتنا» لفلو ديزاين (/flow-design) — مترجم للغات السبع:
 * - 8 فئات بتبويبات تفاعلية (لا تُحمّل صور فئة إلا عند اختيارها)
 * - عارض صور خفيف يدعم RTL/LTR ولوحة المفاتيح
 */
export function DesignProductsGallery() {
  const { dict, dir } = useI18n();
  const [activeId, setActiveId] = useState<DesignProductCategoryId>('interior');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerIdx = useRef<number | null>(null);

  const p = dict?.products;
  const activeStruct =
    DESIGN_PRODUCT_CATEGORIES.find((cat) => cat.id === activeId) ??
    DESIGN_PRODUCT_CATEGORIES[0];
  const activeLocalized =
    p?.categories.find((cat) => cat.id === activeId) ?? p?.categories[0];

  const mergedItems = activeStruct.items.map((structItem) => {
    const loc = activeLocalized?.items.find((i) => i.id === structItem.id);
    return {
      ...structItem,
      title: loc?.title ?? structItem.title,
      style: loc?.style ?? structItem.style,
      description: loc?.description ?? structItem.description,
      disclosure: p?.disclosureBadge ?? structItem.disclosure,
    };
  });

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const last = DESIGN_PRODUCT_CATEGORIES.length - 1;
    let next: number | null = null;
    const goNext = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const goPrev = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';

    if (e.key === goNext) next = idx === last ? 0 : idx + 1;
    else if (e.key === goPrev) next = idx === 0 ? last : idx - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;

    if (next !== null) {
      e.preventDefault();
      setActiveId(DESIGN_PRODUCT_CATEGORIES[next].id);
      setLightboxIdx(null);
      tabRefs.current[next]?.focus();
    }
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    closeBtnRef.current?.focus();

    const onKey = (e: globalThis.KeyboardEvent) => {
      const goNext = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
      const goPrev = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';

      if (e.key === 'Escape') {
        setLightboxIdx(null);
        if (lastTriggerIdx.current !== null) {
          triggerRefs.current[lastTriggerIdx.current]?.focus();
        }
      } else if (e.key === goNext && mergedItems.length > 1) {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % mergedItems.length));
      } else if (e.key === goPrev && mergedItems.length > 1) {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + mergedItems.length) % mergedItems.length
        );
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, mergedItems.length, dir]);

  if (!dict || !p || !activeLocalized) return null;

  const closeLightbox = () => {
    setLightboxIdx(null);
    if (lastTriggerIdx.current !== null) {
      window.setTimeout(() => {
        triggerRefs.current[lastTriggerIdx.current!]?.focus();
      }, 20);
    }
  };

  const activeLightboxItem = lightboxIdx !== null ? mergedItems[lightboxIdx] : null;
  const activeLightboxAsset = activeLightboxItem
    ? MEDIA_ASSETS[activeLightboxItem.imageKey]
    : null;
  const activeLightboxAlt = activeLightboxItem
    ? dict.media[activeLightboxItem.imageKey]?.alt ?? activeLightboxAsset?.alt ?? ''
    : '';

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-b border-[#E3CCB5] bg-[#FBECE0] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span
                  className="flow-gradient-bar inline-block h-[2px] w-8 rounded-full"
                  aria-hidden="true"
                />
                <p className="font-display text-sm font-bold text-[#A23D20]">{p.eyebrow}</p>
              </div>
              <h2
                id="products-heading"
                className="mt-3 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl lg:text-[2.65rem]"
              >
                {p.heading}
              </h2>
            </div>
            <p className="max-w-[46ch] text-xs leading-6 text-[#634E65] sm:text-sm">
              {p.disclosureNote}
            </p>
          </div>
        </Reveal>

        {/* تبويبات الفئات الثماني */}
        <div
          role="tablist"
          aria-label={p.tablistAria}
          className="mt-10 flex flex-wrap gap-2 rounded-2xl border border-[#E3CCB5] bg-[#FFF3E2] p-2"
        >
          {DESIGN_PRODUCT_CATEGORIES.map((category, idx) => {
            const locCat = p.categories.find((c) => c.id === category.id);
            const isSelected = category.id === activeId;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`product-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="products-tabpanel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => {
                  setActiveId(category.id);
                  setLightboxIdx(null);
                }}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`min-h-[42px] whitespace-nowrap rounded-xl px-4 py-2 font-display text-xs font-extrabold transition-colors sm:text-sm ${
                  isSelected
                    ? 'bg-[#B64324] text-[#FFF1DC]'
                    : 'text-[#4A374C] hover:bg-[#FFF1DC] hover:text-[#22102B]'
                }`}
              >
                {locCat?.label ?? category.label}
              </button>
            );
          })}
        </div>

        {/* لوحة الفئة النشطة */}
        <div
          id="products-tabpanel"
          role="tabpanel"
          aria-labelledby={`product-tab-${activeStruct.id}`}
          className="mt-8"
        >
          <p className="mb-6 text-sm leading-[1.8] text-[#4A374C]">{activeLocalized.summary}</p>

          <div
            className={`grid gap-6 ${
              mergedItems.length === 1
                ? 'max-w-2xl'
                : mergedItems.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {mergedItems.map((item, idx) => (
              <article
                key={item.id}
                className="flow-card-luxury group flex flex-col overflow-hidden rounded-[1.75rem]"
              >
                <button
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => {
                    lastTriggerIdx.current = idx;
                    setLightboxIdx(idx);
                  }}
                  aria-label={p.enlargeAria.replace('{title}', item.title)}
                  className="relative aspect-[4/3] w-full overflow-hidden text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A13B]"
                >
                  <SafeMedia
                    imageKey={item.imageKey}
                    className="h-full w-full"
                    imgClassName="flow-hover-zoom h-full w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 end-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FFF1DC]/35 bg-[#170A1F]/80 text-[#FFF1DC]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[11.5px] text-[#634E65]">
                      <span className="font-display font-bold text-[#A23D20]">
                        {item.disclosure}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.style}</span>
                    </p>
                    <h3 className="mt-2 font-display text-lg font-black leading-snug text-[#22102B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.85] text-[#4A374C] sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#E3CCB5] pt-4">
                    <a
                      href={buildWhatsAppUrl(
                        p.whatsappTemplate
                          .replace('{category}', activeLocalized.label)
                          .replace('{title}', item.title)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 font-display text-xs font-extrabold text-[#A23D20] underline-offset-4 hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{p.whatsappCta}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* عارض صور خفيف (Lightbox) */}
      {activeLightboxItem && activeLightboxAsset && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#170A1F]/94 p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#FFF1DC]/18 bg-[#22102B]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#FFF1DC]/12 px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-display text-sm font-black text-[#FFF1DC]">
                  {activeLightboxItem.title}
                </p>
                <p className="text-[11px] text-[#E9A13B]">
                  {activeLightboxItem.disclosure} · {activeLocalized.label}
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label={p.closeAria}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FFF1DC]/25 bg-[#341A42] text-[#FFF1DC] hover:bg-[#B64324]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full bg-[#170A1F]">
              <img
                src={activeLightboxAsset.src}
                srcSet={activeLightboxAsset.srcSet}
                sizes="(max-width: 1024px) 100vw, 900px"
                alt={activeLightboxAlt}
                width={activeLightboxAsset.width}
                height={activeLightboxAsset.height}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
              <p className="max-w-[56ch] text-xs leading-6 text-[#FFF1DC]/85">
                {activeLightboxItem.description}
              </p>

              {mergedItems.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={p.prevAria}
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + mergedItems.length) % mergedItems.length)
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFF1DC]/25 bg-[#341A42] text-[#FFF1DC] hover:bg-[#B64324]"
                  >
                    <ChevronRight className="h-4 w-4 ltr:-scale-x-100" />
                  </button>
                  <span
                    dir="ltr"
                    className="font-display text-xs font-bold tabular-nums text-[#FFF1DC]/80"
                  >
                    {lightboxIdx + 1} / {mergedItems.length}
                  </span>
                  <button
                    type="button"
                    aria-label={p.nextAria}
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % mergedItems.length)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFF1DC]/25 bg-[#341A42] text-[#FFF1DC] hover:bg-[#B64324]"
                  >
                    <ChevronLeft className="h-4 w-4 ltr:-scale-x-100" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

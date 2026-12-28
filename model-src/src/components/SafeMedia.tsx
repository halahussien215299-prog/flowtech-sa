import { useEffect, useRef, useState } from 'react';
import { Building2 } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';

interface SafeMediaProps {
  imageKey: keyof typeof MEDIA_ASSETS;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  showCaption?: boolean;
  reveal?: boolean;
}

/**
 * عنصر صورة آمن ومحسّن للأداء والـ CLS مع alt/caption مترجمة للغة النشطة.
 */
export function SafeMedia({
  imageKey,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  loading = 'lazy',
  fetchPriority,
  showCaption = false,
  reveal = false,
}: SafeMediaProps) {
  const { dict } = useI18n();
  const [hasError, setHasError] = useState(false);
  const [isRevealed, setIsRevealed] = useState(!reveal || loading === 'eager');
  const figureRef = useRef<HTMLElement>(null);
  const asset = MEDIA_ASSETS[imageKey];
  const localized = dict?.media[imageKey];
  const alt = localized?.alt ?? asset.alt;
  const caption = localized?.caption ?? asset.caption;
  const resolvedPriority = fetchPriority ?? (loading === 'eager' ? 'high' : 'auto');

  useEffect(() => {
    if (!reveal || loading === 'eager') {
      setIsRevealed(true);
      return;
    }
    const el = figureRef.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const hasObserver = typeof IntersectionObserver !== 'undefined';
    if (prefersReduced || !hasObserver) {
      setIsRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setIsRevealed(true);
      return;
    }

    setIsRevealed(false);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reveal, loading]);

  return (
    <figure
      ref={figureRef}
      className={`relative overflow-hidden bg-[#22102B] ${className}`}
    >
      {!hasError ? (
        <div
          className={`h-full w-full ${
            reveal && loading !== 'eager'
              ? `flow-media-reveal ${isRevealed ? 'is-revealed' : ''}`
              : ''
          }`}
        >
          <img
            src={asset.src}
            srcSet={asset.srcSet}
            sizes={asset.sizes}
            alt={alt}
            width={asset.width}
            height={asset.height}
            loading={loading}
            decoding={loading === 'eager' ? 'sync' : 'async'}
            fetchPriority={resolvedPriority}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={imgClassName}
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full min-h-[200px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#22102B] via-[#341A42] to-[#C7512F]/80 p-6 text-center text-[#FFF1DC]"
        >
          <Building2 className="mb-3 h-10 w-10 text-[#FFF1DC]/80" aria-hidden="true" />
          <p className="font-display text-sm font-semibold">{caption}</p>
        </div>
      )}

      {showCaption && (
        <figcaption className="border-t border-[#E3CCB5] bg-[#FFF3E2] px-4 py-2.5 text-xs text-[#634E65]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

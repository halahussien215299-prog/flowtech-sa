import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { useI18n } from '../i18n/LanguageContext';
import { SocialIcon } from './SocialIcons';

/**
 * شريط مشاركة الصفحة مترجم للغات السبع — يستخدم رابط الصفحة الفعلي وقت التشغيل.
 */
export function ShareBar() {
  const { dict } = useI18n();
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  if (!dict) return null;
  const s = dict.share;

  const getRuntimeUrl = () => (typeof window !== 'undefined' ? window.location.href : '');
  const shareTitle = `${dict.meta.siteName} — ${dict.footer.sloganGateway}`;

  const handleCopy = async () => {
    const url = getRuntimeUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setStatusMessage(s.copiedStatus);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setStatusMessage(s.copiedStatus);
    }
    window.setTimeout(() => {
      setCopied(false);
      setStatusMessage('');
    }, 2800);
  };

  const handleNativeShare = async () => {
    const url = getRuntimeUrl();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: shareTitle,
          text: s.shareText,
          url,
        });
        setStatusMessage(s.shareOpenedStatus);
        window.setTimeout(() => setStatusMessage(''), 2500);
      } catch {
        // إلغاء المستخدم للمشاركة
      }
    } else {
      await handleCopy();
    }
  };

  const shareUrl = encodeURIComponent(getRuntimeUrl());
  const shareText = encodeURIComponent(`${shareTitle} — ${dict.meta.city}`);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FFF1DC]/20 bg-[#341A42]/60 px-4 py-2.5 font-display text-xs font-bold text-[#FFF1DC] transition-colors hover:border-[#FFF1DC]/45 hover:bg-[#341A42]"
        aria-label={s.shareAria}
      >
        <Share2 className="h-4 w-4 text-[#E9A13B]" aria-hidden="true" />
        <span>{s.shareBtn}</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FFF1DC]/20 bg-[#341A42]/60 px-4 py-2.5 font-display text-xs font-bold text-[#FFF1DC] transition-colors hover:border-[#FFF1DC]/45 hover:bg-[#341A42]"
        aria-label={s.copyAria}
      >
        {copied ? (
          <Check className="h-4 w-4 text-[#7AD3CE]" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4 text-[#E9A13B]" aria-hidden="true" />
        )}
        <span>{copied ? s.copiedBtn : s.copyBtn}</span>
      </button>

      <a
        href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={s.whatsappAria}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#FFF1DC]/20 bg-[#341A42]/60 px-3 text-[#FFF1DC] transition-colors hover:border-[#C7512F] hover:bg-[#C7512F]/30"
      >
        <SocialIcon platform="whatsapp" className="h-4 w-4" />
      </a>

      <a
        href={`https://x.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={s.xAria}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#FFF1DC]/20 bg-[#341A42]/60 px-3 text-[#FFF1DC] transition-colors hover:border-[#FFF1DC]/50 hover:bg-[#341A42]"
      >
        <SocialIcon platform="x" className="h-4 w-4" />
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={s.linkedinAria}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#FFF1DC]/20 bg-[#341A42]/60 px-3 text-[#FFF1DC] transition-colors hover:border-[#FFF1DC]/50 hover:bg-[#341A42]"
      >
        <SocialIcon platform="linkedin" className="h-4 w-4" />
      </a>

      <span role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </span>
      {statusMessage && (
        <span aria-hidden="true" className="text-xs font-medium text-[#E9A13B]">
          {statusMessage}
        </span>
      )}
    </div>
  );
}

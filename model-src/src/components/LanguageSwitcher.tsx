import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANG_META, LangCode, SUPPORTED_LANGS } from '../i18n/config';
import { useI18n } from '../i18n/LanguageContext';

interface LanguageSwitcherProps {
  variant?: 'header' | 'mobile' | 'footer';
  tone?: 'dark' | 'light';
  onAfterSelect?: () => void;
}

/**
 * مبدّل اللغات السبع (العربية، English، हिन्दी، اردو، Français، Español، Italiano)
 * - يعرض اسم كل لغة بلغتها الأصلية مع lang/dir سليم لكل خيار.
 * - يدعم لوحة المفاتيح كاملةً (ArrowUp/Down، Home/End، Enter/Space، Escape) ويعيد التركيز للزر.
 * - متوازن للعرض على الجوال وسطح المكتب دون ازدحام.
 */
export function LanguageSwitcher({
  variant = 'header',
  tone = 'dark',
  onAfterSelect,
}: LanguageSwitcherProps) {
  const { lang, setLang, dict } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listboxId = useId();
  const labelText = dict?.meta.langSwitcherLabel ?? 'Language';
  const menuHeading = dict?.meta.langMenuHeading ?? 'Select language';
  const currentMeta = LANG_META[lang];

  /* إغلاق القائمة عند النقر خارجها أو الضغط على Escape */
  useEffect(() => {
    if (!open || variant === 'mobile') return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, variant]);

  /* نقل التركيز للغة الحالية عند فتح القائمة */
  useEffect(() => {
    if (!open || variant === 'mobile') return;
    const activeIndex = SUPPORTED_LANGS.indexOf(lang);
    const id = window.requestAnimationFrame(() => {
      itemRefs.current[Math.max(0, activeIndex)]?.focus();
    });
    return () => window.cancelAnimationFrame(id);
  }, [open, lang, variant]);

  const handleSelect = (next: LangCode) => {
    setLang(next);
    setOpen(false);
    onAfterSelect?.();
    if (variant !== 'mobile') {
      window.requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
  };

  const handleOptionKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      itemRefs.current[(idx + 1) % SUPPORTED_LANGS.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      itemRefs.current[(idx - 1 + SUPPORTED_LANGS.length) % SUPPORTED_LANGS.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      itemRefs.current[SUPPORTED_LANGS.length - 1]?.focus();
    }
  };

  /* وضع قائمة الجوال: شبكة واضحة سهلة اللمس */
  if (variant === 'mobile') {
    return (
      <div className="space-y-2.5" role="group" aria-label={labelText}>
        <div className="flex items-center gap-2 text-xs font-bold text-[#FBE7D3]/75">
          <Globe className="h-3.5 w-3.5 text-[#E9A13B]" aria-hidden="true" />
          <span>{menuHeading}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SUPPORTED_LANGS.map((code) => {
            const meta = LANG_META[code];
            const isSelected = code === lang;
            return (
              <button
                key={code}
                type="button"
                lang={meta.code}
                dir={meta.dir}
                aria-pressed={isSelected}
                onClick={() => handleSelect(code)}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'border-[#E9A13B] bg-[#3E2050] text-[#FFF1DC]'
                    : 'border-[#FFF1DC]/15 bg-[#2A1436]/75 text-[#FFF1DC]/88 hover:border-[#FFF1DC]/35 hover:bg-[#341A42]'
                }`}
              >
                <span className="truncate">{meta.nativeName}</span>
                {isSelected && (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#E9A13B]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* وضع التذييل: أزرار مدمجة أنيقة قابلة للوصول السريع */
  if (variant === 'footer') {
    return (
      <div className="space-y-2.5" role="group" aria-label={labelText}>
        <div className="flex items-center gap-2 text-xs font-bold text-[#E9A13B]">
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{menuHeading}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SUPPORTED_LANGS.map((code) => {
            const meta = LANG_META[code];
            const isSelected = code === lang;
            return (
              <button
                key={code}
                type="button"
                lang={meta.code}
                dir={meta.dir}
                aria-pressed={isSelected}
                onClick={() => handleSelect(code)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-[#E9A13B] bg-[#3E2050] text-[#FFF1DC]'
                    : 'border-[#FFF1DC]/15 bg-[#2A1436]/70 text-[#FFF1DC]/82 hover:border-[#E9A13B]/55 hover:text-[#FFF1DC]'
                }`}
              >
                {meta.nativeName}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* وضع الترويسة: قائمة منسدلة خفيفة وأنيقة */
  const triggerStyles =
    tone === 'dark'
      ? 'border-[#FFF1DC]/22 bg-[#2A1436]/80 text-[#FFF1DC] hover:border-[#E9A13B]/65 hover:bg-[#341A42]'
      : 'border-[#E3CCB5] bg-[#FFF3E2] text-[#22102B] hover:border-[#B64324]/50';

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={`${labelText}: ${currentMeta.nativeName}`}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 text-xs font-bold transition-colors sm:px-3 sm:text-[13px] ${triggerStyles}`}
      >
        <Globe
          className={`h-3.5 w-3.5 shrink-0 ${tone === 'dark' ? 'text-[#E9A13B]' : 'text-[#A23D20]'}`}
          aria-hidden="true"
        />
        <span className="hidden sm:inline">{currentMeta.nativeName}</span>
        <span className="sm:hidden" dir="ltr">
          {currentMeta.shortLabel}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={menuHeading}
          className="absolute end-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-[#FFF1DC]/18 bg-[#22102B] p-1.5 shadow-[0_18px_42px_-16px_rgba(17,7,23,0.65)]"
        >
          {SUPPORTED_LANGS.map((code, idx) => {
            const meta = LANG_META[code];
            const isSelected = code === lang;
            return (
              <li key={code} role="option" aria-selected={isSelected}>
                <button
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  lang={meta.code}
                  dir={meta.dir}
                  onClick={() => handleSelect(code)}
                  onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-start text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#3E2050] text-[#FFF1DC]'
                      : 'text-[#FFF1DC]/88 hover:bg-[#341A42] hover:text-[#FFF1DC]'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span
                      dir="ltr"
                      className="inline-flex w-6 shrink-0 items-center justify-center rounded border border-[#FFF1DC]/15 bg-[#1B0C23]/70 py-0.5 text-[10px] font-bold text-[#E9A13B]"
                    >
                      {meta.shortLabel}
                    </span>
                    <span className="truncate">{meta.nativeName}</span>
                  </span>
                  {isSelected && (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#E9A13B]" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

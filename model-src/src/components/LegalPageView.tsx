import { ArrowLeft, ArrowRight, FileText, MessageCircle, ShieldCheck } from 'lucide-react';
import { AppPageView, CONTACT_INFO, buildWhatsAppUrl } from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';

interface LegalPageViewProps {
  docId: 'privacy' | 'disclaimer';
  onBackHome: () => void;
  onSwitchDoc: (page: AppPageView) => void;
}

/**
 * صفحة قانونية مستقلة مترجمة للغات السبع (سياسة الخصوصية / إخلاء المسؤولية).
 */
export function LegalPageView({
  docId,
  onBackHome,
  onSwitchDoc,
}: LegalPageViewProps) {
  const { dict } = useI18n();
  if (!dict) return null;

  const l = dict.legal;
  const doc = l[docId];
  const otherId: 'privacy' | 'disclaimer' = docId === 'privacy' ? 'disclaimer' : 'privacy';
  const otherDoc = l[otherId];
  const Icon = docId === 'privacy' ? ShieldCheck : FileText;

  return (
    <article
      className="min-h-[70vh] bg-[#FBECE0] py-16 lg:py-24"
      aria-labelledby="legal-page-title"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3CCB5] pb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E3CCB5] bg-[#FFF3E2] px-4 py-2.5 font-display text-xs font-extrabold text-[#22102B] shadow-sm transition-colors hover:border-[#22102B]/40"
          >
            <ArrowRight className="h-4 w-4 ltr:-scale-x-100" aria-hidden="true" />
            <span>{l.backHome}</span>
          </button>

          <button
            type="button"
            onClick={() => onSwitchDoc(otherId)}
            className="inline-flex min-h-[44px] items-center gap-1.5 px-2 font-display text-xs font-bold text-[#A23D20] underline-offset-4 hover:underline"
          >
            <span>
              {l.switchPrefix} {otherDoc.title}
            </span>
            <ArrowLeft className="h-3.5 w-3.5 ltr:-scale-x-100" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10">
          <div className="flex items-center gap-3 text-[#A23D20]">
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span className="font-display text-xs font-bold">
              {dict.meta.siteName} · {l.lastUpdatedLabel} {doc.lastUpdated}
            </span>
          </div>

          <h1
            id="legal-page-title"
            className="mt-3 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl lg:text-5xl"
          >
            {doc.title}
          </h1>
          <p className="mt-3 text-base font-medium text-[#634E65]">{doc.subtitle}</p>
          <p className="mt-6 max-w-[66ch] text-base leading-[1.9] text-[#4A374C]">{doc.intro}</p>
        </div>

        <div className="mt-12 space-y-8 rounded-3xl border border-[#E3CCB5] bg-[#FFF3E2] p-7 shadow-[0_10px_24px_-16px_rgba(34,16,43,0.1)] sm:p-10">
          {doc.sections.map((section) => (
            <section
              key={section.heading}
              className="border-b border-[#E3CCB5] pb-7 last:border-b-0 last:pb-0"
            >
              <h2 className="font-display text-xl font-black text-[#22102B]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-[1.92] text-[#4A374C] sm:text-[0.96rem]">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2.5 text-sm leading-[1.85] text-[#2B1B2E]">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B64324]"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#22102B] p-7 text-[#FFF1DC] sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-black">
              {l.questionHeadingPrefix.replace('{title}', doc.title)}
            </p>
            <p className="mt-1 text-xs text-[#FFF1DC]/75">
              {l.contactLinePrefix} <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
              {CONTACT_INFO.email ? ` · ${CONTACT_INFO.email}` : ''}
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(l.whatsappTemplate.replace('{title}', doc.title))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-2xl bg-[#B64324] px-5 py-3 font-display text-xs font-extrabold text-[#FFF1DC] transition-colors hover:bg-[#9A371B]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{l.whatsappCta}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

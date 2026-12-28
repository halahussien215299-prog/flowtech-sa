import { useState } from 'react';
import { ArrowUpLeft, ChevronDown, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

interface SustainabilityAndFaqSectionProps {
  onJumpToNode: (nodeId: string) => void;
}

/**
 * الجودة والاستدامة + الأسئلة الشائعة + CTA ختامي مترجم للغات السبع.
 */
export function SustainabilityAndFaqSection({
  onJumpToNode,
}: SustainabilityAndFaqSectionProps) {
  const { dict } = useI18n();
  const [openId, setOpenId] = useState<string>(() => dict?.faq.items[0]?.id ?? 'faq-1');

  if (!dict) return null;
  const sus = dict.sustainability;
  const faq = dict.faq;
  const cta = dict.closingCta;

  return (
    <>
      <section
        id="sustainability"
        className="border-b border-[#E3CCB5] bg-[linear-gradient(155deg,#22102B_0%,#1B0C23_100%)] py-24 text-[#FFF1DC] lg:py-32"
        aria-labelledby="sustainability-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span
                  className="inline-block h-[2px] w-8 rounded-full bg-[#E9A13B]"
                  aria-hidden="true"
                />
                <p className="font-display text-sm font-bold text-[#E9A13B]">{sus.eyebrow}</p>
              </div>
              <h2
                id="sustainability-heading"
                className="mt-3 font-display text-3xl font-black tracking-tight text-[#FFF1DC] sm:text-4xl lg:text-[2.65rem]"
              >
                {sus.title}
              </h2>
              <p className="mt-4 max-w-[60ch] text-sm leading-[1.88] text-[#FFF1DC]/80 sm:text-base">
                {sus.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {sus.pillars.map((pillar, idx) => (
              <Reveal key={pillar.index} delayMs={idx * 75}>
                <div className="flow-hover-lift flex h-full flex-col justify-between rounded-3xl border border-[#FFF1DC]/14 bg-[#341A42]/90 p-8 hover:border-[#C7512F]/70">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#FFF1DC]/70">
                      <span className="font-display text-2xl font-black tabular-nums text-[#E9A13B]">
                        {pillar.index}
                      </span>
                      <span className="font-display font-bold">{pillar.owner}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-black text-[#FFF1DC]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.88] text-[#FFF1DC]/80">
                      {pillar.description}
                    </p>
                  </div>

                  <p className="mt-7 border-t border-[#FFF1DC]/12 pt-4 text-xs leading-6 text-[#FFF1DC]/85">
                    <span className="font-display font-bold text-[#E9A13B]">
                      {sus.outcomeLabel}{' '}
                    </span>
                    {pillar.outcome}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="border-b border-[#E3CCB5] bg-[#FBECE0] py-24 lg:py-32"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p className="font-display text-sm font-bold text-[#A23D20]">{faq.eyebrow}</p>
              <h2
                id="faq-heading"
                className="mt-3 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl"
              >
                {faq.heading}
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-12 divide-y divide-[#E3CCB5] overflow-hidden rounded-3xl border border-[#E3CCB5] bg-[#FFF3E2] shadow-[0_12px_28px_-18px_rgba(34,16,43,0.1)]">
              {faq.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? '' : item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-7 py-5 text-start transition-colors hover:bg-[#FFF1DC]"
                      >
                        <span className="font-display text-base font-extrabold text-[#22102B] sm:text-[1.06rem]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#A23D20] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="max-w-[68ch] px-7 pb-6 text-sm leading-[1.9] text-[#4A374C]"
                      >
                        <p>{item.answer}</p>
                        <p className="mt-2.5 text-xs text-[#634E65]">
                          {faq.scopeLabel} {item.relatedCompany}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#FBE7D3]/65 py-20 lg:py-24" aria-labelledby="closing-cta-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flow-frame-luxury overflow-hidden rounded-[2.25rem] bg-[linear-gradient(125deg,#22102B_0%,#341A42_58%,#C7512F_100%)] p-10 text-[#FFF1DC] sm:p-14 lg:flex lg:items-center lg:justify-between lg:gap-12">
              <div className="max-w-2xl">
                <p className="font-display text-xs font-bold text-[#E9A13B]">{cta.eyebrow}</p>
                <h2
                  id="closing-cta-heading"
                  className="mt-3 font-display text-3xl font-black leading-[1.25] sm:text-4xl"
                >
                  {cta.heading}
                </h2>
                <p className="mt-4 max-w-[54ch] text-sm leading-[1.85] text-[#FFF1DC]/85 sm:text-base">
                  {cta.body}
                </p>
              </div>

              <div className="mt-8 flex shrink-0 flex-wrap items-center gap-3.5 lg:mt-0">
                <a
                  href={buildWhatsAppUrl(dict.contact.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flow-hover-lift inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#FFF1DC] px-7 py-3.5 font-display text-sm font-black text-[#22102B] shadow-md hover:bg-[#FFF3E2]"
                >
                  <MessageCircle className="h-4 w-4 text-[#A23D20]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {cta.whatsappPrefix} <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => onJumpToNode('flow-root')}
                  className="flow-hover-lift inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-2xl border border-[#FFF1DC]/35 bg-[#22102B]/80 px-6 py-3.5 font-display text-sm font-extrabold text-[#FFF1DC] hover:bg-[#FFF1DC]/15"
                >
                  <span>{cta.backToTree}</span>
                  <ArrowUpLeft className="h-4 w-4 ltr:-scale-x-100" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

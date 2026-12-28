import { ArrowUpLeft } from 'lucide-react';
import { SEO_CONTENT_PLAN, SHOWCASE_MODELS } from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SafeMedia } from './SafeMedia';

interface ShowcaseAndInsightsSectionProps {
  onJumpToNode: (nodeId: string) => void;
}

/**
 * معرض نماذج القدرات التوضيحية + دليل الرؤى وSEO مترجمان للغات السبع.
 */
export function ShowcaseAndInsightsSection({
  onJumpToNode,
}: ShowcaseAndInsightsSectionProps) {
  const { dict } = useI18n();
  if (!dict) return null;

  const sc = dict.showcase;
  const sp = dict.seoPlan;

  return (
    <>
      <section
        id="insights"
        className="border-b border-[#CFE0DE] bg-[#E9F2F1] py-24 lg:py-32"
        aria-labelledby="showcase-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span
                    className="flow-gradient-bar inline-block h-[2px] w-8 rounded-full"
                    aria-hidden="true"
                  />
                  <p className="font-display text-sm font-bold text-[#A23D20]">{sc.eyebrow}</p>
                </div>
                <h2
                  id="showcase-heading"
                  className="mt-3 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl lg:text-[2.5rem]"
                >
                  {sc.heading}
                </h2>
                <p className="mt-4 max-w-[40ch] text-xs leading-7 text-[#634E65] sm:text-sm">
                  {sc.note}
                </p>
              </Reveal>
            </div>

            <div className="grid gap-7 md:grid-cols-2 lg:col-span-8">
              {SHOWCASE_MODELS.map((model, idx) => {
                const loc = sc.models.find((m) => m.id === model.id);
                return (
                  <Reveal key={model.id} delayMs={idx * 80}>
                    <article className="flow-card-luxury group flex h-full flex-col overflow-hidden rounded-[2rem]">
                      <div className="relative h-64 w-full overflow-hidden sm:h-72">
                        <SafeMedia
                          imageKey={model.imageKey}
                          reveal
                          className="h-full w-full"
                          imgClassName="flow-hover-zoom h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                        <div>
                          <p className="text-xs font-medium text-[#634E65]">
                            <span className="font-display font-bold text-[#A23D20]">
                              {loc?.label ?? model.label}
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span>{loc?.company ?? model.company}</span>
                          </p>
                          <h3 className="mt-2.5 font-display text-xl font-black text-[#22102B] sm:text-2xl">
                            {loc?.title ?? model.title}
                          </h3>
                          <p className="mt-3 text-sm leading-[1.85] text-[#4A374C]">
                            {loc?.description ?? model.description}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3CCB5] pt-4">
                          <p className="text-xs text-[#634E65]">
                            {(loc?.capabilities ?? model.capabilities).join(' · ')}
                          </p>
                          <button
                            type="button"
                            onClick={() => onJumpToNode(model.targetNodeId)}
                            className="inline-flex shrink-0 items-center gap-1.5 font-display text-xs font-extrabold text-[#22102B] transition-colors hover:text-[#A23D20]"
                          >
                            <span>{sc.viewInTree}</span>
                            <ArrowUpLeft className="h-3.5 w-3.5 ltr:-scale-x-100" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="seo-plan"
        className="border-b border-[#E3CCB5] bg-[#FFF1DC] py-24 lg:py-32"
        aria-labelledby="seo-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span
                  className="flow-gradient-bar inline-block h-[2px] w-8 rounded-full"
                  aria-hidden="true"
                />
                <p className="font-display text-sm font-bold text-[#A23D20]">{sp.eyebrow}</p>
              </div>
              <h2
                id="seo-heading"
                className="mt-3 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl lg:text-[2.65rem]"
              >
                {sp.heading}
              </h2>
              <p className="mt-4 max-w-[60ch] text-sm leading-[1.88] text-[#4A374C] sm:text-base">
                {sp.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="mt-8 border-y border-[#E3CCB5] py-5 text-xs leading-8 text-[#4A374C] sm:text-sm">
            <span className="font-display font-extrabold text-[#22102B]">{sp.keywordsLabel} </span>
            {sp.keywords.join(' · ')}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SEO_CONTENT_PLAN.map((structItem, idx) => {
              const loc = sp.items[idx];
              return (
                <Reveal key={structItem.keyword} delayMs={idx * 35}>
                  <button
                    type="button"
                    onClick={() => onJumpToNode(structItem.targetNodeId)}
                    className="flow-card-luxury group flex h-full w-full flex-col justify-between rounded-3xl p-6 text-start hover:border-[#C7512F]/55"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#634E65]">
                        <span>{loc?.owner ?? structItem.owner}</span>
                        <ArrowUpLeft
                          className="h-3.5 w-3.5 text-[#634E65] transition-colors group-hover:text-[#C7512F] ltr:-scale-x-100"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-3 font-display text-lg font-black leading-snug text-[#22102B] transition-colors group-hover:text-[#C7512F]">
                        {loc?.keyword ?? structItem.keyword}
                      </h3>
                      <p className="mt-2.5 text-xs leading-[1.8] text-[#4A374C]">
                        {loc?.contentAngle ?? structItem.contentAngle}
                      </p>
                    </div>

                    <p className="mt-5 border-t border-[#E3CCB5] pt-3.5 text-[11px] text-[#634E65]">
                      {loc?.intent ?? structItem.intent} · {loc?.targetSection ?? structItem.targetSection}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

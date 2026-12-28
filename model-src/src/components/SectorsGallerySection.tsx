import { ArrowUpLeft } from 'lucide-react';
import { SECTORS } from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SafeMedia } from './SafeMedia';

interface SectorsGallerySectionProps {
  onJumpToNode: (nodeId: string) => void;
}

/**
 * قسم القطاعات وأسلوب الحياة مترجم للغات السبع.
 */
export function SectorsGallerySection({ onJumpToNode }: SectorsGallerySectionProps) {
  const { dict } = useI18n();
  if (!dict) return null;
  const s = dict.sectors;

  return (
    <section
      id="sectors"
      className="border-b border-[#E3CCB5] bg-[#FBE7D3] py-24 lg:py-32"
      aria-labelledby="sectors-heading"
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
                <p className="font-display text-sm font-bold text-[#A23D20]">{s.eyebrow}</p>
              </div>
              <h2
                id="sectors-heading"
                className="mt-3 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl lg:text-[2.65rem]"
              >
                {s.heading}
              </h2>
            </div>
            <p className="text-xs font-medium text-[#634E65]">{s.summaryLine}</p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SECTORS.map((sector, idx) => {
            const loc = s.items.find((x) => x.id === sector.id);
            const isHeroSector = idx < 2;
            return (
              <Reveal
                key={sector.id}
                delayMs={idx * 60}
                className={isHeroSector ? 'lg:col-span-3' : 'lg:col-span-2'}
              >
                <button
                  type="button"
                  onClick={() => onJumpToNode(sector.targetNodeId)}
                  className={`flow-hover-lift group relative flex w-full flex-col justify-end overflow-hidden rounded-[1.75rem] bg-[#22102B] text-start shadow-[0_12px_26px_-18px_rgba(34,16,43,0.28)] ${
                    isHeroSector ? 'h-[360px] sm:h-[400px]' : 'h-[340px]'
                  }`}
                >
                  <SafeMedia
                    imageKey={sector.imageKey}
                    reveal
                    className="absolute inset-0 h-full w-full"
                    imgClassName="flow-hover-zoom h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#22102B]/94 via-[#22102B]/46 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-black text-[#FFF1DC]">
                        {loc?.title ?? sector.title}
                      </h3>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FFF1DC]/30 bg-[#170A1F]/70 text-[#FFF1DC] transition-colors group-hover:border-[#C7512F] group-hover:bg-[#B64324]">
                        <ArrowUpLeft className="h-4 w-4 ltr:-scale-x-100" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="mt-2 max-w-[44ch] text-xs leading-6 text-[#FFF1DC]/85 sm:text-[0.82rem]">
                      {loc?.summary ?? sector.summary}
                    </p>

                    <div className="mt-4 space-y-1 border-t border-[#FFF1DC]/15 pt-3 text-[11px] leading-5 text-[#FFF1DC]/80">
                      <p>
                        <span className="font-display font-bold text-[#E9A13B]">
                          {s.techLabel}{' '}
                        </span>
                        {loc?.techFocus ?? sector.techFocus}
                      </p>
                      <p>
                        <span className="font-display font-bold text-[#FFF1DC]">
                          {s.designLabel}{' '}
                        </span>
                        {loc?.designFocus ?? sector.designFocus}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

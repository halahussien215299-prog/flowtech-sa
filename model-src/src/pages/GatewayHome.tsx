import { ArrowUpLeft } from 'lucide-react';
import { AppPageView } from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { Reveal } from '../components/Reveal';
import { SafeMedia } from '../components/SafeMedia';

interface GatewayHomeProps {
  onNavigateRoute: (page: AppPageView) => void;
}

/**
 * البوابة الرئيسية (/) مترجمة للغات السبع — تختار بين /flow-tech و /flow-design.
 */
export function GatewayHome({ onNavigateRoute }: GatewayHomeProps) {
  const { dict } = useI18n();
  if (!dict) return null;
  const g = dict.gateway;

  return (
    <section
      aria-labelledby="gateway-heading"
      className="bg-[#FBECE0] pb-20 pt-10 lg:pb-28 lg:pt-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span
              className="flow-gradient-bar inline-block h-[2px] w-10 rounded-full"
              aria-hidden="true"
            />
            <p className="font-display text-sm font-bold text-[#A23D20]">{g.eyebrow}</p>
          </div>

          <h1
            id="gateway-heading"
            className="font-display text-3xl font-black leading-[1.2] tracking-tight text-[#22102B] sm:text-5xl lg:text-[3.35rem]"
          >
            {g.heading}
          </h1>

          <p className="mt-4 max-w-[58ch] text-base leading-[1.85] text-[#4A374C] sm:text-lg">
            {g.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch">
          <Reveal>
            <a
              href="/flow-tech"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('tech');
              }}
              className="flow-card-luxury group flex h-full flex-col overflow-hidden rounded-[2rem] border-[#0E7C7B]/25 bg-[#EDF4EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7C7B]"
            >
              <div className="relative h-64 w-full overflow-hidden sm:h-72 lg:h-80">
                <SafeMedia
                  imageKey="techEngineer"
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full"
                  imgClassName="flow-hover-zoom h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#170A1F]/90 via-[#170A1F]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-7 text-[#FFF1DC]">
                  <p className="font-display text-xs font-bold text-[#7AD3CE]" dir="ltr">
                    Flow Tech · /flow-tech
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-black sm:text-4xl">
                    {dict.header.brandTech}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#FFF1DC]/90">{g.techSlogan}</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <p className="text-sm leading-[1.85] text-[#4A374C]">{g.techDesc}</p>
                  <p className="mt-4 text-xs font-medium text-[#634E65]">{g.techMeta}</p>
                </div>

                <span className="mt-7 inline-flex min-h-[48px] w-fit items-center gap-2 rounded-2xl bg-[#0E7C7B] px-6 py-3 font-display text-sm font-extrabold text-[#FFF1DC] transition-colors group-hover:bg-[#0B6A69]">
                  <span>{g.techEnter}</span>
                  <ArrowUpLeft className="h-4 w-4 ltr:-scale-x-100" aria-hidden="true" />
                </span>
              </div>
            </a>
          </Reveal>

          <Reveal delayMs={90}>
            <a
              href="/flow-design"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('design');
              }}
              className="flow-card-luxury group flex h-full flex-col overflow-hidden rounded-[2rem] border-[#B64324]/25 bg-[#FFF3E2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B64324]"
            >
              <div className="relative h-64 w-full overflow-hidden sm:h-72 lg:h-80">
                <SafeMedia
                  imageKey="renderGarden"
                  loading="eager"
                  fetchPriority="auto"
                  className="h-full w-full"
                  imgClassName="flow-hover-zoom h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#22102B]/90 via-[#22102B]/32 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-7 text-[#FFF1DC]">
                  <p className="font-display text-xs font-bold text-[#E9A13B]" dir="ltr">
                    Flow Design · /flow-design
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-black sm:text-4xl">
                    {dict.header.brandDesign}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#FFF1DC]/90">{g.designSlogan}</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <p className="text-sm leading-[1.85] text-[#4A374C]">{g.designDesc}</p>
                  <p className="mt-4 text-xs font-medium text-[#634E65]">{g.designMeta}</p>
                </div>

                <span className="mt-7 inline-flex min-h-[48px] w-fit items-center gap-2 rounded-2xl bg-[#B64324] px-6 py-3 font-display text-sm font-extrabold text-[#FFF1DC] transition-colors group-hover:bg-[#9A371B]">
                  <span>{g.designEnter}</span>
                  <ArrowUpLeft className="h-4 w-4 ltr:-scale-x-100" aria-hidden="true" />
                </span>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

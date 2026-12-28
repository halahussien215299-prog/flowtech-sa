import { ArrowUpLeft, MessageCircle } from 'lucide-react';
import { COMPANIES, buildWhatsAppUrl } from '../data/flowData';
import { Reveal } from './Reveal';
import { SafeMedia } from './SafeMedia';

interface WorldsSectionProps {
  onJumpToNode: (nodeId: string) => void;
}

/**
 * قسم «عوالم فلو» — بطاقات بصرية كبيرة بمستوى مواقع كبار المطورين
 * لكل من فلو تك (Flow Tech) وفلو ديزاين (Flow Design)
 */
export function WorldsSection({ onJumpToNode }: WorldsSectionProps) {
  return (
    <section
      id="worlds"
      className="border-b border-[#E3CCB5] bg-[#FBECE0] py-24 lg:py-32"
      aria-labelledby="worlds-heading"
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
                <p className="font-display text-sm font-bold text-[#A23D20]">
                  شركتان متكاملتان · هوية واحدة
                </p>
              </div>
              <h2
                id="worlds-heading"
                className="mt-3 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl lg:text-[2.75rem]"
              >
                عوالم فلو
              </h2>
            </div>
            <p className="max-w-[46ch] text-sm leading-[1.85] text-[#4A374C]">
              اختر المسار الذي يخدم مشروعك اليوم، أو اجمع بين التصميم القابل للصيانة والتشغيل طويل الأمد في عقد متناغم واحد.
            </p>
          </div>
        </Reveal>

        {/* البطاقتان البصريتان الكبيرتان */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {COMPANIES.map((company, idx) => {
            const isDesign = company.id === 'design';
            return (
              <Reveal key={company.id} delayMs={idx * 90}>
                <article className="flow-card-luxury group flex h-full flex-col overflow-hidden rounded-[2rem]">
                  {/* الصورة الكبيرة */}
                  <div className="relative h-72 w-full overflow-hidden sm:h-80 lg:h-[340px]">
                    <SafeMedia
                      imageKey={company.imageKey}
                      reveal
                      className="h-full w-full"
                      imgClassName="flow-hover-zoom h-full w-full object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#22102B]/85 via-[#22102B]/25 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-7 text-[#FFF1DC]">
                      <p
                        className={`text-xs font-bold ${
                          isDesign ? 'text-[#E9A13B]' : 'text-[#7AD3CE]'
                        }`}
                      >
                        {company.nameEn} · {company.handle}
                      </p>
                      <h3 className="mt-1 font-display text-3xl font-black">
                        {company.nameAr}
                      </h3>
                      <p className="mt-1 font-display text-sm font-bold text-[#FFF1DC]/90">
                        «{company.slogan}»
                      </p>
                    </div>
                  </div>

                  {/* التفاصيل والخدمات */}
                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                    <div>
                      <p className="text-sm leading-[1.85] text-[#4A374C]">
                        {company.shortDesc}
                      </p>

                      <div className="mt-6 divide-y divide-[#E3CCB5] border-y border-[#E3CCB5]">
                        {company.services.map((service) => (
                          <button
                            key={service.title}
                            type="button"
                            onClick={() => onJumpToNode(service.targetNodeId)}
                            className={`flex min-h-[48px] w-full items-center justify-between gap-4 py-3.5 text-right transition-colors ${
                              isDesign ? 'hover:text-[#A23D20]' : 'hover:text-[#0A6160]'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`font-display text-xs font-black tabular-nums ${
                                  isDesign ? 'text-[#A23D20]' : 'text-[#0A6160]'
                                }`}
                              >
                                {service.index}
                              </span>
                              <span className="font-display text-sm font-extrabold text-[#22102B]">
                                {service.title}
                              </span>
                            </div>
                            <ArrowUpLeft className="h-4 w-4 shrink-0 text-[#634E65]" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(company.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flow-hover-lift inline-flex min-h-[48px] items-center gap-2 rounded-2xl px-6 py-3.5 font-display text-sm font-extrabold text-[#FFF1DC] shadow-sm ${
                          isDesign
                            ? 'bg-[#B64324] hover:bg-[#9A371B]'
                            : 'bg-[#0E7C7B] hover:bg-[#0B6A69]'
                        }`}
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{company.ctaLabel}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onJumpToNode(company.nodeId)}
                        className={`min-h-[48px] rounded-2xl border border-[#E3CCB5] bg-[#FFF1DC] px-5 py-3.5 font-display text-xs font-extrabold text-[#22102B] transition-colors ${
                          isDesign ? 'hover:border-[#C7512F]' : 'hover:border-[#0E7C7B]'
                        }`}
                      >
                        عرض داخل الشجرة
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

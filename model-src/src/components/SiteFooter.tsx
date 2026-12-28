import { ArrowUpLeft, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  AppPageView,
  CONTACT_INFO,
  SOCIAL_ACCOUNTS,
  buildWhatsAppUrl,
} from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ShareBar } from './ShareBar';
import { SocialIcon } from './SocialIcons';

interface SiteFooterProps {
  currentPage: AppPageView;
  onNavigateRoute: (page: AppPageView, hash?: string) => void;
}

/**
 * تذييل موحّد لكل مسار مستقل ولكل لغة (RTL/LTR):
 * يتضمن مبدّل اللغات السبع ويبقي روابط الخصوصية وإخلاء المسؤولية ظاهرة وبعيدة عن زر الواتساب العائم.
 */
export function SiteFooter({ currentPage, onNavigateRoute }: SiteFooterProps) {
  const { dict } = useI18n();
  if (!dict) return null;

  const isTech = currentPage === 'tech';
  const isDesign = currentPage === 'design';
  const f = dict.footer;

  const brandTitle = isTech ? f.brandTech : isDesign ? f.brandDesign : f.brandGateway;
  const brandSlogan = isTech ? f.sloganTech : isDesign ? f.sloganDesign : f.sloganGateway;

  const accentText = isTech ? 'text-[#7AD3CE]' : 'text-[#E9A13B]';
  const ctaBg = isTech
    ? 'bg-[#0E7C7B] hover:bg-[#0B6A69]'
    : 'bg-[#B64324] hover:bg-[#9A371B]';

  const visibleSocialGroups = isTech
    ? SOCIAL_ACCOUNTS.filter((g) => g.company === 'tech')
    : isDesign
    ? SOCIAL_ACCOUNTS.filter((g) => g.company === 'design')
    : SOCIAL_ACCOUNTS;

  const sisterInfo = isTech
    ? { label: f.sisterToDesign, page: 'design' as AppPageView, href: '/flow-design' }
    : isDesign
    ? { label: f.sisterToTech, page: 'tech' as AppPageView, href: '/flow-tech' }
    : null;

  const quickLinks = isTech
    ? [
        { label: dict.header.techNav.services, hash: '#services' },
        { label: dict.header.techNav.workflow, hash: '#workflow' },
        { label: dict.header.techNav.portfolio, hash: '#portfolio' },
        { label: dict.header.techNav.sectors, hash: '#sectors' },
        { label: dict.header.techNav.assistant, hash: '#assistant' },
      ]
    : isDesign
    ? [
        { label: dict.header.designNav.products, hash: '#products' },
        { label: dict.header.designNav.services, hash: '#design-services' },
        { label: dict.header.designNav.tree, hash: '#tree' },
        { label: dict.header.designNav.insights, hash: '#insights' },
        { label: dict.header.designNav.assistant, hash: '#assistant' },
      ]
    : [];

  return (
    <footer className="bg-[#170A1F] pb-28 pt-16 text-[#FFF1DC] sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* التعريف بالشركة */}
          <div className="lg:col-span-4">
            <a
              href={isTech ? '/flow-tech' : isDesign ? '/flow-design' : '/'}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute(isTech ? 'tech' : isDesign ? 'design' : 'gateway');
              }}
              className="font-display text-2xl font-black text-[#FFF1DC] hover:opacity-85 sm:text-3xl"
            >
              {brandTitle}
            </a>
            <p className={`mt-2 font-display text-sm font-bold ${accentText}`}>
              {brandSlogan}
            </p>
            <p className="mt-4 max-w-[42ch] text-sm leading-[1.85] text-[#FFF1DC]/80">
              {f.brandBlurb}
            </p>
          </div>

          {/* روابط الموقع */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-extrabold text-[#FFF1DC]">
              {f.quickNavHeading}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#FFF1DC]/80">
              {quickLinks.map((link) => (
                <li key={link.hash}>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute(currentPage, link.hash)}
                    className="min-h-[36px] text-start transition-colors hover:text-[#E9A13B]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              {sisterInfo && (
                <li>
                  <a
                    href={sisterInfo.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute(sisterInfo.page);
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 font-display font-bold text-[#E9A13B] transition-opacity hover:opacity-85"
                  >
                    <span>{sisterInfo.label}</span>
                    <ArrowUpLeft className="h-3.5 w-3.5 ltr:-scale-x-100" aria-hidden="true" />
                  </a>
                </li>
              )}
              {!isTech && (
                <li>
                  <a
                    href="/flow-tech"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('tech');
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[#7AD3CE]"
                  >
                    <span>{f.techSiteLink}</span>
                  </a>
                </li>
              )}
              {!isDesign && (
                <li>
                  <a
                    href="/flow-design"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('design');
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[#E9A13B]"
                  >
                    <span>{f.designSiteLink}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('gateway');
                  }}
                  className="inline-flex min-h-[36px] items-center text-[#FFF1DC]/70 transition-colors hover:text-[#FFF1DC]"
                >
                  {f.gatewayLink}
                </a>
              </li>
            </ul>
          </div>

          {/* بيانات التواصل المعتمدة فقط */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-extrabold text-[#FFF1DC]">
              {f.contactHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FFF1DC]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E9A13B]" aria-hidden="true" />
                <span>{dict.contact.locationLine}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E9A13B]" aria-hidden="true" />
                <a
                  href={`tel:${CONTACT_INFO.phoneIntl}`}
                  dir="ltr"
                  className="inline-flex min-h-[36px] items-center tabular-nums hover:text-[#E9A13B]"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              {dict.contact.emergencyNote && (
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#E9A13B]" aria-hidden="true" />
                  <span className="text-xs leading-6">{dict.contact.emergencyNote}</span>
                </li>
              )}
            </ul>

            <a
              href={buildWhatsAppUrl(isDesign ? f.whatsappDesignMsg : f.whatsappTechMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-5 py-2.5 font-display text-xs font-extrabold text-[#FFF1DC] transition-colors ${ctaBg}`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                {f.whatsappPrefix} <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
              </span>
            </a>
          </div>
        </div>

        {/* روابط التواصل الاجتماعي */}
        <div
          id="follow-us"
          className="mt-12 border-t border-[#FFF1DC]/12 pt-10"
          aria-labelledby="footer-social-heading"
        >
          <h3 id="footer-social-heading" className="font-display text-base font-black text-[#FFF1DC]">
            {f.socialHeading}
          </h3>
          <div
            className={`mt-5 grid gap-5 ${
              visibleSocialGroups.length > 1 ? 'lg:grid-cols-2' : 'max-w-2xl'
            }`}
          >
            {visibleSocialGroups.map((group) => {
              const groupTitle = group.company === 'tech' ? f.brandTech : f.brandDesign;
              return (
                <div
                  key={group.company}
                  className="rounded-2xl border border-[#FFF1DC]/12 bg-[#22102B]/80 p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#FFF1DC]/10 pb-3">
                    <span
                      className={`font-display text-base font-black ${
                        group.company === 'design' ? 'text-[#E9A13B]' : 'text-[#7AD3CE]'
                      }`}
                    >
                      {groupTitle}
                    </span>
                    <span dir="ltr" className="font-display text-xs font-bold text-[#FFF1DC]/80">
                      {group.handle}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {group.links.map((item) => {
                      const platformName = f.socialPlatformNames[item.platform] ?? item.name;
                      const ariaText =
                        item.status === 'coming_soon' || !item.url
                          ? f.socialAriaComingSoon
                              .replace('{platform}', platformName)
                              .replace('{company}', groupTitle)
                          : item.platform === 'whatsapp'
                          ? f.socialAriaWhatsapp
                              .replace('{company}', groupTitle)
                              .replace('{phone}', CONTACT_INFO.phoneDisplay)
                          : f.socialAriaFollow
                              .replace('{platform}', platformName)
                              .replace('{company}', groupTitle)
                              .replace('{handle}', item.handleDisplay);

                      if (item.status === 'coming_soon' || !item.url) {
                        return (
                          <div
                            key={`${group.company}-${item.platform}`}
                            aria-label={ariaText}
                            className="flex min-h-[42px] items-center justify-between gap-2 rounded-xl border border-dashed border-[#FFF1DC]/15 bg-[#170A1F]/60 px-3 py-2 text-xs text-[#FFF1DC]/55"
                          >
                            <span className="inline-flex min-w-0 items-center gap-2">
                              <SocialIcon platform={item.platform} className="h-4 w-4 shrink-0" />
                              <span className="truncate font-display font-bold">{platformName}</span>
                            </span>
                            <span className="shrink-0 text-[10px] font-medium text-[#E9A13B]">
                              {f.comingSoon}
                            </span>
                          </div>
                        );
                      }

                      return (
                        <a
                          key={`${group.company}-${item.platform}`}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={ariaText}
                          className="flex min-h-[42px] items-center gap-2 rounded-xl border border-[#FFF1DC]/12 bg-[#341A42]/55 px-3 py-2 text-xs text-[#FFF1DC]/90 transition-colors hover:border-[#E9A13B]/60 hover:text-[#FFF1DC]"
                        >
                          <SocialIcon platform={item.platform} className="h-4 w-4 shrink-0" />
                          <span className="truncate font-display font-bold">{platformName}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* مبدّل اللغة + شريط المشاركة */}
        <div className="mt-9 grid gap-6 border-t border-[#FFF1DC]/10 pt-7 lg:grid-cols-2 lg:items-center">
          <LanguageSwitcher variant="footer" />
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="font-display text-sm font-extrabold text-[#FFF1DC]">{f.shareHeading}</p>
            <ShareBar />
          </div>
        </div>

        {/* الروابط القانونية (مساحة كافية بعيداً عن زر الواتساب العائم في RTL و LTR) */}
        <div className="mt-9 flex flex-col items-start gap-4 border-t border-[#FFF1DC]/10 pt-7 text-xs text-[#FFF1DC]/75 sm:pe-56">
          <nav aria-label={f.legalNavAria} className="flex flex-wrap items-center gap-4">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('privacy');
              }}
              className="inline-flex min-h-[44px] items-center font-display text-sm font-extrabold text-[#FFF1DC] underline decoration-[#E9A13B]/70 underline-offset-4 hover:text-[#E9A13B]"
            >
              {f.privacyLink}
            </a>
            <span aria-hidden="true" className="text-[#FFF1DC]/30">·</span>
            <a
              href="/disclaimer"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('disclaimer');
              }}
              className="inline-flex min-h-[44px] items-center font-display text-sm font-extrabold text-[#FFF1DC] underline decoration-[#E9A13B]/70 underline-offset-4 hover:text-[#E9A13B]"
            >
              {f.disclaimerLink}
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#FFF1DC]/65">
            <p>{f.copyright}</p>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <p>{f.disclaimerShort}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

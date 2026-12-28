import { useEffect, useState } from 'react';
import { ArrowUpLeft, Menu, MessageCircle, X } from 'lucide-react';
import {
  AppPageView,
  CONTACT_INFO,
  buildWhatsAppUrl,
} from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavLinkItem {
  label: string;
  href: string;
}

interface SiteHeaderProps {
  currentPage: AppPageView;
  onNavigateRoute: (page: AppPageView, hash?: string) => void;
  onMobileMenuChange?: (open: boolean) => void;
}

/**
 * ترويسة موحّدة تتكيّف مع هوية كل موقع مستقل وكل لغة (RTL/LTR):
 * تتضمن مبدّل اللغات السبع في سطح المكتب وقائمة الجوال دون ازدحام.
 */
export function SiteHeader({
  currentPage,
  onNavigateRoute,
  onMobileMenuChange,
}: SiteHeaderProps) {
  const { dict } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    onMobileMenuChange?.(mobileOpen);
    return () => {
      if (mobileOpen) onMobileMenuChange?.(false);
    };
  }, [mobileOpen, onMobileMenuChange]);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  if (!dict) return null;

  const isTech = currentPage === 'tech';
  const isDesign = currentPage === 'design';
  const h = dict.header;

  const brandLabel = isTech
    ? h.brandTech
    : isDesign
    ? h.brandDesign
    : h.brandGateway;

  const brandTarget: AppPageView = isTech ? 'tech' : isDesign ? 'design' : 'gateway';

  const navLinks: NavLinkItem[] = isTech
    ? [
        { label: h.techNav.services, href: '#services' },
        { label: h.techNav.workflow, href: '#workflow' },
        { label: h.techNav.portfolio, href: '#portfolio' },
        { label: h.techNav.sectors, href: '#sectors' },
        { label: h.techNav.assistant, href: '#assistant' },
      ]
    : isDesign
    ? [
        { label: h.designNav.products, href: '#products' },
        { label: h.designNav.services, href: '#design-services' },
        { label: h.designNav.tree, href: '#tree' },
        { label: h.designNav.insights, href: '#insights' },
        { label: h.designNav.assistant, href: '#assistant' },
      ]
    : [
        { label: h.gatewayNav.tech, href: '/flow-tech' },
        { label: h.gatewayNav.design, href: '/flow-design' },
        { label: h.gatewayNav.privacy, href: '/privacy' },
      ];

  const sisterRoute: { label: string; page: AppPageView } | null = isTech
    ? { label: h.sisterToDesign, page: 'design' }
    : isDesign
    ? { label: h.sisterToTech, page: 'tech' }
    : null;

  const ctaConfig = isTech
    ? {
        label: h.techCta,
        href: buildWhatsAppUrl(h.techCtaWhatsapp),
        bgClass: 'bg-[#0E7C7B] hover:bg-[#0B6A69]',
      }
    : isDesign
    ? {
        label: h.designCta,
        href: buildWhatsAppUrl(h.designCtaWhatsapp),
        bgClass: 'bg-[#B64324] hover:bg-[#9A371B]',
      }
    : {
        label: CONTACT_INFO.phoneDisplay,
        href: buildWhatsAppUrl(h.gatewayCtaWhatsapp),
        bgClass: 'flow-gradient-accent hover:opacity-95',
      };

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    if (href === '/flow-tech') {
      onNavigateRoute('tech');
    } else if (href === '/flow-design') {
      onNavigateRoute('design');
    } else if (href === '/privacy') {
      onNavigateRoute('privacy');
    } else if (href === '/disclaimer') {
      onNavigateRoute('disclaimer');
    } else if (href.startsWith('#')) {
      onNavigateRoute(currentPage, href);
    }
  };

  const activeHoverBorder = isTech ? 'hover:border-[#0E7C7B]' : 'hover:border-[#B64324]';
  const activeBorderColor = isTech ? 'border-[#0E7C7B]/35' : 'border-[#E3CCB5]';
  const sisterTextClass = isTech
    ? 'text-[#A23D20] hover:text-[#22102B]'
    : 'text-[#0A6160] hover:text-[#22102B]';

  return (
    <header
      className={`sticky top-0 z-50 border-b ${activeBorderColor} ${
        isTech ? 'bg-[#EDF4EE]/98' : 'bg-[#FFF3E2]/98'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* المنطقة 1: شعار نصي نظيف */}
        <a
          href={isTech ? '/flow-tech' : isDesign ? '/flow-design' : '/'}
          onClick={(e) => {
            e.preventDefault();
            onNavigateRoute(brandTarget);
          }}
          className="font-display shrink-0 whitespace-nowrap text-xl font-black tracking-tight text-[#22102B] transition-opacity hover:opacity-80 sm:text-2xl"
        >
          {brandLabel}
        </a>

        {/* المنطقة 2: روابط التنقل الرئيسية */}
        <nav
          aria-label={h.navAriaLabel}
          className="hidden items-center gap-4 text-[13px] font-medium text-[#4A374C] lg:flex xl:gap-5 xl:text-sm"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className={`shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:text-[#22102B] ${activeHoverBorder}`}
            >
              {link.label}
            </a>
          ))}

          {sisterRoute && (
            <a
              href={sisterRoute.page === 'design' ? '/flow-design' : '/flow-tech'}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute(sisterRoute.page);
              }}
              className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap border-s border-[#E3CCB5] ps-4 font-display text-xs font-extrabold transition-colors ${sisterTextClass}`}
            >
              <span>{sisterRoute.label}</span>
              <ArrowUpLeft className="h-3.5 w-3.5 ltr:-scale-x-100" aria-hidden="true" />
            </a>
          )}
        </nav>

        {/* المنطقة 3: مبدّل اللغة + زر واتساب + زر قائمة الجوال */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <LanguageSwitcher variant="header" tone="light" />

          <a
            href={ctaConfig.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flow-hover-lift hidden min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 font-display text-xs font-extrabold text-[#FFF1DC] sm:inline-flex xl:px-5 ${ctaConfig.bgClass}`}
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums" dir={currentPage === 'gateway' ? 'ltr' : undefined}>
              {ctaConfig.label}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? h.closeMenuAria : h.openMenuAria}
            aria-expanded={mobileOpen}
            aria-controls="site-mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E3CCB5] bg-[#FFF3E2] text-[#22102B] transition-colors hover:bg-[#FBE7D3] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* قائمة الجوال */}
      {mobileOpen && (
        <nav
          id="site-mobile-menu"
          aria-label={h.mobileMenuAriaLabel}
          className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-[#E3CCB5] bg-[#FFF1DC] px-4 py-5 lg:hidden"
        >
          <div className="space-y-2.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="flex min-h-[44px] items-center rounded-xl border border-[#E3CCB5] bg-[#FFF3E2] px-4 py-2.5 font-display text-sm font-bold text-[#22102B]"
              >
                {link.label}
              </a>
            ))}

            {sisterRoute && (
              <a
                href={sisterRoute.page === 'design' ? '/flow-design' : '/flow-tech'}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigateRoute(sisterRoute.page);
                }}
                className={`flex min-h-[44px] items-center justify-between rounded-xl border border-[#E3CCB5] bg-[#FBECE0] px-4 py-2.5 font-display text-sm font-extrabold ${sisterTextClass}`}
              >
                <span>{sisterRoute.label}</span>
                <ArrowUpLeft className="h-4 w-4 ltr:-scale-x-100" aria-hidden="true" />
              </a>
            )}

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigateRoute('gateway');
              }}
              className="flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2 text-xs font-bold text-[#634E65] underline-offset-4 hover:underline"
            >
              {h.gatewayPortalLink}
            </a>

            <div className="rounded-2xl border border-[#E3CCB5] bg-[#22102B] p-4">
              <LanguageSwitcher variant="mobile" onAfterSelect={() => setMobileOpen(false)} />
            </div>

            <a
              href={ctaConfig.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className={`mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 font-display text-sm font-extrabold text-[#FFF1DC] ${ctaConfig.bgClass}`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                {ctaConfig.label} · <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
              </span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

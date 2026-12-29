import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { FloatingWhatsAppCta } from './components/FloatingWhatsAppCta';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { AppPageView, CONTACT_INFO, ROUTE_META, SITE_URL } from './data/flowData';
import { LANG_META, SUPPORTED_LANGS } from './i18n/config';
import { useI18n } from './i18n/LanguageContext';

/* تقسيم كود لكل مسار (Code Splitting) حتى لا يحمّل زائر شركة شيفرة الشركة الأخرى */
import { GatewayHome } from './pages/GatewayHome';
const FlowTechPage = lazy(() =>
  import('./pages/FlowTechPage').then((m) => ({ default: m.FlowTechPage }))
);
const FlowDesignPage = lazy(() =>
  import('./pages/FlowDesignPage').then((m) => ({ default: m.FlowDesignPage }))
);
const LegalPageView = lazy(() =>
  import('./components/LegalPageView').then((m) => ({ default: m.LegalPageView }))
);

function RouteLoadingShell() {
  return <div aria-hidden="true" className="min-h-[1500px] sm:min-h-[1200px] w-full bg-[#FBECE0]" />;
}

function resolvePageFromLocation(): AppPageView {
  if (typeof window === 'undefined') return 'gateway';
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash;

  if (pathname === '/flow-tech') return 'tech';
  if (pathname === '/flow-design') return 'design';
  if (pathname === '/privacy' || hash === '#/privacy' || hash === '#privacy') return 'privacy';
  if (pathname === '/disclaimer' || hash === '#/disclaimer' || hash === '#disclaimer') {
    return 'disclaimer';
  }
  return 'gateway';
}

function runViewTransition(update: () => void) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };
  if (!prefersReduced && typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(() => {
      flushSync(update);
    });
  } else {
    update();
  }
}

function setMetaContent(selector: string, attrName: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

function syncAlternateLinks(routePath: string) {
  const cleanBase = SITE_URL.trim().replace(/\/+$/, '');
  const normalizedPath = routePath === '/' ? '/' : routePath;
  const makeHref = (langCode: string) =>
    cleanBase ? `${cleanBase}${normalizedPath}?lang=${langCode}` : `${normalizedPath}?lang=${langCode}`;

  document
    .querySelectorAll('link[rel="alternate"][data-flow-hreflang="true"]')
    .forEach((node) => node.remove());

  for (const code of SUPPORTED_LANGS) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = LANG_META[code].hreflang;
    link.href = makeHref(code);
    link.setAttribute('data-flow-hreflang', 'true');
    document.head.appendChild(link);
  }

  const xDefault = document.createElement('link');
  xDefault.rel = 'alternate';
  xDefault.hreflang = 'x-default';
  xDefault.href = makeHref('ar');
  xDefault.setAttribute('data-flow-hreflang', 'true');
  document.head.appendChild(xDefault);
}

/**
 * التطبيق الرئيسي: بوابة اختيار (/) وموقعان مستقلان (/flow-tech و /flow-design)
 * إضافةً إلى صفحتي الخصوصية (/privacy) وإخلاء المسؤولية (/disclaimer)
 * بدعم كامل للغات السبع مع تقسيم كود لكل مسار وكل لغة.
 */
export default function App() {
  const { lang, ogLocale, dict } = useI18n();
  const [currentPage, setCurrentPage] = useState<AppPageView>(() => resolvePageFromLocation());
  const [lastSite, setLastSite] = useState<'gateway' | 'tech' | 'design'>(() => {
    const initial = resolvePageFromLocation();
    return initial === 'tech' || initial === 'design' ? initial : 'gateway';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  /* تحديث title و meta description و OG و hreflang و JSON-LD حسب المسار واللغة النشطة */
  useEffect(() => {
    if (!dict) return;
    const baseRouteMeta = ROUTE_META[currentPage];
    const localized = dict.routes[currentPage];

    document.title = localized.title;
    setMetaContent('meta[name="description"]', 'name', 'description', localized.description);
    setMetaContent('meta[property="og:title"]', 'property', 'og:title', localized.title);
    setMetaContent('meta[property="og:description"]', 'property', 'og:description', localized.description);
    setMetaContent('meta[property="og:locale"]', 'property', 'og:locale', ogLocale);
    setMetaContent('meta[property="og:site_name"]', 'property', 'og:site_name', dict.meta.siteName);
    setMetaContent('meta[property="og:image:alt"]', 'property', 'og:image:alt', localized.ogImageAlt);
    setMetaContent('meta[name="twitter:title"]', 'name', 'twitter:title', localized.title);
    setMetaContent('meta[name="twitter:description"]', 'name', 'twitter:description', localized.description);
    setMetaContent('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', localized.ogImageAlt);
    setMetaContent('meta[name="theme-color"]', 'name', 'theme-color', baseRouteMeta.themeColor);

    syncAlternateLinks(baseRouteMeta.path);

    const cleanBase = SITE_URL.trim().replace(/\/+$/, '');
    const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (cleanBase) {
      const fullUrl = `${cleanBase}${baseRouteMeta.path === '/' ? '/' : baseRouteMeta.path}?lang=${lang}`;
      const canonical = existingCanonical ?? document.createElement('link');
      canonical.rel = 'canonical';
      canonical.href = fullUrl;
      if (!existingCanonical) document.head.appendChild(canonical);
      setMetaContent('meta[property="og:url"]', 'property', 'og:url', fullUrl);
    }

    /* تحديث JSON-LD ديناميكياً باللغة النشطة دون اختراع أي ادعاءات */
    const ldScript = document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (ldScript) {
      const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: 'فلو القابضة',
        alternateName: ['Flow Holding', dict.meta.siteName],
            description: dict.routes.gateway.description,
            telephone: CONTACT_INFO.phoneIntl,
            areaServed: {
              '@type': 'City',
              name: dict.meta.city,
            },
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: CONTACT_INFO.phoneIntl,
              contactType: 'customer service',
              areaServed: 'المملكة العربية السعودية',
              availableLanguage: [...SUPPORTED_LANGS],
            },
            subOrganization: [
              {
                '@type': 'Organization',
                '@id': 'https://www.flow-sd.com/flow-tech#organization',
          name: dict.footer.brandTech,
          url: 'https://www.flow-sd.com/flow-tech',
          parentOrganization: { '@type': 'Organization', '@id': 'https://www.flow-sd.com/#organization', name: 'فلو القابضة', alternateName: 'Flow Holding', url: 'https://www.flow-sd.com/' },
          sameAs: ['https://x.com/flowtechsd','https://instagram.com/flowtechsd','https://tiktok.com/@flowtechsd','https://linkedin.com/company/flowtechsd','https://facebook.com/flowtechsd','https://youtube.com/@flowtechsd'],
                slogan: dict.gateway.techSlogan,
                description: dict.gateway.techDesc,
                telephone: CONTACT_INFO.phoneIntl,
                areaServed: { '@type': 'Country', name: 'المملكة العربية السعودية' },
              },
              {
                '@type': 'Organization',
                '@id': 'https://www.flow-sd.com/flow-design#organization',
          name: dict.footer.brandDesign,
          url: 'https://www.flow-sd.com/flow-design',
          parentOrganization: { '@type': 'Organization', '@id': 'https://www.flow-sd.com/#organization', name: 'فلو القابضة', alternateName: 'Flow Holding', url: 'https://www.flow-sd.com/' },
          sameAs: ['https://x.com/flowdesignsd','https://instagram.com/flowdesignsd','https://tiktok.com/@flowdesignsd','https://linkedin.com/company/flowdesignsd','https://facebook.com/flowdesignsd','https://youtube.com/@flowdesignsd'],
                slogan: dict.gateway.designSlogan,
                description: dict.gateway.designDesc,
                telephone: CONTACT_INFO.phoneIntl,
                areaServed: { '@type': 'Country', name: 'المملكة العربية السعودية' },
              },
            ],
          },
          {
            '@type': 'FAQPage',
            inLanguage: lang,
            mainEntity: dict.faq.items.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          },
        ],
      };
      ldScript.textContent = JSON.stringify(jsonLd);
    }
  }, [currentPage, dict, lang, ogLocale]);

  /* دعم زر الرجوع والتقدم في المتصفح (popstate) والروابط المباشرة (deep-link) */
  useEffect(() => {
    const onPopState = () => {
      const next = resolvePageFromLocation();
      setCurrentPage(next);
      if (next === 'tech' || next === 'design' || next === 'gateway') {
        setLastSite(next);
      }
      if (window.location.hash && !window.location.hash.startsWith('#/')) {
        const targetId = window.location.hash.slice(1);
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 140);
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);

    if (window.location.hash && !window.location.hash.startsWith('#/')) {
      const initialId = window.location.hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(initialId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 220);
    }

    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  const handleNavigateRoute = useCallback(
    (page: AppPageView, hash?: string) => {
      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const targetPath = ROUTE_META[page].path;
      const cleanHash = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
      const search = `?lang=${lang}`;
      const nextUrl = `${targetPath}${search}${cleanHash}`;

      if (page === currentPage && cleanHash) {
        window.history.replaceState(null, '', nextUrl);
        document.getElementById(cleanHash.slice(1))?.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
        return;
      }

      if (page === 'tech' || page === 'design' || page === 'gateway') {
        setLastSite(page);
      }

      runViewTransition(() => {
        setCurrentPage(page);
      });

      if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }

      if (cleanHash) {
        window.setTimeout(() => {
          document.getElementById(cleanHash.slice(1))?.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
            block: 'start',
          });
        }, 180);
      } else {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        window.setTimeout(() => {
          mainRef.current?.focus({ preventScroll: true });
        }, 60);
      }
    },
    [currentPage, lang]
  );

  /* انتظار قاموس اللغة النشطة عند الإقلاع الأول لمنع وميض العربية في الصفحات الأخرى */
  if (!dict) {
    return <RouteLoadingShell />;
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#FBECE0] text-[#2B1B2E]">
      <a href="#main-content" className="skip-to-content">
        {dict.meta.skipToContent}
      </a>

      <SiteHeader
        currentPage={currentPage}
        onNavigateRoute={handleNavigateRoute}
        onMobileMenuChange={setMobileMenuOpen}
      />

      <main
        key={currentPage}
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        className="flow-view-enter flex-1 focus:outline-none"
      >
        <Suspense fallback={<RouteLoadingShell />}>
          {currentPage === 'gateway' && (
            <GatewayHome onNavigateRoute={handleNavigateRoute} />
          )}
          {currentPage === 'tech' && <FlowTechPage />}
          {currentPage === 'design' && <FlowDesignPage />}
          {(currentPage === 'privacy' || currentPage === 'disclaimer') && (
            <LegalPageView
              docId={currentPage}
              onBackHome={() => handleNavigateRoute(lastSite)}
              onSwitchDoc={(doc) => handleNavigateRoute(doc)}
            />
          )}
        </Suspense>
      </main>

      <SiteFooter currentPage={currentPage} onNavigateRoute={handleNavigateRoute} />

      <FloatingWhatsAppCta
        hidden={mobileMenuOpen}
        siteContext={
          currentPage === 'privacy' || currentPage === 'disclaimer' ? lastSite : currentPage
        }
      />
    </div>
  );
}

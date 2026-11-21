import type { Metadata, Viewport } from 'next';
import './globals.css';
import { getSiteSettings, getTrackingSettings, getSEOSettings } from '@/lib/store';
import CustomScripts from '@/components/common/CustomScripts';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const seoList = getSEOSettings();
  const homeSeo = seoList.find((s) => s.path === '/') || seoList[0];

  return {
    title: homeSeo?.metaTitle || `${settings.brandName} | ${settings.brandTagline}`,
    description: homeSeo?.metaDescription || settings.brandTagline,
    keywords: homeSeo?.keywords?.split(',').map((k) => k.trim()),
    authors: [{ name: settings.brandName }],
    creator: settings.brandName,
    metadataBase: new URL(homeSeo?.canonicalUrl || 'https://flowtech.sa'),
    alternates: {
      canonical: homeSeo?.canonicalUrl || 'https://flowtech.sa/',
    },
    openGraph: {
      title: homeSeo?.metaTitle || settings.brandName,
      description: homeSeo?.metaDescription || settings.brandTagline,
      url: homeSeo?.canonicalUrl || 'https://flowtech.sa/',
      siteName: settings.brandName,
      images: [
        {
          url: homeSeo?.ogImage || settings.images.heroBackground || '/images/hero-architectural.png',
          width: 1200,
          height: 630,
          alt: settings.brandName,
        },
      ],
      locale: 'ar_SA',
      type: 'website',
    },
    icons: {
      icon: settings.logoUrl || '/favicon.ico',
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tracking = getTrackingSettings();

  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />

        {/* Google Tag Manager Container */}
        {tracking.gtmId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${tracking.gtmId}');`,
            }}
          />
        )}

        {/* Google Analytics 4 */}
        {tracking.ga4Id && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${tracking.ga4Id}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${tracking.ga4Id}');`,
              }}
            />
          </>
        )}

        {/* Meta (Facebook) Pixel */}
        {tracking.metaPixelId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${tracking.metaPixelId}');
fbq('track', 'PageView');`,
            }}
          />
        )}

        {/* TikTok Pixel */}
        {tracking.tiktokPixelId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
  ttq.load('${tracking.tiktokPixelId}');
  ttq.page();
}(window, document, 'ttq');`,
            }}
          />
        )}

        {/* Twitter / X Pixel */}
        {tracking.twitterPixelId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','${tracking.twitterPixelId}');`,
            }}
          />
        )}
      </head>

      <body className="bg-[#F8F9FA] pattern-architectural text-[#191c1d] min-h-screen flex flex-col font-sans antialiased selection:bg-[#0284C7]/20 selection:text-[#0D2137]">
        {/* Safe Post-Hydration Script Injector */}
        <CustomScripts
          headScripts={tracking.customHeadScripts}
          bodyScripts={tracking.customBodyScripts}
        />

        {/* Google Tag Manager (noscript fallback) */}
        {tracking.gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${tracking.gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}

        {/* Meta Pixel (noscript fallback) */}
        {tracking.metaPixelId && (
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: 'none' }}
              src={`https://www.facebook.com/tr?id=${tracking.metaPixelId}&ev=PageView&noscript=1`}
              alt="meta"
            />
          </noscript>
        )}

        {children}
      </body>
    </html>
  );
}

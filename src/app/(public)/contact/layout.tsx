import type { Metadata } from 'next';
import { getSEOSettings, getSiteSettings } from '@/lib/store';

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const seoList = getSEOSettings();
  const pageSeo = seoList.find((s) => s.path === '/contact');
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.flow-sd.com';
  const canonical = pageSeo?.canonicalUrl || `${siteUrl}/contact`;

  const title = pageSeo?.metaTitle || `طلب معاينة هندسية وتواصل | فلو تيك بالرياض`;
  const description =
    pageSeo?.metaDescription ||
    `احجز فحصاً هندسياً ميدانياً لمنشأتك مجاناً بالرياض، أو تواصل مباشرة مع غرفة العمليات المركزية على مدار الساعة 24/7.`;

  return {
    title,
    description,
    keywords: pageSeo?.keywords?.split(',').map((k) => k.trim()),
    alternates: {
      canonical,
      languages: {
        'ar-SA': canonical,
        'ar': canonical,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: settings.brandName,
      images: [
        {
          url: pageSeo?.ogImage || '/images/hero-architectural.png',
          width: 1200,
          height: 630,
          alt: `تواصل مع فلو تيك`,
        },
      ],
      locale: 'ar_SA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [pageSeo?.ogImage || '/images/hero-architectural.png'],
    },
  };
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.flow-sd.com';

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'الرئيسية',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'طلب معاينة وتواصل',
        item: `${siteUrl}/contact`,
      },
    ],
  };

  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'طلب معاينة وتواصل مع فلو تيك',
    url: `${siteUrl}/contact`,
    description: 'صفحة حجز المعاينة والتواصل المباشر مع مهندسي فلو تيك بالرياض',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      {children}
    </>
  );
}

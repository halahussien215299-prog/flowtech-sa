import type { Metadata } from 'next';
import { getSEOSettings, getSiteSettings } from '@/lib/store';

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const seoList = getSEOSettings();
  const pageSeo = seoList.find((s) => s.path === '/services');
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.flow-sd.com';
  const canonical = pageSeo?.canonicalUrl || `${siteUrl}/services`;

  const title = pageSeo?.metaTitle || `الخدمات الهندسية وإدارة المرافق | فلو تيك`;
  const description =
    pageSeo?.metaDescription ||
    `استكشف باقة خدمات فلو تيك: الصيانة الوقائية PPM، إدارة المرافق المتكاملة IFM، والتوريدات الكهروميكانيكية بالرياض.`;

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
          alt: `خدمات فلو تيك`,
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

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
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
        name: 'الخدمات الهندسية',
        item: `${siteUrl}/services`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}

import type { Metadata } from 'next';
import { getSEOSettings, getSiteSettings } from '@/lib/store';

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const seoList = getSEOSettings();
  const pageSeo = seoList.find((s) => s.path === '/sectors');
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.flow-sd.com';
  const canonical = pageSeo?.canonicalUrl || `${siteUrl}/sectors`;

  const title = pageSeo?.metaTitle || `القطاعات المخدومة والمنشآت المتخصصة | فلو تيك`;
  const description =
    pageSeo?.metaDescription ||
    `حلول تشغيلية وصيانة وقائية متخصصة للأبراج الإدارية، المستشفيات، المراكز اللوجستية، والمجمعات التعليمية والتجارية بالرياض.`;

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
          url: pageSeo?.ogImage || '/images/saudi-facilities.png',
          width: 1200,
          height: 630,
          alt: `قطاعات فلو تيك المخدومة`,
        },
      ],
      locale: 'ar_SA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [pageSeo?.ogImage || '/images/saudi-facilities.png'],
    },
  };
}

export default function SectorsLayout({ children }: { children: React.ReactNode }) {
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
        name: 'القطاعات المتخصصة',
        item: `${siteUrl}/sectors`,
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

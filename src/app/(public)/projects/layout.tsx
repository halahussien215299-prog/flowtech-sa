import type { Metadata } from 'next';
import { getSEOSettings, getSiteSettings } from '@/lib/store';

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const seoList = getSEOSettings();
  const pageSeo = seoList.find((s) => s.path === '/projects');
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.flow-sd.com';
  const canonical = pageSeo?.canonicalUrl || `${siteUrl}/projects`;

  const title = pageSeo?.metaTitle || `أعمالنا ومشاريعنا المعتمدة | فلو تيك بالرياض`;
  const description =
    pageSeo?.metaDescription ||
    `سجل حافل بالانضباط التشغيلي ونماذج واقعية من مشاريع إدارة المرافق والصيانة الوقائية والعقود السنوية في الرياض.`;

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
          alt: `مشاريع وأعمال فلو تيك`,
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

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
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
        name: 'أعمالنا ومشاريعنا',
        item: `${siteUrl}/projects`,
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

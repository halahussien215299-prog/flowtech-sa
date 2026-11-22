import type { Metadata } from 'next';
import { getSEOSettings, getSiteSettings } from '@/lib/store';

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const seoList = getSEOSettings();
  const pageSeo = seoList.find((s) => s.path === '/how-we-work');
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.flow-sd.com';
  const canonical = pageSeo?.canonicalUrl || `${siteUrl}/how-we-work`;

  const title = pageSeo?.metaTitle || `كيف نعمل | دورة العمليات الهندسية المعتمدة | فلو تيك`;
  const description =
    pageSeo?.metaDescription ||
    `دورة العمليات الهندسية المعتمدة في 5 مراحل دقيقة: من المسح الهندسي وحتى الصيانة المستمرة والتقارير الفورية بالرياض.`;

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
          url: pageSeo?.ogImage || '/images/executive-boardroom.png',
          width: 1200,
          height: 630,
          alt: `كيف نعمل في فلو تيك`,
        },
      ],
      locale: 'ar_SA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [pageSeo?.ogImage || '/images/executive-boardroom.png'],
    },
  };
}

export default function HowWeWorkLayout({ children }: { children: React.ReactNode }) {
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
        name: 'كيف نعمل',
        item: `${siteUrl}/how-we-work`,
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

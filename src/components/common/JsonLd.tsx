import React from 'react';
import { SiteSettings } from '@/lib/types';

interface JsonLdProps {
  settings: SiteSettings;
  siteUrl?: string;
}

export default function JsonLd({ settings, siteUrl = 'https://www.flow-sd.com' }: JsonLdProps) {
  const fullLogoUrl = settings.logoUrl?.startsWith('http')
    ? settings.logoUrl
    : `${siteUrl}${settings.logoUrl || '/images/logo.png'}`;

  const heroImageUrl = `${siteUrl}/images/hero-architectural.png`;

  // LocalBusiness / ProfessionalService schema for Google Knowledge Graph & Local SEO
  const businessSchema = {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': `${siteUrl}/#organization`,
    name: settings.brandName || 'فلو تيك | Flow Tech',
    alternateName: 'Flow Tech Facility Management & Operations',
    url: siteUrl,
    logo: fullLogoUrl,
    image: heroImageUrl,
    description: 'صيانة وتشغيل وإدارة مرافق في الرياض: صيانة وقائية وطارئة، التوريد وتوريد قطع الغيار والقطع النادرة، مقاولات، تصميم وتنفيذ، استشارات، واجهات، مساحات خضراء وهارد سكيب. استجابة طوارئ 15-30 دقيقة، ضمان 14 يومًا، معاينة أولية مجانية.',
    telephone: settings.phone ? `+966${settings.phone.replace(/[^0-9]/g, '').replace(/^0+/, '')}` : '+966568514702',
    email: settings.email || 'ahmed@flow-sd.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'الرياض',
      addressLocality: settings.city || 'الرياض',
      addressRegion: 'منطقة الرياض',
      addressCountry: 'SA',
    },    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    priceRange: '$$',
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'الرياض',
    },
    sameAs: [
      settings.socialLinks?.twitter,
      settings.socialLinks?.linkedin,
      settings.socialLinks?.instagram,
      settings.socialLinks?.facebook,
      settings.socialLinks?.youtube,
      settings.socialLinks?.tiktok,
    , 'https://www.instagram.com/flowtechsd','https://www.facebook.com/flowtechsd','https://www.youtube.com/@flowtechsd','https://www.tiktok.com/@flowtechsd','https://www.linkedin.com/company/flowtechsd','https://x.com/flowtechsd'].filter(Boolean),
  };

  // WebSite Schema with SearchAction
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: settings.brandName || 'فلو تيك | Flow Tech',
    description: settings.brandTagline || 'صيانة وتشغيل وإدارة مرافق في الرياض',
    inLanguage: 'ar-SA',
    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}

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
    description:
      'شركة سعودية رائدة في إدارة المرافق المتكاملة والصيانة الوقائية والتشغيل الكهروميكانيكي للأبراج والمجمعات الطبية واللوجستية بالرياض.',
    telephone: settings.phone ? `+966${settings.phone.replace(/[^0-9]/g, '').replace(/^0+/, '')}` : '+966568514702',
    email: settings.email || 'info@flow-sd.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.address || 'طريق الملك فهد، حي العليا، برج الأعمال المركزي',
      addressLocality: settings.city || 'الرياض',
      addressRegion: 'منطقة الرياض',
      addressCountry: 'SA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 24.7136,
      longitude: 46.6753,
    },
    openingHoursSpecification: [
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
      name: 'المملكة العربية السعودية',
    },
    sameAs: [
      settings.socialLinks?.twitter,
      settings.socialLinks?.linkedin,
      settings.socialLinks?.instagram,
      settings.socialLinks?.facebook,
      settings.socialLinks?.youtube,
      settings.socialLinks?.tiktok,
    ].filter(Boolean),
  };

  // WebSite Schema with SearchAction
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: settings.brandName || 'فلو تيك | Flow Tech',
    description: settings.brandTagline || 'الحلول التشغيلية وإدارة المرافق المعتمدة',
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

import { MetadataRoute } from 'next';
import { getSiteSettings } from '@/lib/store';

export default function manifest(): MetadataRoute.Manifest {
  const settings = getSiteSettings();

  return {
    name: settings.brandName || 'فلو تيك | Flow Tech',
    short_name: 'فلو تيك',
    description: settings.brandTagline || 'الحلول التشغيلية وإدارة المرافق المعتمدة بالرياض',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8F9FA',
    theme_color: '#0D2137',
    lang: 'ar',
    dir: 'rtl',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}

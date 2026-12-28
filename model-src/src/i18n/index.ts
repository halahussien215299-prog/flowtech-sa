import { LangCode } from './config';
import type { SiteDictionary } from './types';

const cache = new Map<LangCode, SiteDictionary>();

/**
 * تحميل كسول (Code-Splitting) لقاموس اللغة المختارة فقط.
 * لإضافة لغة جديدة مستقبلاً أضف حالة لها في هذا السويتش.
 */
export async function loadDictionary(lang: LangCode): Promise<SiteDictionary> {
  const existing = cache.get(lang);
  if (existing) return existing;

  let mod: { dictionary: SiteDictionary };
  switch (lang) {
    case 'en':
      mod = await import('./locales/en');
      break;
    case 'hi':
      mod = await import('./locales/hi');
      break;
    case 'ur':
      mod = await import('./locales/ur');
      break;
    case 'fr':
      mod = await import('./locales/fr');
      break;
    case 'es':
      mod = await import('./locales/es');
      break;
    case 'it':
      mod = await import('./locales/it');
      break;
    case 'ar':
    default:
      mod = await import('./locales/ar');
      break;
  }

  cache.set(lang, mod.dictionary);
  return mod.dictionary;
}

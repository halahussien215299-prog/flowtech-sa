/**
 * إعدادات تعدد اللغات المركزية — نقية (Pure TypeScript) وآمنة للخادم والمتصفح.
 * لإضافة لغة جديدة مستقبلاً:
 * 1) أضف رمزها إلى SUPPORTED_LANGS وأضف بياناتها في LANG_META.
 * 2) أنشئ ملف قاموسها في src/i18n/locales/<code>.ts مطابقاً للنوع SiteDictionary.
 * 3) اربطه في dynamic import داخل src/i18n/index.ts.
 * 4) أضف ترجمة الـ fallback والمطابقة داخل src/data/assistantFacts.ts.
 */

export const SUPPORTED_LANGS = ['ar', 'en', 'hi', 'ur', 'fr', 'es', 'it'] as const;
export type LangCode = (typeof SUPPORTED_LANGS)[number];
export type TextDirection = 'rtl' | 'ltr';
export type ScriptFamily = 'arabic' | 'urdu' | 'devanagari' | 'latin';

export interface LangMeta {
  code: LangCode;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  dir: TextDirection;
  ogLocale: string;
  hreflang: string;
  script: ScriptFamily;
}

export const LANG_META: Record<LangCode, LangMeta> = {
  ar: {
    code: 'ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    shortLabel: 'AR',
    dir: 'rtl',
    ogLocale: 'ar_SA',
    hreflang: 'ar',
    script: 'arabic',
  },
  en: {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    shortLabel: 'EN',
    dir: 'ltr',
    ogLocale: 'en_US',
    hreflang: 'en',
    script: 'latin',
  },
  hi: {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    shortLabel: 'HI',
    dir: 'ltr',
    ogLocale: 'hi_IN',
    hreflang: 'hi',
    script: 'devanagari',
  },
  ur: {
    code: 'ur',
    nativeName: 'اردو',
    englishName: 'Urdu',
    shortLabel: 'UR',
    dir: 'rtl',
    ogLocale: 'ur_PK',
    hreflang: 'ur',
    script: 'urdu',
  },
  fr: {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    shortLabel: 'FR',
    dir: 'ltr',
    ogLocale: 'fr_FR',
    hreflang: 'fr',
    script: 'latin',
  },
  es: {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    shortLabel: 'ES',
    dir: 'ltr',
    ogLocale: 'es_ES',
    hreflang: 'es',
    script: 'latin',
  },
  it: {
    code: 'it',
    nativeName: 'Italiano',
    englishName: 'Italian',
    shortLabel: 'IT',
    dir: 'ltr',
    ogLocale: 'it_IT',
    hreflang: 'it',
    script: 'latin',
  },
};

export const LANG_STORAGE_KEY = 'flow_lang';
export const DEFAULT_LANG: LangCode = 'ar';

export function isValidLang(value: unknown): value is LangCode {
  return (
    typeof value === 'string' &&
    (SUPPORTED_LANGS as readonly string[]).includes(value.toLowerCase())
  );
}

export function normalizeLang(value: unknown): LangCode | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim().toLowerCase();
  if (isValidLang(trimmed)) return trimmed;
  const base = trimmed.split(/[-_]/)[0];
  if (isValidLang(base)) return base;
  return null;
}

/**
 * تحديد اللغة الأولى بأولوية:
 * 1) معامل الرابط ?lang=
 * 2) المحفوظ في localStorage
 * 3) لغة المتصفح إن كانت ضمن اللغات السبع
 * 4) العربية (الافتراضية)
 */
export function resolveInitialLang(): LangCode {
  if (typeof window === 'undefined') return DEFAULT_LANG;

  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = normalizeLang(params.get('lang'));
    if (fromUrl) return fromUrl;
  } catch {
    // تجاهل أي خطأ في قراءة الرابط
  }

  try {
    const fromStorage = normalizeLang(window.localStorage.getItem(LANG_STORAGE_KEY));
    if (fromStorage) return fromStorage;
  } catch {
    // تجاهل قيود التخزين
  }

  try {
    const navLangs =
      Array.isArray(window.navigator.languages) && window.navigator.languages.length > 0
        ? window.navigator.languages
        : [window.navigator.language];
    for (const candidate of navLangs) {
      const matched = normalizeLang(candidate);
      if (matched) return matched;
    }
  } catch {
    // تجاهل
  }

  return DEFAULT_LANG;
}

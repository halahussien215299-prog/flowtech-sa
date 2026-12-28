import { LANG_META, LangCode } from './config';

/**
 * محمّل خطوط كسول حسب خط الكتابة فقط (On-Demand Font Loading):
 * - العربية (ar): تستخدم Cairo و IBM Plex Sans Arabic المحليَّين بدون طلبات إضافية.
 * - الأردية (ur): تحمّل Noto Nastaliq Urdu عند الطلب فقط مع بديل آمن لخطوط العربية المحلية.
 * - الهندية (hi): تحمّل Noto Sans Devanagari عند الطلب فقط.
 * - اللغات اللاتينية (en/fr/es/it): تحمّل Plus Jakarta Sans عند الطلب فقط.
 */
const FONT_STYLESHEETS: Record<'urdu' | 'devanagari' | 'latin', string> = {
  urdu: 'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap',
  devanagari:
    'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap',
  latin:
    'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
};

const loadedScripts = new Set<string>();

export function ensureFontsForLang(lang: LangCode): void {
  if (typeof document === 'undefined') return;
  const script = LANG_META[lang].script;
  if (script === 'arabic') return;
  if (loadedScripts.has(script)) return;

  const href = FONT_STYLESHEETS[script];
  if (!href) return;

  const existing = document.querySelector<HTMLLinkElement>(`link[data-flow-font="${script}"]`);
  if (existing) {
    loadedScripts.add(script);
    return;
  }

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.setAttribute('data-flow-font', script);
  link.media = 'all';
  document.head.appendChild(link);
  loadedScripts.add(script);
}

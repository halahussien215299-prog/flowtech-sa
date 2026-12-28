import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  LANG_META,
  LANG_STORAGE_KEY,
  LangCode,
  TextDirection,
  normalizeLang,
  resolveInitialLang,
} from './config';
import { ensureFontsForLang } from './fonts';
import { loadDictionary } from './index';
import type { SiteDictionary } from './types';

interface LanguageContextValue {
  lang: LangCode;
  dir: TextDirection;
  ogLocale: string;
  dict: SiteDictionary | null;
  isSwitching: boolean;
  setLang: (next: LangCode) => void;
}

interface LanguageState {
  lang: LangCode;
  dict: SiteDictionary | null;
  isSwitching: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function applyDocumentLang(lang: LangCode) {
  if (typeof document === 'undefined') return;
  const meta = LANG_META[lang];
  const root = document.documentElement;
  root.lang = meta.code;
  root.dir = meta.dir;
  root.dataset.lang = meta.code;
  root.dataset.script = meta.script;
}

function syncLangQueryParam(lang: LangCode) {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    const next = `${url.pathname}${url.search}${url.hash}`;
    if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(null, '', next);
    }
  } catch {
    // تجاهل
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LanguageState>(() => ({
    lang: resolveInitialLang(),
    dict: null,
    isSwitching: false,
  }));
  const reqIdRef = useRef(0);
  const currentLangRef = useRef<LangCode>(state.lang);
  currentLangRef.current = state.lang;

  const commitLanguage = useCallback((next: LangCode, loaded: SiteDictionary, persist: boolean) => {
    currentLangRef.current = next;
    applyDocumentLang(next);
    if (persist) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // تجاهل قيود التخزين
      }
      syncLangQueryParam(next);
    }
    setState({ lang: next, dict: loaded, isSwitching: false });
  }, []);

  const switchToLanguage = useCallback(
    (next: LangCode, options?: { persist?: boolean; force?: boolean }) => {
      const persist = options?.persist ?? true;
      const force = options?.force ?? false;
      if (!force && next === currentLangRef.current && state.dict !== null) {
        return;
      }

      const reqId = ++reqIdRef.current;
      ensureFontsForLang(next);
      setState((prev) => (prev.isSwitching ? prev : { ...prev, isSwitching: true }));

      loadDictionary(next)
        .then((loaded) => {
          if (reqId !== reqIdRef.current) return;
          commitLanguage(next, loaded, persist);
        })
        .catch(() => {
          if (reqId !== reqIdRef.current) return;
          setState((prev) => (prev.isSwitching ? { ...prev, isSwitching: false } : prev));
        });
    },
    [commitLanguage, state.dict]
  );

  /* تحميل القاموس الأولي للغة الحالية وتطبيق lang/dir فور الجاهزية */
  useEffect(() => {
    const initialLang = currentLangRef.current;
    applyDocumentLang(initialLang);
    ensureFontsForLang(initialLang);
    const reqId = ++reqIdRef.current;

    loadDictionary(initialLang)
      .then((loaded) => {
        if (reqId !== reqIdRef.current) return;
        commitLanguage(initialLang, loaded, false);
      })
      .catch(() => {
        if (reqId !== reqIdRef.current) return;
        setState((prev) => ({ ...prev, isSwitching: false }));
      });
  }, [commitLanguage]);

  /* الاستماع لتغيّر الرابط عند التنقل بزر الرجوع والتقدم */
  useEffect(() => {
    const onPopState = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const fromUrl = normalizeLang(params.get('lang'));
        if (fromUrl && fromUrl !== currentLangRef.current) {
          switchToLanguage(fromUrl, { persist: true });
        }
      } catch {
        // تجاهل
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [switchToLanguage]);

  const setLang = useCallback(
    (next: LangCode) => {
      switchToLanguage(next, { persist: true });
    },
    [switchToLanguage]
  );

  const meta = LANG_META[state.lang];
  const value = useMemo<LanguageContextValue>(
    () => ({
      lang: state.lang,
      dir: meta.dir,
      ogLocale: meta.ogLocale,
      dict: state.dict,
      isSwitching: state.isSwitching,
      setLang,
    }),
    [state.lang, meta.dir, meta.ogLocale, state.dict, state.isSwitching, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useI18n must be used within LanguageProvider');
  }
  return ctx;
}

import { createRoot } from 'react-dom/client';
/*
 * تحميل الأوزان والمجموعات المستخدمة فعلياً فقط (العربية + اللاتينية الأساسية للأرقام والحروف الإنجليزية)
 * لمنع تحميل ملفات latin-ext و extra غير المستخدمة وتفادي ازدواجية Google Fonts.
 * جميع الملفات المحلية تتضمن font-display: swap افتراضياً.
 */
import '@fontsource/cairo/arabic-700.css';
import '@fontsource/cairo/arabic-800.css';
import '@fontsource/cairo/arabic-900.css';
import '@fontsource/cairo/latin-700.css';
import '@fontsource/cairo/latin-900.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/latin-400.css';
import '@fontsource/ibm-plex-sans-arabic/latin-500.css';
import App from './App.tsx';
import { LanguageProvider } from './i18n/LanguageContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <App />
  </LanguageProvider>
);

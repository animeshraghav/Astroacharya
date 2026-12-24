'use client';

import { createContext, useContext, useState, useEffect, useSyncExternalStore } from 'react';
import translations from '@/data/translations';

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key, fallback) => fallback || key,
  currentDict: translations.en,
});

const storageKey = 'astroacharya_lang';

function readLanguage() {
  try {
    return localStorage.getItem(storageKey) === 'hi' ? 'hi' : 'en';
  } catch {
    return 'en';
  }
}

function subscribe(notify) {
  window.addEventListener('storage', notify);
  window.addEventListener('languagechange:astroacharya', notify);
  return () => {
    window.removeEventListener('storage', notify);
    window.removeEventListener('languagechange:astroacharya', notify);
  };
}

export function LanguageProvider({ children }) {
  const saved = useSyncExternalStore(subscribe, readLanguage, () => 'en');
  const [temporary, setTemporary] = useState(null);
  const language = temporary ?? saved;

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
  }, [language]);

  const setLanguage = (newLang) => {
    if (newLang !== 'en' && newLang !== 'hi') return;
    try {
      localStorage.setItem(storageKey, newLang);
      setTemporary(null);
      window.dispatchEvent(new Event('languagechange:astroacharya'));
    } catch {
      // Keep the language selection for this visit when storage is blocked.
      setTemporary(newLang);
    }
  };

  const toggleLanguage = () => {
    const nextLang = language === 'en' ? 'hi' : 'en';
    setLanguage(nextLang);
  };

  /**
   * Helper to lookup nested translation keys e.g. 'nav.home' or 'hero.titleLine1'
   */
  const t = (path, fallback = '') => {
    const dict = translations[language] || translations.en;
    const fallbackDict = translations.en;

    const resolve = (obj, p) => {
      if (!p) return null;
      return p.split('.').reduce((prev, curr) => (prev ? prev[curr] : undefined), obj);
    };

    const val = resolve(dict, path);
    if (val !== undefined && val !== null) return val;

    const fallbackVal = resolve(fallbackDict, path);
    if (fallbackVal !== undefined && fallbackVal !== null) return fallbackVal;

    return fallback || path;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        currentDict: translations[language] || translations.en,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export default LanguageContext;

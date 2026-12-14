'use client';

import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { dictionaries, type Language } from './i18n';
import type { Translation } from './i18n/types';
import { switchLocalePath } from './i18n/paths';
import { LANGUAGE_STORAGE_KEY } from './i18n';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translation;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Language comes from the URL locale (SSR-friendly). Switching language
 * navigates to the equivalent localized path and remembers the preference.
 */
export function LanguageProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  initialLang: Language;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = initialLang;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, initialLang);
    } catch {
      // Preference persistence is optional.
    }
  }, [initialLang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang: initialLang,
      setLang: (next) => {
        if (next === initialLang) return;
        try {
          window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
        } catch {
          // ignore
        }
        router.push(switchLocalePath(pathname, next));
      },
      t: dictionaries[initialLang],
    }),
    [initialLang, pathname, router],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}

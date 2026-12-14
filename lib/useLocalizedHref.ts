'use client';

import { useLanguage } from '@/lib/LanguageContext';
import type { RouteKey } from '@/lib/i18n/types';
import { localizedHref, type LandingSlug, localizedLandingHref } from '@/lib/i18n/paths';

/** Locale-aware href for main site routes. */
export function useLocalizedHref() {
  const { lang } = useLanguage();
  return {
    lang,
    href: (route: RouteKey) => localizedHref(lang, route),
    landingHref: (slug: LandingSlug) => localizedLandingHref(lang, slug),
  };
}

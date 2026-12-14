import type { Language } from '@/lib/i18n';
import type { RouteKey } from '@/lib/i18n/types';
import { LANGUAGES, DEFAULT_LANGUAGE, isLanguage } from '@/lib/i18n';

/** Internal route keys (English folder names under app/[locale]/...). */
export const ROUTE_KEYS = [
  'home',
  'architecture',
  'construction',
  'interiors',
  'development',
  'projects',
  'about',
  'contact',
] as const satisfies readonly RouteKey[];

/** Localized public URL segments per the SEO audit. */
export const ROUTE_SLUGS: Record<Language, Record<RouteKey, string>> = {
  en: {
    home: '',
    architecture: 'architecture',
    construction: 'construction',
    interiors: 'interiors',
    development: 'development',
    projects: 'projects',
    about: 'about',
    contact: 'contact',
  },
  sv: {
    home: '',
    architecture: 'arkitektur',
    construction: 'byggnation',
    interiors: 'inredning',
    development: 'projektutveckling',
    projects: 'projekt',
    about: 'om-oss',
    contact: 'kontakt',
  },
  es: {
    home: '',
    architecture: 'arquitectura',
    construction: 'construccion',
    interiors: 'interiorismo',
    development: 'desarrollo',
    projects: 'proyectos',
    about: 'sobre-nosotros',
    contact: 'contacto',
  },
};

/** Prefixed locales (English lives at the site root). */
export const LOCALE_PREFIXES: readonly Language[] = ['sv', 'es'];

export function localePrefix(locale: Language): string {
  return locale === DEFAULT_LANGUAGE ? '' : `/${locale}`;
}

/** Public href for a main nav route in a given locale. */
export function localizedHref(locale: Language, route: RouteKey): string {
  const slug = ROUTE_SLUGS[locale][route];
  const prefix = localePrefix(locale);
  if (!slug) return prefix || '/';
  return `${prefix}/${slug}`;
}

/** Swap the locale of the current public pathname, preserving the page. */
export function switchLocalePath(pathname: string, nextLocale: Language): string {
  const { route, landingSlug } = parsePublicPath(pathname);
  if (landingSlug) {
    return localizedLandingHref(nextLocale, landingSlug);
  }
  return localizedHref(nextLocale, route);
}

export function parsePublicPath(pathname: string): {
  locale: Language;
  route: RouteKey;
  /** Canonical English landing slug when on a landing page. */
  landingSlug?: LandingSlug;
  /** Remaining path after locale, without leading slash. */
  rest: string;
} {
  const clean = pathname.split('?')[0]?.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  let locale: Language = DEFAULT_LANGUAGE;
  let restParts = parts;

  // Strip any locale prefix, including /en/... (internal or legacy).
  if (parts[0] && isLanguage(parts[0])) {
    locale = parts[0];
    restParts = parts.slice(1);
  }

  const rest = restParts.join('/');

  if (!rest) {
    return { locale, route: 'home', rest: '' };
  }

  const landing = resolveLandingSlug(locale, rest);
  if (landing) {
    return { locale, route: 'home', landingSlug: landing, rest };
  }

  for (const route of ROUTE_KEYS) {
    if (route === 'home') continue;
    if (ROUTE_SLUGS[locale][route] === rest) {
      return { locale, route, rest };
    }
    // Also accept English slugs under any locale (back-compat).
    if (ROUTE_SLUGS.en[route] === rest) {
      return { locale, route, rest };
    }
  }

  return { locale, route: 'home', rest };
}

/** Map a public path to the internal Next.js pathname under /[locale]/... */
export function toInternalPath(pathname: string): { locale: Language; internalPath: string } | null {
  const { locale, route, landingSlug, rest } = parsePublicPath(pathname);

  if (landingSlug) {
    return { locale, internalPath: `/${locale}/landings/${landingSlug}` };
  }

  // Unknown non-empty rest that isn't a known route — leave alone (404 / static).
  if (rest && route === 'home' && !landingSlug) {
    const first = rest.split('/')[0];
    if (first && !isLanguage(first) && !(ROUTE_KEYS as readonly string[]).includes(first)) {
      // Might still be English route key under locale folder after rewrite loops — allow passthrough
      if (['architecture', 'construction', 'interiors', 'development', 'projects', 'about', 'contact', 'landings'].includes(first)) {
        return { locale, internalPath: `/${locale}/${rest}` };
      }
      return null;
    }
  }

  if (route === 'home') {
    return { locale, internalPath: `/${locale}` };
  }

  return { locale, internalPath: `/${locale}/${route}` };
}

// --- Landing pages (canonical English slugs) ---------------------------------

export type LandingSlug =
  | 'villa-renovation-marbella'
  | 'construction-company-marbella'
  | 'luxury-renovation-costa-del-sol'
  | 'interior-design-marbella'
  | 'architecture-villa-design-marbella'
  | 'property-development-marbella';

export const LANDING_SLUGS: readonly LandingSlug[] = [
  'villa-renovation-marbella',
  'construction-company-marbella',
  'luxury-renovation-costa-del-sol',
  'interior-design-marbella',
  'architecture-villa-design-marbella',
  'property-development-marbella',
] as const;

/** Localized public slug for each landing page. */
export const LANDING_PUBLIC_SLUGS: Record<Language, Record<LandingSlug, string>> = {
  en: {
    'villa-renovation-marbella': 'villa-renovation-marbella',
    'construction-company-marbella': 'construction-company-marbella',
    'luxury-renovation-costa-del-sol': 'luxury-renovation-costa-del-sol',
    'interior-design-marbella': 'interior-design-marbella',
    'architecture-villa-design-marbella': 'architecture-villa-design-marbella',
    'property-development-marbella': 'property-development-marbella',
  },
  sv: {
    'villa-renovation-marbella': 'villarenovering-marbella',
    'construction-company-marbella': 'byggforetag-marbella',
    'luxury-renovation-costa-del-sol': 'lyxrenovering-costa-del-sol',
    'interior-design-marbella': 'inredning-marbella',
    'architecture-villa-design-marbella': 'arkitektur-villadesign-marbella',
    'property-development-marbella': 'fastighetsutveckling-marbella',
  },
  es: {
    'villa-renovation-marbella': 'renovacion-villas-marbella',
    'construction-company-marbella': 'empresa-construccion-marbella',
    'luxury-renovation-costa-del-sol': 'renovacion-lujo-costa-del-sol',
    'interior-design-marbella': 'diseno-interiores-marbella',
    'architecture-villa-design-marbella': 'arquitectura-diseno-villas-marbella',
    'property-development-marbella': 'desarrollo-inmobiliario-marbella',
  },
};

export function localizedLandingHref(locale: Language, slug: LandingSlug): string {
  const publicSlug = LANDING_PUBLIC_SLUGS[locale][slug];
  const prefix = localePrefix(locale);
  return `${prefix}/${publicSlug}`;
}

function resolveLandingSlug(locale: Language, rest: string): LandingSlug | undefined {
  for (const slug of LANDING_SLUGS) {
    if (LANDING_PUBLIC_SLUGS[locale][slug] === rest) return slug;
    if (LANDING_PUBLIC_SLUGS.en[slug] === rest) return slug;
  }
  return undefined;
}

export function allLocales(): readonly Language[] {
  return LANGUAGES;
}

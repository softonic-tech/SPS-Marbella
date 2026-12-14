import type { RouteKey, ServiceKey } from './i18n/types';
import { parsePublicPath, localizedHref } from './i18n/paths';
import type { Language } from './i18n';

/**
 * Navigation order, matching the approved site.
 * `home` and `contact` are hidden on desktop by CSS and revealed in the
 * mobile drawer — see styles/07 and styles/09.
 */
export const NAV_ROUTES: readonly RouteKey[] = [
  'home',
  'architecture',
  'construction',
  'interiors',
  'development',
  'projects',
  'about',
  'contact',
];

export const SERVICE_KEYS: readonly ServiceKey[] = [
  'architecture',
  'construction',
  'interiors',
  'development',
];

/** Maps a route key to its Next.js path (English / default locale). */
export function routeHref(route: RouteKey, locale: Language = 'en'): string {
  return localizedHref(locale, route);
}

/** Maps a pathname back to a route key (used for the active nav state). */
export function routeFromPathname(pathname: string): RouteKey {
  const { route, landingSlug } = parsePublicPath(pathname);
  if (landingSlug) return 'home';
  return route;
}

export function localeFromPathname(pathname: string): Language {
  return parsePublicPath(pathname).locale;
}

/**
 * Header brand treatment.
 *  - 'logo'     renders the supplied SPS lockup
 *  - 'wordmark' renders the typographic SPS / MARBELLA mark from the original HTML
 */
export const HEADER_BRAND: 'logo' | 'wordmark' = 'logo';

/** Enquiry inbox. The contact form opens the visitor's mail client to this address. */
export const CONTACT_EMAIL = 'contact@spsmarbella.com';

/** Sam's phone, also used for the WhatsApp link. */
export const CONTACT_PHONE = '+46 76 250 01 72';
export const CONTACT_PHONE_TEL = '+46762500172';
export const CONTACT_WHATSAPP = 'https://wa.me/46762500172';

/**
 * Marbella office location, used for LocalBusiness structured data.
 *
 * Google weighs name/address/phone consistency between the site and the
 * Google Business Profile when ranking local results, so these values must
 * match the GBP listing character for character. Any field left empty is
 * omitted from the schema rather than guessed — a wrong address is worse
 * than no address.
 */
export const BUSINESS_ADDRESS = {
  streetAddress: '',
  locality: 'Marbella',
  region: 'Malaga',
  postalCode: '',
  /** ISO 3166-1 alpha-2. */
  country: 'ES',
} as const;

/** Decimal degrees taken from the Google Business Profile pin. Empty = omitted. */
export const BUSINESS_GEO = {
  latitude: '',
  longitude: '',
} as const;

/**
 * Public profile URLs for the schema `sameAs` array — Google Business Profile,
 * Instagram, Facebook, LinkedIn. These tie the website to the GBP entity.
 */
export const BUSINESS_PROFILES: readonly string[] = [];

/**
 * Spanish contact number for the Marbella office. CONTACT_PHONE is a +46
 * Swedish mobile, which gives Google no Spain signal; set this to the +34
 * number on the Google Business Profile and it is preferred in the schema.
 */
export const CONTACT_PHONE_ES = '';

/**
 * Division photography in /public/assets.
 * Shared by service-page heroes and homepage section tiles.
 */
export const image = {
  hero: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=88',
  architecture: '/assets/home-villa.jpg',
  construction: '/assets/home-living.jpg',
  interiors: '/assets/home-feature.jpg',
  development: '/assets/development.png',
  project1: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1300&q=85',
  project2: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1300&q=85',
  project3: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1300&q=85',
  project4: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1300&q=85',
  project5: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1300&q=85',
  project6: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1300&q=85',
} as const;

export type ImageKey = keyof typeof image;

/** [imageKey, serviceCategory] — order matters, it drives the grid offsets. */
export const PROJECT_DATA: readonly (readonly [ImageKey, ServiceKey])[] = [
  ['project1', 'architecture'],
  ['project2', 'interiors'],
  ['project3', 'construction'],
  ['project4', 'development'],
  ['project5', 'interiors'],
  ['project6', 'architecture'],
];

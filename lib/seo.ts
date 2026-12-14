import type { Metadata } from 'next';
import type { Language } from '@/lib/i18n';
import type { RouteKey, ServiceKey } from '@/lib/i18n/types';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_ES,
  BUSINESS_ADDRESS,
  BUSINESS_GEO,
  BUSINESS_PROFILES,
} from '@/lib/site';
import {
  LANDING_SLUGS,
  type LandingSlug,
  localizedHref,
  localizedLandingHref,
  allLocales,
} from '@/lib/i18n/paths';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.spsmarbella.com').replace(/\/$/, '');

type PageSeo = { title: string; description: string };

const PAGE_SEO: Record<Language, Record<RouteKey, PageSeo>> = {
  en: {
    home: {
      title: 'SPS Marbella | Luxury Renovations & Construction in Marbella',
      description:
        'Luxury villa renovations, new builds, architecture and interior design in Marbella and Costa del Sol. One experienced team from concept to completion.',
    },
    construction: {
      title: 'Villa Renovation & Construction Marbella | SPS',
      description:
        'Complete villa and apartment renovations and new builds in Marbella, coordinated from the first site decisions through to handover.',
    },
    architecture: {
      title: 'Architecture & Villa Design Marbella | SPS',
      description:
        'Architectural concepts, drawings and licence support for villas in Marbella and the Costa del Sol.',
    },
    interiors: {
      title: 'Luxury Interior Design Marbella | SPS',
      description:
        'Bespoke interiors and custom joinery for luxury homes in Marbella — designed and delivered with the build.',
    },
    development: {
      title: 'Property Development Marbella | SPS',
      description:
        'Considered property development in Marbella — from opportunity to a completed, well-built home.',
    },
    projects: {
      title: 'Luxury Villa Renovation Projects | SPS Marbella',
      description:
        'Selected villa renovations, extensions and interior projects by SPS Marbella across Marbella and Costa del Sol.',
    },
    about: {
      title: 'About SPS Marbella – Construction Company',
      description:
        'SPS Marbella brings architecture, construction, interiors and development together through one experienced point of contact. Founded by Sam Kader.',
    },
    contact: {
      title: 'Contact SPS Marbella – Construction & Renovation',
      description:
        'Contact SPS Marbella to discuss villa renovation, new build, architecture or interiors on the Costa del Sol.',
    },
  },
  sv: {
    home: {
      title: 'Byggföretag i Marbella – SPS Marbella',
      description:
        'Svensktalande byggföretag i Marbella och Costa del Sol. Vi erbjuder exklusiva villarenoveringar, nybyggnation, arkitektur och måttanpassad inredning.',
    },
    construction: {
      title: 'Villarenovering & Nybyggnation Marbella | SPS',
      description:
        'Totalrenovering av villor och lägenheter samt nybyggnation i Marbella — samordnat från första beslut till överlämning.',
    },
    architecture: {
      title: 'Arkitektur & Villadesign Marbella | SPS',
      description:
        'Arkitektkoncept, ritningar och bygglovsstöd för villor i Marbella och Costa del Sol.',
    },
    interiors: {
      title: 'Exklusiv Inredning & Specialsnickerier Marbella',
      description:
        'Skräddarsydd inredning och specialsnickerier för lyxhem i Marbella — designat och levererat tillsammans med bygget.',
    },
    development: {
      title: 'Fastighetsutveckling Marbella | SPS',
      description:
        'Genomtänkt fastighetsutveckling i Marbella — från möjlighet till ett färdigt, välbyggt hem.',
    },
    projects: {
      title: 'Referensprojekt – SPS Marbella',
      description:
        'Utvalda villarenoveringar, tillbyggnader och inredningsprojekt av SPS Marbella i Marbella och Costa del Sol.',
    },
    about: {
      title: 'Om SPS Marbella – Svensktalande byggföretag',
      description:
        'SPS Marbella samlar arkitektur, byggnation, inredning och projektutveckling under en erfaren kontaktperson. Grundat av Sam Kader.',
    },
    contact: {
      title: 'Kontakta SPS Marbella – Bygg & Renovering',
      description:
        'Kontakta SPS Marbella för villarenovering, nybyggnation, arkitektur eller inredning på Costa del Sol.',
    },
  },
  es: {
    home: {
      title: 'Construcción y Renovación de Lujo en Marbella | SPS',
      description:
        'Renovaciones de villas de lujo, obra nueva, arquitectura e interiorismo en Marbella y la Costa del Sol. Un equipo experto de principio a fin.',
    },
    construction: {
      title: 'Renovación y Construcción de Villas Marbella | SPS',
      description:
        'Reformas integrales de villas y apartamentos y obra nueva en Marbella, coordinadas hasta la entrega.',
    },
    architecture: {
      title: 'Arquitectura y Diseño de Villas Marbella | SPS',
      description:
        'Conceptos arquitectónicos, planos y apoyo de licencias para villas en Marbella y la Costa del Sol.',
    },
    interiors: {
      title: 'Diseño de Interiores de Lujo Marbella | SPS',
      description:
        'Interiorismo a medida y carpintería personalizada para viviendas de lujo en Marbella.',
    },
    development: {
      title: 'Desarrollo Inmobiliario Marbella | SPS',
      description:
        'Desarrollo inmobiliario considerado en Marbella — de la oportunidad a un hogar bien construido.',
    },
    projects: {
      title: 'Proyectos de Renovación de Villas | SPS Marbella',
      description:
        'Proyectos seleccionados de renovación, ampliación e interiores por SPS Marbella.',
    },
    about: {
      title: 'Sobre SPS Marbella – Empresa de Construcción',
      description:
        'SPS Marbella une arquitectura, construcción, interiores y desarrollo con un único interlocutor. Fundada por Sam Kader.',
    },
    contact: {
      title: 'Contacto SPS Marbella – Construcción y Renovación',
      description:
        'Contacte con SPS Marbella para renovación de villas, obra nueva, arquitectura o interiores en la Costa del Sol.',
    },
  },
};

export const HOME_SEO = PAGE_SEO.en.home;

export const HOME_KEYWORDS = [
  'Construction company Marbella',
  'Villa renovation Marbella',
  'Luxury renovation Marbella',
  'Builders Marbella',
  'Villa construction Marbella',
  'Builders Costa del Sol',
  'Interior design Marbella',
  'Home renovation Marbella',
  'Luxury villa builders Marbella',
  'Turnkey renovation Marbella',
  'Swedish builders Marbella',
  'Property development Marbella',
  'SPS Marbella',
] as const;

export function pageSeo(locale: Language, route: RouteKey): PageSeo {
  return PAGE_SEO[locale][route];
}

/**
 * hreflang values per locale, most specific first.
 *
 * Region-qualified tags are what target Spain: bare `es` competes across every
 * Spanish-speaking market, so `es-ES` is listed alongside it. English stays
 * unqualified because it serves the international audience, and is also
 * x-default.
 */
const HREFLANG_TAGS: Record<Language, readonly string[]> = {
  en: ['en'],
  es: ['es-ES', 'es'],
  sv: ['sv-SE', 'sv'],
};

/** Open Graph wants language_TERRITORY, not a bare language code. */
const OG_LOCALES: Record<Language, string> = {
  en: 'en_GB',
  es: 'es_ES',
  sv: 'sv_SE',
};

/** Maps each locale's URL for a route onto all of its hreflang tags. */
export function hreflangLanguages(hrefFor: (locale: Language) => string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of allLocales()) {
    for (const tag of HREFLANG_TAGS[locale]) {
      languages[tag] = hrefFor(locale);
    }
  }
  languages['x-default'] = hrefFor('en');
  return languages;
}

export function buildPageMetadata(locale: Language, route: RouteKey): Metadata {
  const seo = pageSeo(locale, route);
  const path = localizedHref(locale, route);
  const languages = hreflangLanguages((lang) => localizedHref(lang, route));

  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: locale === 'en' ? [...HOME_KEYWORDS] : undefined,
    alternates: {
      canonical: path,
      languages,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: path,
      locale: OG_LOCALES[locale],
      alternateLocale: allLocales()
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALES[l]),
    },
    twitter: {
      title: seo.title,
      description: seo.description,
    },
  };
}

export function landingHreflang(slug: LandingSlug): Record<string, string> {
  return hreflangLanguages((locale) => localizedLandingHref(locale, slug));
}

/** Stable @id so every page refers to one business entity, not a new one each time. */
const BUSINESS_ID = `${siteUrl}/#business`;

/** PostalAddress, omitting any field left unset in lib/site.ts. */
function postalAddress() {
  const { streetAddress, locality, region, postalCode, country } = BUSINESS_ADDRESS;
  const address: Record<string, string> = { '@type': 'PostalAddress' };
  if (streetAddress) address.streetAddress = streetAddress;
  if (locality) address.addressLocality = locality;
  if (region) address.addressRegion = region;
  if (postalCode) address.postalCode = postalCode;
  if (country) address.addressCountry = country;
  return address;
}

function geoCoordinates() {
  const { latitude, longitude } = BUSINESS_GEO;
  if (!latitude || !longitude) return undefined;
  return { '@type': 'GeoCoordinates', latitude, longitude };
}

/** The Spanish number is preferred when set — a +46 number gives Google no Spain signal. */
function businessPhones(): string[] {
  return [CONTACT_PHONE_ES, CONTACT_PHONE].filter(Boolean);
}

export function homeBusinessJsonLd() {
  const geo = geoCoordinates();
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'GeneralContractor', 'HomeAndConstructionBusiness'],
    '@id': BUSINESS_ID,
    name: 'SPS Marbella',
    url: siteUrl,
    logo: `${siteUrl}/assets/sps-logo-mark.png`,
    image: `${siteUrl}/assets/sps-hero-selected-clean.png`,
    description: HOME_SEO.description,
    email: CONTACT_EMAIL,
    telephone: businessPhones()[0],
    ...(businessPhones().length > 1 ? { contactPoint: businessPhones().map((telephone) => ({
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone,
      availableLanguage: ['en', 'sv', 'es'],
    })) } : {}),
    address: postalAddress(),
    ...(geo ? { geo } : {}),
    ...(BUSINESS_PROFILES.length ? { sameAs: [...BUSINESS_PROFILES] } : {}),
    areaServed: [
      { '@type': 'City', name: 'Marbella' },
      { '@type': 'AdministrativeArea', name: 'Costa del Sol' },
      { '@type': 'Country', name: 'Spain' },
    ],
    knowsLanguage: ['en', 'sv', 'es'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'SPS Marbella services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Architecture' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Construction' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Interiors' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Development' } },
      ],
    },
  };
}

/**
 * Service schema for a division page, tied to the business entity by @id and
 * scoped to Marbella / Costa del Sol so the page carries its own local signal
 * rather than relying on the homepage alone.
 */
export function serviceJsonLd(locale: Language, route: ServiceKey) {
  const seo = pageSeo(locale, route);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl}${localizedHref(locale, route)}#service`,
    name: seo.title,
    description: seo.description,
    serviceType: SERVICE_TYPES[route],
    url: `${siteUrl}${localizedHref(locale, route)}`,
    inLanguage: locale,
    provider: { '@id': BUSINESS_ID },
    areaServed: [
      { '@type': 'City', name: 'Marbella' },
      { '@type': 'AdministrativeArea', name: 'Costa del Sol' },
    ],
  };
}

const SERVICE_TYPES: Record<ServiceKey, string> = {
  architecture: 'Architectural design',
  construction: 'Villa construction and renovation',
  interiors: 'Interior design and joinery',
  development: 'Property development',
};

/** BreadcrumbList for an inner page, using that locale's public URLs. */
export function breadcrumbJsonLd(locale: Language, route: RouteKey, label: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'SPS Marbella',
        item: `${siteUrl}${localizedHref(locale, 'home')}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: label,
        item: `${siteUrl}${localizedHref(locale, route)}`,
      },
    ],
  };
}

export function siteBaseUrl() {
  return siteUrl;
}

export { LANDING_SLUGS };

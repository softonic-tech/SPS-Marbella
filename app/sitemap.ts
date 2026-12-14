import type { MetadataRoute } from 'next';
import { LANGUAGES } from '@/lib/i18n';
import {
  LANDING_SLUGS,
  ROUTE_KEYS,
  localizedHref,
  localizedLandingHref,
} from '@/lib/i18n/paths';
import { siteBaseUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LANGUAGES) {
    for (const route of ROUTE_KEYS) {
      const path = localizedHref(locale, route);
      entries.push({
        url: new URL(path, siteBaseUrl()).toString(),
        lastModified,
        changeFrequency: 'monthly',
        priority: route === 'home' ? 1 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            LANGUAGES.map((lang) => [lang, new URL(localizedHref(lang, route), siteBaseUrl()).toString()]),
          ),
        },
      });
    }

    for (const slug of LANDING_SLUGS) {
      const path = localizedLandingHref(locale, slug);
      entries.push({
        url: new URL(path, siteBaseUrl()).toString(),
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: {
          languages: Object.fromEntries(
            LANGUAGES.map((lang) => [
              lang,
              new URL(localizedLandingHref(lang, slug), siteBaseUrl()).toString(),
            ]),
          ),
        },
      });
    }
  }

  return entries;
}

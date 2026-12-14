import type { MetadataRoute } from 'next';
import { LANGUAGES } from '@/lib/i18n';
import {
  LANDING_SLUGS,
  ROUTE_KEYS,
  localizedHref,
  localizedLandingHref,
} from '@/lib/i18n/paths';
import { hreflangLanguages, siteBaseUrl } from '@/lib/seo';

/**
 * Bump this when page copy actually changes.
 *
 * Previously this was `new Date()`, which stamped every URL with the build
 * time — so each deploy told Google all 42 pages had changed, whether they
 * had or not, and Google learns to ignore a lastmod that is never stable.
 */
const CONTENT_LAST_UPDATED = new Date('2026-12-14T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_LAST_UPDATED;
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
          // Same tags as the <head> hreflang — Google requires the two to agree.
          languages: hreflangLanguages((lang) =>
            new URL(localizedHref(lang, route), siteBaseUrl()).toString(),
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
          languages: hreflangLanguages((lang) =>
            new URL(localizedLandingHref(lang, slug), siteBaseUrl()).toString(),
          ),
        },
      });
    }
  }

  return entries;
}

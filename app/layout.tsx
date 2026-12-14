import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { siteBaseUrl } from '@/lib/seo';

// Stylesheet order mirrors the cascade of the approved index.html.
// Do not reorder — several blocks deliberately override earlier ones.
import '@/styles/01-base.css';
import '@/styles/02-sections.css';
import '@/styles/03-pages.css';
import '@/styles/04-about.css';
import '@/styles/05-utilities.css';
import '@/styles/06-responsive.css';
import '@/styles/07-editorial-header-hero.css';
import '@/styles/08-home-editorial.css';
import '@/styles/09-editorial-responsive.css';
import '@/styles/10-final-overrides.css';
import '@/styles/12-projects.css';
import '@/styles/13-motion.css';

// Single source of truth (lib/seo.ts) so a missing env var can never ship
// localhost canonicals and hreflang to production.
const siteUrl = siteBaseUrl();

const description =
  'Luxury villa renovations, new builds, architecture and interior design in Marbella and Costa del Sol. One experienced team from concept to completion.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'SPS Marbella | Luxury Renovations & Construction in Marbella',
    template: '%s | SPS Marbella',
  },
  description,
  applicationName: 'SPS Marbella',
  keywords: [
    'SPS Marbella',
    'Construction company Marbella',
    'Villa renovation Marbella',
    'Luxury renovation Marbella',
    'Builders Marbella',
    'Interior design Marbella',
    'Property development Marbella',
    'Builders Costa del Sol',
  ],
  authors: [{ name: 'SPS Marbella' }],
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: 'website',
    siteName: 'SPS Marbella',
    title: 'SPS Marbella | Luxury Renovations & Construction in Marbella',
    description,
    locale: 'en',
    alternateLocale: ['es', 'sv'],
    url: '/',
    images: [
      {
        url: '/assets/sps-hero-selected-clean.png',
        width: 1672,
        height: 941,
        alt: 'SPS Marbella — luxury construction and villa renovation in Marbella',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SPS Marbella | Luxury Renovations & Construction in Marbella',
    description,
    images: ['/assets/sps-hero-selected-clean.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f5f1e9',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headerStore = await headers();
  const locale = headerStore.get('x-locale') ?? 'en';

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

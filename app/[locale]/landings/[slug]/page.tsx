import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/ui/PageHero';
import SoftImage from '@/components/ui/SoftImage';
import { isLanguage, type Language } from '@/lib/i18n';
import { LANDING_SLUGS, localizedHref, localizedLandingHref, type LandingSlug } from '@/lib/i18n/paths';
import { getLandingPage } from '@/lib/landing-pages';
import { landingHreflang, siteBaseUrl } from '@/lib/seo';
import { image } from '@/lib/site';

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ['en', 'sv', 'es']) {
    for (const slug of LANDING_SLUGS) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLanguage(raw)) return {};
  const page = getLandingPage(slug);
  if (!page) return {};
  const locale = raw as Language;
  const copy = page.copy[locale];
  const path = localizedLandingHref(locale, page.slug);
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: {
      canonical: path,
      languages: landingHreflang(page.slug),
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: path,
    },
  };
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLanguage(raw)) notFound();
  const page = getLandingPage(slug);
  if (!page) notFound();

  const locale = raw as Language;
  const copy = page.copy[locale];
  const hero = image[page.service];
  const contactHref = localizedHref(locale, 'contact');
  const serviceHref = localizedHref(locale, page.service);

  return (
    <>
      <PageHero eyebrow="SPS Marbella" title={copy.h1} description={copy.lead} />

      <SoftImage
        className="page-image"
        src={hero}
        alt={copy.h1}
        width={1920}
        height={1200}
        sizes="100vw"
        priority
      />

      <section className="section">
        <div className="shell content-split">
          <h2 className="serif">{copy.lead}</h2>
          <div>
            {copy.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <div className="detail-list">
              {copy.bullets.map((bullet) => (
                <div className="detail-item" key={bullet}>
                  {bullet}
                </div>
              ))}
            </div>
            <p style={{ marginTop: 28 }}>
              <Link className="btn dark" href={contactHref}>
                {copy.cta}
              </Link>
            </p>
            <p style={{ marginTop: 18 }}>
              <Link className="text-link" href={serviceHref}>
                SPS · {page.service}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: copy.h1,
            description: copy.description,
            provider: {
              '@type': 'HomeAndConstructionBusiness',
              name: 'SPS Marbella',
              url: siteBaseUrl(),
            },
            areaServed: ['Marbella', 'Costa del Sol'],
            url: `${siteBaseUrl()}${localizedLandingHref(locale, page.slug as LandingSlug)}`,
          }),
        }}
      />
    </>
  );
}

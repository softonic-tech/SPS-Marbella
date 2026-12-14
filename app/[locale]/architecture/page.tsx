import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServicePage from '@/components/services/ServicePage';
import JsonLd from '@/components/seo/JsonLd';
import { dictionaries, isLanguage, type Language } from '@/lib/i18n';
import { breadcrumbJsonLd, buildPageMetadata, serviceJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) return {};
  return buildPageMetadata(raw as Language, 'architecture');
}

export default async function ArchitecturePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) notFound();
  const locale = raw as Language;

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(locale, 'architecture'),
          breadcrumbJsonLd(locale, 'architecture', dictionaries[locale].nav.architecture),
        ]}
      />
      <ServicePage service="architecture" />
    </>
  );
}

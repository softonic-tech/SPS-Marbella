import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServicePage from '@/components/services/ServicePage';
import { isLanguage, type Language } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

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
  return <ServicePage service="architecture" />;
}

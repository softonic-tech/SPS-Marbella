import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AboutQuote from '@/components/about/AboutQuote';
import AboutSection from '@/components/about/AboutSection';
import AboutStory from '@/components/about/AboutStory';
import FounderProfile from '@/components/about/FounderProfile';
import { isLanguage, type Language } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) return {};
  return buildPageMetadata(raw as Language, 'about');
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) notFound();
  return (
    <>
      <AboutSection />
      <FounderProfile />
      <AboutStory />
      <AboutQuote />
    </>
  );
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HeroSection from '@/components/home/HeroSection';
import HomeContact from '@/components/home/HomeContact';
import HomeFeature from '@/components/home/HomeFeature';
import HomeIntro from '@/components/home/HomeIntro';
import HomeMethod from '@/components/home/HomeMethod';
import HomeProjects from '@/components/home/HomeProjects';
import HomeServices from '@/components/home/HomeServices';
import JsonLd from '@/components/seo/JsonLd';
import { isLanguage, type Language } from '@/lib/i18n';
import { buildPageMetadata, homeBusinessJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) return {};
  return buildPageMetadata(raw as Language, 'home');
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) notFound();

  return (
    <>
      <JsonLd data={homeBusinessJsonLd()} />

      <link
        rel="preload"
        as="image"
        href="/assets/sps-hero-selected-clean.png"
        media="(min-width: 781px)"
      />
      <link
        rel="preload"
        as="image"
        href="/assets/sps-hero-mobile-selected.png"
        media="(max-width: 780px)"
      />

      <HeroSection />

      <div className="home-editorial">
        <HomeIntro />
        <HomeServices />
        <HomeFeature />
        <HomeMethod />
        <HomeProjects />
        <HomeContact />
      </div>
    </>
  );
}

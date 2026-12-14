import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectsGallery from '@/components/projects/ProjectsGallery';
import { isLanguage, type Language } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) return {};
  return buildPageMetadata(raw as Language, 'projects');
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) notFound();
  return <ProjectsGallery />;
}

import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import RouteProgress from '@/components/ui/RouteProgress';
import { LanguageProvider } from '@/lib/LanguageContext';
import { isLanguage, LANGUAGES, type Language } from '@/lib/i18n';

export function generateStaticParams() {
  return LANGUAGES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) notFound();
  const locale = raw as Language;

  return (
    <LanguageProvider initialLang={locale}>
      <RouteProgress />
      <Header />
      <main id="app">{children}</main>
    </LanguageProvider>
  );
}

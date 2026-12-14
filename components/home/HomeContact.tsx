'use client';

import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { useLanguage } from '@/lib/LanguageContext';
import { useLocalizedHref } from '@/lib/useLocalizedHref';

export default function HomeContact() {
  const { t } = useLanguage();
  const { href } = useLocalizedHref();

  return (
    <section className="home-contact">
      <Reveal className="shell">
        <span className="home-index">{t.contactEyebrow}</span>
        <h2>{t.contactHeadline}</h2>
        <p>{t.contactBody}</p>
        <Link className="text-link" href={href('contact')}>
          {t.contactCta}
        </Link>
      </Reveal>
    </section>
  );
}

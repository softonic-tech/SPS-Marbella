'use client';

import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { useLanguage } from '@/lib/LanguageContext';
import { useLocalizedHref } from '@/lib/useLocalizedHref';

export default function HomeIntro() {
  const { t } = useLanguage();
  const { href } = useLocalizedHref();

  return (
    <section className="home-intro">
      <Reveal className="shell home-intro-grid">
        <div>
          <span className="home-index">{t.introEyebrow}</span>
          <h1>{t.homeH1}</h1>
          <p className="home-intro-lead">{t.introTitle}</p>
        </div>
        <div className="home-intro-copy">
          <p>{t.introText}</p>
          <Link className="text-link" href={href('about')}>
            {t.discover}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

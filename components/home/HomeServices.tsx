'use client';

import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { useLanguage } from '@/lib/LanguageContext';
import { useLocalizedHref } from '@/lib/useLocalizedHref';
import { SERVICE_KEYS } from '@/lib/site';

export default function HomeServices() {
  const { t } = useLanguage();
  const { href } = useLocalizedHref();

  return (
    <section className="home-services">
      <div className="shell">
        <Reveal className="home-section-top">
          <div>
            <span className="home-index">{t.explore}</span>
            <h2>{t.servicesTitle}</h2>
          </div>
          <p>{t.servicesDesc}</p>
        </Reveal>

        <Reveal className="simple-services">
          {SERVICE_KEYS.map((key) => (
            <Link className="simple-service" href={href(key)} key={key}>
              <h3>{t.nav[key]}</h3>
              <p>{t.services[key].lead}</p>
              <span className="go">—</span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

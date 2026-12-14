'use client';

import ArrowButton from '@/components/ui/ArrowButton';
import ContactBand from '@/components/ui/ContactBand';
import PageHero from '@/components/ui/PageHero';
import SoftImage from '@/components/ui/SoftImage';
import { useLanguage } from '@/lib/LanguageContext';
import { useLocalizedHref } from '@/lib/useLocalizedHref';
import { image } from '@/lib/site';
import type { ServiceKey } from '@/lib/i18n/types';

const SERVICE_IMAGE_SIZE: Record<ServiceKey, { width: number; height: number }> = {
  architecture: { width: 1920, height: 1440 },
  construction: { width: 1920, height: 1440 },
  interiors: { width: 1920, height: 1280 },
  development: { width: 1913, height: 822 },
};

/** One of the four division pages — Architecture, Construction, Interiors, Development. */
export default function ServicePage({ service }: { service: ServiceKey }) {
  const { t } = useLanguage();
  const { href } = useLocalizedHref();
  const s = t.services[service];
  const size = SERVICE_IMAGE_SIZE[service];

  return (
    <>
      <PageHero eyebrow={s.k} title={s.title} description={s.lead} />

      <SoftImage
        className="page-image"
        src={image[service]}
        alt={s.title}
        width={size.width}
        height={size.height}
        sizes="100vw"
        priority
      />

      <section className="section">
        <div className="shell content-split">
          <h2 className="serif">{s.lead}</h2>
          <div>
            <p>{s.body}</p>
            <div className="detail-list">
              {s.bullets.map((bullet) => (
                <div className="detail-item" key={bullet}>
                  {bullet}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {service === 'development' && (
        <section className="investor-callout">
          <div className="eyebrow">{t.nav.development}</div>
          <h2 className="serif">{t.investorTitle}</h2>
          <p>{t.investorText}</p>
          <ArrowButton href={href('contact')}>{t.contactUs}</ArrowButton>
        </section>
      )}

      <ContactBand />
    </>
  );
}

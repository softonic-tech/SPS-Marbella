'use client';

import ArrowButton from './ArrowButton';
import { useLanguage } from '@/lib/LanguageContext';
import { useLocalizedHref } from '@/lib/useLocalizedHref';

/**
 * Dark call-to-action band that closes the inner pages.
 * The approved service pages show the headline and the button only; passing
 * `withBody` adds the supporting paragraph used by the long-form layout.
 */
export default function ContactBand({ withBody = false }: { withBody?: boolean }) {
  const { t } = useLanguage();
  const { href } = useLocalizedHref();
  const contactHref = href('contact');

  return (
    <section className="contact-band">
      <div className="shell band-inner">
        <div>
          <div className="eyebrow">{t.contactEyebrow}</div>
          <h2 className="serif">{t.contactHeadline}</h2>
        </div>
        {withBody ? (
          <div>
            <p>{t.contactBody}</p>
            <ArrowButton href={contactHref}>{t.contactUs}</ArrowButton>
          </div>
        ) : (
          <ArrowButton href={contactHref}>{t.contactUs}</ArrowButton>
        )}
      </div>
    </section>
  );
}

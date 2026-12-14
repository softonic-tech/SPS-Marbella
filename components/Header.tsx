'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '@/lib/LanguageContext';
import { useLocalizedHref } from '@/lib/useLocalizedHref';
import { parsePublicPath } from '@/lib/i18n/paths';
import { HEADER_BRAND, NAV_ROUTES } from '@/lib/site';

/**
 * Site header.
 *
 * `home-view` marks the landing page so the menu can drop over the hero.
 */
export default function Header() {
  const { t } = useLanguage();
  const { href } = useLocalizedHref();
  const pathname = usePathname();
  const { route, landingSlug } = parsePublicPath(pathname);
  const isHome = route === 'home' && !landingSlug;

  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const menuOpen = openedOn === pathname;

  if (pathname.startsWith('/admin')) return null;

  return (
    <header className={isHome ? 'site-header home-view' : 'site-header'}>
      <div className="shell header-inner">
        <Link className="brand" href={href('home')} aria-label="SPS Marbella home">
          {HEADER_BRAND === 'logo' ? (
            <Image
              src="/assets/sps-logo-mark.png"
              alt="SPS Marbella"
              width={750}
              height={425}
              priority
            />
          ) : (
            <>
              <span className="brand-mark">SPS</span>
              <span className="brand-city">MARBELLA</span>
            </>
          )}
        </Link>

        <nav
          className={menuOpen ? 'main-nav open' : 'main-nav'}
          id="mainNav"
          aria-label="Main navigation"
        >
          {NAV_ROUTES.map((key) => {
            const active = key === 'home' ? isHome : key === route && !landingSlug;
            return (
              <Link
                key={key}
                href={href(key)}
                data-route={key}
                className={active ? 'active' : undefined}
                aria-current={active ? 'page' : undefined}
              >
                {t.nav[key]}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <LanguageSwitcher />
          <Link className="header-contact" href={href('contact')}>
            {t.nav.contact}
          </Link>
          <button
            type="button"
            className={menuOpen ? 'menu-toggle open' : 'menu-toggle'}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mainNav"
            onClick={() => setOpenedOn((opened) => (opened === pathname ? null : pathname))}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}

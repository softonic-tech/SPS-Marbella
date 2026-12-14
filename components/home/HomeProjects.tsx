'use client';

import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import SoftImage from '@/components/ui/SoftImage';
import { useLanguage } from '@/lib/LanguageContext';
import { useLocalizedHref } from '@/lib/useLocalizedHref';
import type { ServiceKey } from '@/lib/i18n/types';
import { image } from '@/lib/site';

/** Same assets as each service page hero (`image[service]` in lib/site.ts). */
const FEATURED: readonly {
  src: string;
  width: number;
  height: number;
  category: ServiceKey;
}[] = [
  {
    src: image.architecture,
    width: 1920,
    height: 1440,
    category: 'architecture',
  },
  {
    src: image.interiors,
    width: 1920,
    height: 1280,
    category: 'interiors',
  },
  {
    src: image.construction,
    width: 1920,
    height: 1440,
    category: 'construction',
  },
];

export default function HomeProjects() {
  const { t } = useLanguage();
  const { href } = useLocalizedHref();

  return (
    <section className="home-projects">
      <div className="shell">
        <Reveal className="home-section-top">
          <div>
            <span className="home-index">{t.nav.projects}</span>
            <h2>{t.projectsTitle}</h2>
          </div>
          <p>{t.projectsDesc}</p>
        </Reveal>

        <div className="home-project-grid">
          {FEATURED.map((project, i) => (
            <Reveal as="article" className="home-project" key={project.src}>
              <Link href={href(project.category)}>
                <SoftImage
                  src={project.src}
                  alt={t.projectLabels[i]}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 780px) 100vw, 33vw"
                />
                <span className="home-project-caption">
                  <strong>{t.projectLabels[i]}</strong>
                  <span>{t.nav[project.category]}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Link className="text-link home-projects-more" href={href('projects')}>
          {t.allProjects}
        </Link>
      </div>
    </section>
  );
}

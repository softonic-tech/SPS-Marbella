'use client';

import { useEffect, useMemo, useState } from 'react';
import PageHero from '@/components/ui/PageHero';
import SoftImg from '@/components/ui/SoftImg';
import { useLanguage } from '@/lib/LanguageContext';
import type { ServiceKey } from '@/lib/i18n/types';
import {
  CLIENT_PROJECTS,
  type ClientProject,
  type ProjectStage,
} from '@/lib/projects';
import { SERVICE_KEYS } from '@/lib/site';

type Filter = 'all' | ServiceKey;

/** UI tabs: Before → During → After. Media tagged `photos` shows under After. */
const STAGE_TABS = ['before', 'during', 'after'] as const;
type StageTab = (typeof STAGE_TABS)[number];
const STAGE_PREFERENCE: readonly StageTab[] = ['after', 'during', 'before'];

function displayStage(stage: ProjectStage): StageTab {
  return stage === 'photos' ? 'after' : stage;
}

function stagesOf(project: ClientProject): StageTab[] {
  const present = new Set(project.media.map((item) => displayStage(item.stage)));
  return STAGE_TABS.filter((stage) => present.has(stage));
}

function preferredStage(stages: readonly StageTab[]): StageTab {
  return STAGE_PREFERENCE.find((stage) => stages.includes(stage)) ?? stages[0];
}

export default function ProjectsGallery() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>('all');
  const [activeId, setActiveId] = useState(CLIENT_PROJECTS[0].id);
  const [stage, setStage] = useState<StageTab>(() => preferredStage(stagesOf(CLIENT_PROJECTS[0])));
  const [lightbox, setLightbox] = useState<number | null>(null);

  const usedCategories = useMemo(
    () => new Set(CLIENT_PROJECTS.map((project) => project.category)),
    [],
  );
  // Construction / Interiors chips hidden per client request; keep All (+ any other services).
  const filters = useMemo(
    () =>
      (['all', ...SERVICE_KEYS] as const).filter(
        (key) =>
          key === 'all' ||
          (usedCategories.has(key) && key !== 'construction' && key !== 'interiors'),
      ),
    [usedCategories],
  );
  const visible = useMemo(
    () => CLIENT_PROJECTS.filter((project) => filter === 'all' || project.category === filter),
    [filter],
  );
  const active = visible.find((project) => project.id === activeId) ?? visible[0];
  const stages = active ? stagesOf(active) : [];
  const currentStage = active && stages.includes(stage) ? stage : stages[0];
  const shown = active
    ? active.media.filter((item) => displayStage(item.stage) === currentStage)
    : [];
  const images = shown.filter((item) => item.kind === 'image');

  useEffect(() => {
    if (lightbox == null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
      if (event.key === 'ArrowRight') setLightbox((index) => (index == null ? index : (index + 1) % images.length));
      if (event.key === 'ArrowLeft') {
        setLightbox((index) => (index == null ? index : (index - 1 + images.length) % images.length));
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, images.length]);

  function openProject(project: ClientProject) {
    setActiveId(project.id);
    setStage(preferredStage(stagesOf(project)));
    setLightbox(null);
  }

  const lightboxImage = lightbox != null ? images[lightbox] : undefined;

  return (
    <>
      <PageHero eyebrow={t.projectPage.k} title={t.projectPage.title} description={t.projectPage.desc} />

      <section className="section">
        <div className="shell">
          {filters.length > 1 ? (
            <div className="filters">
              {filters.map((key) => {
                const label = key === 'all' ? t.filters[0] : t.nav[key];
                return (
                  <button
                    key={key}
                    type="button"
                    className={key === filter ? 'active' : undefined}
                    aria-pressed={key === filter}
                    onClick={() => {
                      setFilter(key);
                      const next = CLIENT_PROJECTS.find(
                        (project) => key === 'all' || project.category === key,
                      );
                      if (next) openProject(next);
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          ) : null}

          {active ? (
            <div className="project-studio">
              <ul className="project-index">
                {visible.map((project) => (
                  <li key={project.id}>
                    <button
                      type="button"
                      className={project.id === active.id ? 'active' : undefined}
                      aria-pressed={project.id === active.id}
                      onClick={() => openProject(project)}
                    >
                      <span className="project-index-thumb soft-media">
                        <SoftImg src={`/project-thumbs/${project.id}.jpg`} alt="" />
                      </span>
                      <span className="project-index-copy">
                        <strong>{project.name}</strong>
                        <span>{t.projectKinds[project.kind]}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              <div key={active.id} className="media-swap">
                <div className="project-hero-photo soft-media">
                  <SoftImg src={active.cover} alt={active.name} fetchPriority="high" />
                </div>
                <div className="project-hero-copy">
                  <span className="eyebrow">{t.nav[active.category]}</span>
                  <h2>{active.name}</h2>
                  <div className="project-hero-meta">
                    <span>{t.projectKinds[active.kind]}</span>
                    <span>
                      {shown.length} · {t.projectStudio[currentStage]}
                    </span>
                  </div>
                </div>

                {stages.length > 1 && (
                  <div className="project-stage" role="tablist" aria-label={active.name}>
                    {stages.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={item === currentStage ? 'active' : undefined}
                        aria-pressed={item === currentStage}
                        onClick={() => {
                          setStage(item);
                          setLightbox(null);
                        }}
                      >
                        {t.projectStudio[item]}
                      </button>
                    ))}
                  </div>
                )}

                <div className="project-grid media-swap" key={currentStage}>
                  {shown.map((item) =>
                    item.kind === 'video' ? (
                      <div className="project-video" key={item.src}>
                        <video src={item.src} controls playsInline preload="none" />
                      </div>
                    ) : (
                      <button
                        key={item.src}
                        type="button"
                        className="project-shot soft-media"
                        onClick={() => setLightbox(images.findIndex((image) => image.src === item.src))}
                      >
                        <SoftImg
                          src={item.src}
                          alt={`${active.name}, ${t.projectStudio[currentStage]}`}
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>
          ) : (
            <p className="project-empty">{t.projectStudio.empty}</p>
          )}
        </div>
      </section>

      {lightboxImage && active && (
        <div className="project-lightbox" role="dialog" aria-modal="true" aria-label={active.name}>
          <div className="project-lightbox-bar">
            <span>
              {active.name} · {t.projectStudio[currentStage]}
            </span>
            <button type="button" onClick={() => setLightbox(null)}>
              {t.projectStudio.close}
            </button>
          </div>
          <div className="project-lightbox-frame soft-media">
            <SoftImg
              key={lightboxImage.src}
              src={lightboxImage.src}
              alt={`${active.name}, ${t.projectStudio[currentStage]}`}
              decoding="async"
            />
          </div>
          <div className="project-lightbox-nav">
            <button
              type="button"
              onClick={() => setLightbox((index) => (index == null ? index : (index - 1 + images.length) % images.length))}
            >
              {t.projectStudio.previous}
            </button>
            <span>
              {(lightbox ?? 0) + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => setLightbox((index) => (index == null ? index : (index + 1) % images.length))}
            >
              {t.projectStudio.next}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

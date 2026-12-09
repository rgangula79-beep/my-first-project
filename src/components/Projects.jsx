import { useEffect, useState } from 'react';
import { MIGNONS_PROJECT } from '../data/portfolioData';
import { ExpandIcon, ExternalLinkIcon } from './Icons';

export default function Projects() {
  const [activeShotId, setActiveShotId] = useState(MIGNONS_PROJECT.screenshots[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeShot =
    MIGNONS_PROJECT.screenshots.find((shot) => shot.id === activeShotId) ||
    MIGNONS_PROJECT.screenshots[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (event.key === 'ArrowRight') {
        const idx = MIGNONS_PROJECT.screenshots.findIndex((s) => s.id === activeShotId);
        const next = MIGNONS_PROJECT.screenshots[(idx + 1) % MIGNONS_PROJECT.screenshots.length];
        setActiveShotId(next.id);
      } else if (event.key === 'ArrowLeft') {
        const idx = MIGNONS_PROJECT.screenshots.findIndex((s) => s.id === activeShotId);
        const prev =
          MIGNONS_PROJECT.screenshots[
            (idx - 1 + MIGNONS_PROJECT.screenshots.length) % MIGNONS_PROJECT.screenshots.length
          ];
        setActiveShotId(prev.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, activeShotId]);

  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 / Featured Project</span>
          <h2 id="projects-heading" className="section-title">
            Selected <span className="gradient-text">frontend work</span>
          </h2>
          <p className="section-desc">
            A responsive website concept designed, coded, and deployed as a practical frontend
            showcase.
          </p>
        </div>

        <article className="glass-card project-showcase">
          <div className="project-info">
            <span className="project-badge">{MIGNONS_PROJECT.badge}</span>
            <h3 className="project-title">{MIGNONS_PROJECT.title}</h3>
            <p className="project-summary">{MIGNONS_PROJECT.summary}</p>

            <div className="project-disclaimer" role="note">
              <strong>Disclosure:</strong> {MIGNONS_PROJECT.disclaimer}
            </div>

            <ul className="project-highlights">
              {MIGNONS_PROJECT.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="tech-row" aria-label="Technologies used">
              {MIGNONS_PROJECT.technologies.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-actions">
              <a
                href={MIGNONS_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <span>Open Live Netlify Demo</span>
                <ExternalLinkIcon className="icon icon--sm" />
              </a>
              <button
                type="button"
                className="btn btn--glass"
                onClick={() => setLightboxOpen(true)}
              >
                <ExpandIcon className="icon icon--sm" />
                <span>Inspect Full Screenshot</span>
              </button>
            </div>
          </div>

          <div className="project-media">
            <div className="shot-tabs" role="tablist" aria-label="Mignon's website screenshots">
              {MIGNONS_PROJECT.screenshots.map((shot) => {
                const selected = shot.id === activeShot.id;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`shot-tab ${selected ? 'shot-tab--active' : ''}`}
                    onClick={() => setActiveShotId(shot.id)}
                  >
                    {shot.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={`shot-stage ${activeShot.id === 'mobile' ? 'shot-stage--mobile' : ''}`}
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open ${activeShot.label} screenshot in full view`}
            >
              <img
                src={activeShot.src}
                alt={activeShot.alt}
                className={`shot-image ${activeShot.id === 'mobile' ? 'shot-image--mobile' : ''}`}
                loading="lazy"
              />
              <span className="shot-zoom-hint">
                <ExpandIcon className="icon icon--xs" />
                <span>Click to zoom · {activeShot.filename}</span>
              </span>
            </button>

            <p className="shot-caption">{activeShot.caption}</p>

            <div className="shot-thumbs" aria-label="Screenshot thumbnails">
              {MIGNONS_PROJECT.screenshots.map((shot) => (
                <button
                  key={shot.id}
                  type="button"
                  className={`shot-thumb ${shot.id === activeShot.id ? 'shot-thumb--active' : ''}`}
                  onClick={() => setActiveShotId(shot.id)}
                  aria-label={`Preview ${shot.label}`}
                >
                  <img src={shot.src} alt="" loading="lazy" />
                  <span>{shot.label}</span>
                </button>
              ))}
            </div>
          </div>
        </article>
      </div>

      {lightboxOpen && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeShot.label} screenshot preview`}
          onClick={() => setLightboxOpen(false)}
        >
          <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__header">
              <div>
                <strong>{MIGNONS_PROJECT.title}</strong>
                <span className="lightbox__meta">
                  {' '}
                  — {activeShot.label} ({activeShot.filename})
                </span>
              </div>
              <button
                type="button"
                className="btn btn--sm btn--glass"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close screenshot preview"
              >
                Close (Esc)
              </button>
            </div>
            <div className="lightbox__body">
              <img src={activeShot.src} alt={activeShot.alt} className="lightbox__img" />
            </div>
            <p className="lightbox__caption">{activeShot.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}

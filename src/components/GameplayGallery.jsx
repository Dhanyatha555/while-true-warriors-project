import { useState, useEffect, useCallback } from 'react';
import { Gamepad2, Maximize2, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GAMEPLAY_SCREENSHOTS } from '../data/gameData';
import './GameplayGallery.css';

export default function GameplayGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx - 1 + GAMEPLAY_SCREENSHOTS.length) % GAMEPLAY_SCREENSHOTS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx + 1) % GAMEPLAY_SCREENSHOTS.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeShot = lightboxIndex !== null ? GAMEPLAY_SCREENSHOTS[lightboxIndex] : null;
  const featuredShot = GAMEPLAY_SCREENSHOTS[featuredIndex];

  return (
    <section id="gameplay" className="section gameplay">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Gamepad2 size={14} aria-hidden="true" />
            Gameplay Gallery
          </span>
          <h2 className="section-title">A Closer Look at Life in the Meadow</h2>
          <p className="section-subtitle">
            Browse all four gameplay moments—from tending your first seedling to unlocking new land
            for a Sprout Nursery. Click any screenshot to inspect it in full view.
          </p>
        </div>

        {/* Interactive Featured Spotlight Carousel */}
        <div className="gameplay-spotlight wood-panel">
          <div className="gameplay-spotlight__phone">
            <button
              type="button"
              className="gameplay-spotlight__img-btn"
              onClick={() => openLightbox(featuredIndex)}
              aria-label={`Open ${featuredShot.title} in lightbox`}
            >
              <img src={featuredShot.image} alt={featuredShot.title} loading="lazy" />
              <span className="gameplay-spotlight__zoom">
                <Maximize2 size={15} aria-hidden="true" />
                <span>Inspect Fullscreen</span>
              </span>
            </button>
          </div>

          <div className="gameplay-spotlight__details">
            <div className="gameplay-spotlight__top">
              <span className="gameplay-spotlight__scene">{featuredShot.scene}</span>
              <div className="gameplay-spotlight__nav">
                <button
                  type="button"
                  className="about__icon-btn"
                  aria-label="Previous gameplay screenshot"
                  onClick={() =>
                    setFeaturedIndex(
                      (i) => (i - 1 + GAMEPLAY_SCREENSHOTS.length) % GAMEPLAY_SCREENSHOTS.length
                    )
                  }
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="about__counter">
                  {featuredIndex + 1} / {GAMEPLAY_SCREENSHOTS.length}
                </span>
                <button
                  type="button"
                  className="about__icon-btn"
                  aria-label="Next gameplay screenshot"
                  onClick={() =>
                    setFeaturedIndex((i) => (i + 1) % GAMEPLAY_SCREENSHOTS.length)
                  }
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <h3 className="gameplay-spotlight__title">{featuredShot.title}</h3>
            <p className="gameplay-spotlight__caption">{featuredShot.caption}</p>

            <ul className="gameplay-spotlight__highlights">
              {featuredShot.highlights.map((item) => (
                <li key={item}>
                  <Sparkles size={15} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="pixel-btn pixel-btn--primary"
              onClick={() => openLightbox(featuredIndex)}
            >
              <Maximize2 size={16} aria-hidden="true" />
              <span>Open Lightbox Preview</span>
            </button>
          </div>
        </div>

        {/* All 4 Gameplay Cards Grid */}
        <div className="gameplay-grid">
          {GAMEPLAY_SCREENSHOTS.map((shot, idx) => (
            <article
              key={shot.id}
              className={`gameplay-card wood-panel ${idx === featuredIndex ? 'is-active' : ''}`}
            >
              <button
                type="button"
                className="gameplay-card__media"
                onClick={() => {
                  setFeaturedIndex(idx);
                  openLightbox(idx);
                }}
                aria-label={`View ${shot.title} screenshot`}
              >
                <img src={shot.image} alt={shot.title} loading="lazy" />
                <span className="gameplay-card__badge">
                  <Maximize2 size={13} aria-hidden="true" />
                  <span>View</span>
                </span>
              </button>
              <div className="gameplay-card__body">
                <span className="gameplay-card__scene">{shot.scene}</span>
                <h3 className="gameplay-card__title">{shot.title}</h3>
                <p className="gameplay-card__desc">{shot.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeShot && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeShot.title} Lightbox`}
          onClick={closeLightbox}
        >
          <div className="lightbox__panel wood-panel--dark" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>

            <div className="lightbox__stage">
              <button
                type="button"
                className="lightbox__arrow lightbox__arrow--prev"
                onClick={showPrev}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={22} />
              </button>

              <img
                src={activeShot.image}
                alt={activeShot.title}
                className="lightbox__img"
              />

              <button
                type="button"
                className="lightbox__arrow lightbox__arrow--next"
                onClick={showNext}
                aria-label="Next screenshot"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="lightbox__info">
              <div className="lightbox__meta">
                <span className="lightbox__scene">{activeShot.scene}</span>
                <h3 className="lightbox__title">{activeShot.title}</h3>
                <p className="lightbox__caption">{activeShot.caption}</p>
              </div>

              <div className="lightbox__dots" role="tablist" aria-label="Jump to screenshot">
                {GAMEPLAY_SCREENSHOTS.map((shot, idx) => (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === lightboxIndex}
                    className={`lightbox__dot ${idx === lightboxIndex ? 'is-active' : ''}`}
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Screenshot ${idx + 1}: ${shot.title}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


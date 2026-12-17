import { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Map, Sparkles, User, Monitor, Tag } from 'lucide-react';
import { GAME_INFO, PROMO_FRAMES } from '../data/gameData';
import './AboutSection.css';

export default function AboutSection() {
  const [frameIndex, setFrameIndex] = useState(0);
  const currentFrame = PROMO_FRAMES[frameIndex];

  const prevFrame = () =>
    setFrameIndex((i) => (i - 1 + PROMO_FRAMES.length) % PROMO_FRAMES.length);
  const nextFrame = () =>
    setFrameIndex((i) => (i + 1) % PROMO_FRAMES.length);

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Heart size={14} aria-hidden="true" />
            About the Game
          </span>
          <h2 className="section-title">A Cozy World Where Tiny Sprouts Hold Big Magic</h2>
          <p className="section-subtitle">
            Welcome to an unhurried pixel-art valley crafted by {GAME_INFO.developer}, where gentle
            gardening meets warm companionship.
          </p>
        </div>

        <div className="about__grid">
          <div className="about__story wood-panel">
            <div className="about__story-head">
              <span className="about__tag">Premise &amp; Gameplay</span>
              <h3 className="about__heading">Bring Quiet Meadows Back to Bloom</h3>
            </div>

            <p>
              <strong>Sprouts and Lands</strong> is a cozy, whimsical pixel-art adventure where
              tiny sprouts hold big magic across vibrant, ever-growing lands. Join a cheerful crew
              of five colorful companions—<strong>Pink</strong>, <strong>Light Blue</strong>,{' '}
              <strong>Black</strong>, <strong>Yellow</strong>, and <strong>Rainbow</strong>—as
              they explore sunlit hills, tend glowing seedlings, befriend the forest, and bring
              life back to quiet meadows.
            </p>
            <p>
              Play solo at your own gentle pace: till soft garden patches, choose rare Sun Sprouts
              and Moon Blooms, water thirsty shoots, gather star spores during twilight events,
              and build cozy landmarks like your very own glass Sprout Nursery.
            </p>

            <div className="about__facts" aria-label="Official Game Facts">
              <div className="about__fact">
                <Sparkles size={16} aria-hidden="true" />
                <div>
                  <span className="about__fact-label">Developer</span>
                  <strong>{GAME_INFO.developer}</strong>
                </div>
              </div>
              <div className="about__fact">
                <Map size={16} aria-hidden="true" />
                <div>
                  <span className="about__fact-label">Genre</span>
                  <strong>{GAME_INFO.genre}</strong>
                </div>
              </div>
              <div className="about__fact">
                <User size={16} aria-hidden="true" />
                <div>
                  <span className="about__fact-label">Game Mode</span>
                  <strong>{GAME_INFO.mode}</strong>
                </div>
              </div>
              <div className="about__fact">
                <Monitor size={16} aria-hidden="true" />
                <div>
                  <span className="about__fact-label">Platforms</span>
                  <strong>{GAME_INFO.platforms.join(' & ')}</strong>
                </div>
              </div>
              <div className="about__fact">
                <Tag size={16} aria-hidden="true" />
                <div>
                  <span className="about__fact-label">Price</span>
                  <strong>{GAME_INFO.price}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="about__postcard wood-panel">
            <div className="about__postcard-frame">
              <img
                src={currentFrame.src}
                alt={`${currentFrame.title} — ${currentFrame.caption}`}
                className="about__postcard-img"
                loading="lazy"
              />
              <span className="about__postcard-pill">{currentFrame.timeOfDay}</span>
            </div>

            <div className="about__postcard-body">
              <div className="about__postcard-meta">
                <div>
                  <h3 className="about__postcard-title">{currentFrame.title}</h3>
                  <p className="about__postcard-caption">{currentFrame.caption}</p>
                </div>
                <div className="about__postcard-controls">
                  <button
                    type="button"
                    className="about__icon-btn"
                    onClick={prevFrame}
                    aria-label="Previous promotional artwork"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span className="about__counter">
                    {frameIndex + 1} / {PROMO_FRAMES.length}
                  </span>
                  <button
                    type="button"
                    className="about__icon-btn"
                    onClick={nextFrame}
                    aria-label="Next promotional artwork"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              <div className="about__thumbs" role="tablist" aria-label="Promotional artwork frames">
                {PROMO_FRAMES.map((frame, index) => (
                  <button
                    key={frame.id}
                    type="button"
                    role="tab"
                    aria-selected={index === frameIndex}
                    className={`about__thumb ${index === frameIndex ? 'is-active' : ''}`}
                    onClick={() => setFrameIndex(index)}
                  >
                    <img src={frame.src} alt={frame.title} loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


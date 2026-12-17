import { useState, useEffect } from 'react';
import { Sparkles, Compass, Calendar, Gift, Sun, Moon, Sunset, CloudSun } from 'lucide-react';
import { GAME_INFO, PROMO_FRAMES } from '../data/gameData';
import './HeroSection.css';

const SCENE_ICONS = [Sunset, CloudSun, Moon, Sun];

export default function HeroSection() {
  const [activeFrame, setActiveFrame] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveFrame((prev) => (prev + 1) % PROMO_FRAMES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = PROMO_FRAMES[activeFrame];

  return (
    <section id="top" className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        {PROMO_FRAMES.map((frame, index) => (
          <img
            key={frame.id}
            src={frame.src}
            alt=""
            className={`hero__bg-img ${index === activeFrame ? 'is-active' : ''}`}
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        ))}
        <div className="hero__scrim" />
        <div className="hero__fireflies">
          <span className="firefly firefly--1" />
          <span className="firefly firefly--2" />
          <span className="firefly firefly--3" />
          <span className="firefly firefly--4" />
          <span className="firefly firefly--5" />
        </div>
      </div>

      <div className="container hero__content">
        <div className="hero__main">
          <div className="hero__logo-wrap">
            <img
              src="./assets/branding/game-logo.webp"
              alt="Sprouts and Lands Official Game Logo"
              className="hero__logo"
              width="340"
              height="306"
            />
          </div>

          <div className="hero__copy">
            <div className="hero__badges">
              <span className="hero__badge hero__badge--studio">
                <Sparkles size={14} aria-hidden="true" />
                {GAME_INFO.developer}
              </span>
              <span className="hero__badge hero__badge--free">
                <Gift size={14} aria-hidden="true" />
                {GAME_INFO.price} to Play
              </span>
              <span className="hero__badge hero__badge--date">
                <Calendar size={14} aria-hidden="true" />
                {GAME_INFO.releaseDate} · {GAME_INFO.releaseTime}
              </span>
            </div>

            <h1 className="hero__title">{GAME_INFO.title}</h1>
            <p className="hero__tagline">{GAME_INFO.tagline}</p>
            <p className="hero__intro">
              Step into a warm pixel-art world with Pink, Light Blue, Black, Yellow, and Rainbow
              companions—tending glowing seedlings, exploring tranquil brooks, and restoring life
              to quiet meadows.
            </p>

            <div className="hero__cta-group">
              <a href="#prebook" className="pixel-btn pixel-btn--primary hero__cta">
                <Sparkles size={18} aria-hidden="true" />
                <span>Pre-book Now (Free)</span>
              </a>
              <a href="#about" className="pixel-btn pixel-btn--secondary hero__cta">
                <Compass size={18} aria-hidden="true" />
                <span>Explore the Game</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero__scene-bar wood-panel--dark" aria-label="Promotional Artwork Scene Switcher">
          <div className="hero__scene-info">
            <span className="hero__scene-label">World Preview:</span>
            <strong className="hero__scene-name">{current.title}</strong>
          </div>
          <div className="hero__scene-pills" role="tablist" aria-label="Choose hero backdrop">
            {PROMO_FRAMES.map((frame, index) => {
              const Icon = SCENE_ICONS[index];
              const isSelected = index === activeFrame;
              return (
                <button
                  key={frame.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`hero__scene-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveFrame(index)}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{frame.timeOfDay}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


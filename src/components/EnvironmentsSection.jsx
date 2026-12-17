import { useState } from 'react';
import { Compass, Sparkles, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { ENVIRONMENTS } from '../data/gameData';
import './EnvironmentsSection.css';

export default function EnvironmentsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeEnv = ENVIRONMENTS[activeIndex];

  const handlePrev = () =>
    setActiveIndex((i) => (i - 1 + ENVIRONMENTS.length) % ENVIRONMENTS.length);
  const handleNext = () =>
    setActiveIndex((i) => (i + 1) % ENVIRONMENTS.length);

  return (
    <section id="environments" className="section section--twilight environments">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Compass size={14} aria-hidden="true" />
            Environments
          </span>
          <h2 className="section-title">Four Living Biomes Across the Lands</h2>
          <p className="section-subtitle">
            From sunlit creek valleys and hillside windmills to bioluminescent groves and tranquil
            twilight lakes—step through every corner of the world.
          </p>
        </div>

        {/* Biome Tabs */}
        <div className="env-tabs" role="tablist" aria-label="Choose an environment">
          {ENVIRONMENTS.map((env, index) => (
            <button
              key={env.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              className={`env-tab ${index === activeIndex ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="env-tab__num">0{index + 1}</span>
              <span className="env-tab__text">
                <strong>{env.name}</strong>
                <small>{env.biome}</small>
              </span>
            </button>
          ))}
        </div>

        {/* Interactive Stage */}
        <div className="env-showcase wood-panel--dark">
          <div className="env-showcase__media">
            <img
              key={activeEnv.id}
              src={activeEnv.image}
              alt={`${activeEnv.name} — ${activeEnv.ambiance}`}
              className="env-showcase__img"
            />
            <div className="env-showcase__overlay">
              <span className="env-showcase__ambiance">
                <Sparkles size={14} aria-hidden="true" />
                {activeEnv.ambiance}
              </span>

              <div className="env-showcase__arrows">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="env-arrow-btn"
                  aria-label="Previous environment"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="env-arrow-btn"
                  aria-label="Next environment"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="env-showcase__info">
            <div className="env-showcase__head">
              <div>
                <span className="env-showcase__biome">{activeEnv.biome}</span>
                <h3 className="env-showcase__title">{activeEnv.name}</h3>
              </div>

              <div className="env-swatches" aria-label="Environment palette colors">
                {activeEnv.palette.map((hex) => (
                  <span
                    key={hex}
                    className="env-swatch"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </div>

            <p className="env-showcase__desc">{activeEnv.description}</p>

            <ul className="env-highlights">
              {activeEnv.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* All 4 Environments Quick Cards */}
        <div className="env-strip" aria-label="All environment previews">
          {ENVIRONMENTS.map((env, idx) => (
            <button
              key={env.id}
              type="button"
              className={`env-mini ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <img src={env.image} alt={env.name} loading="lazy" />
              <div className="env-mini__caption">
                <strong>{env.name}</strong>
                <span>{env.ambiance}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}


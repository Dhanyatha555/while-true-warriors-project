import { useState } from 'react';
import { Sprout, Droplets, Sun, Sparkles, Compass, Users, Flower2, Trees } from 'lucide-react';
import { KEY_FEATURES } from '../data/gameData';
import './FeaturesSection.css';

const FEATURE_ICONS = {
  'whimsical-world': Trees,
  'companion-cast': Users,
  'grow-nurture': Flower2,
  'relaxed-exploration': Compass,
};

const GROWTH_STAGES = [
  {
    stage: 0,
    label: 'Empty Soil Bed',
    hint: 'Choose a seed and plant it in warm meadow soil.',
    action: 'Plant Sun Sprout',
    emoji: '🟫',
    progress: 0,
  },
  {
    stage: 1,
    label: 'Tiny Seed Planted',
    hint: 'Give your seedling a refreshing drop of creek water!',
    action: 'Tap to Water',
    emoji: '🌱',
    progress: 34,
  },
  {
    stage: 2,
    label: 'Glowing Shoot',
    hint: 'Almost there! Warm it with morning sunshine.',
    action: 'Share Sunlight',
    emoji: '🌿',
    progress: 68,
  },
  {
    stage: 3,
    label: 'Blooming Sun Sprout!',
    hint: '+10 Star Spores & +15 Meadow Harmony! Plant another anytime.',
    action: 'Reset Garden Bed',
    emoji: '🌻',
    progress: 100,
  },
];

export default function FeaturesSection() {
  const [growthStage, setGrowthStage] = useState(1);
  const [sproutsGrown, setSproutsGrown] = useState(2);

  const stageInfo = GROWTH_STAGES[growthStage];

  const handleNurture = () => {
    if (growthStage === 2) {
      setSproutsGrown((c) => c + 1);
      setGrowthStage(3);
    } else if (growthStage === 3) {
      setGrowthStage(0);
    } else {
      setGrowthStage((s) => s + 1);
    }
  };

  return (
    <section id="features" className="section section--alt features">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Sparkles size={14} aria-hidden="true" />
            Game Features
          </span>
          <h2 className="section-title">Designed for Wonder, Warmth &amp; Unrushed Joy</h2>
          <p className="section-subtitle">
            Every hill, stream, and garden patch invites you to slow down and nurture magic at your
            own rhythm.
          </p>
        </div>

        <div className="features__grid">
          {KEY_FEATURES.map((feat, idx) => {
            const Icon = FEATURE_ICONS[feat.id] || Sprout;
            return (
              <article key={feat.id} className="feature-card wood-panel">
                <div className="feature-card__media">
                  <img src={feat.image} alt={feat.title} loading="lazy" />
                  <span
                    className="feature-card__num"
                    style={{ backgroundColor: feat.accent }}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <div className="feature-card__body">
                  <div className="feature-card__top">
                    <span className="feature-card__icon" style={{ color: feat.accent }}>
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="feature-card__tag">{feat.tag}</span>
                  </div>
                  <h3 className="feature-card__title">{feat.title}</h3>
                  <p className="feature-card__subtitle">{feat.subtitle}</p>
                  <p className="feature-card__desc">{feat.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="nurture-widget wood-panel--dark" aria-label="Interactive Grow and Nurture Mini Preview">
          <div className="nurture-widget__left">
            <span className="nurture-widget__kicker">Interactive Quest Preview</span>
            <h3 className="nurture-widget__title">
              Current Quest: Sprout Seedlings ({sproutsGrown} grown)
            </h3>
            <p className="nurture-widget__hint">{stageInfo.hint}</p>

            <div className="nurture-widget__bar" aria-label={`Growth progress ${stageInfo.progress}%`}>
              <div
                className="nurture-widget__fill"
                style={{ width: `${stageInfo.progress}%` }}
              />
            </div>
          </div>

          <div className="nurture-widget__right">
            <div className={`nurture-widget__plot stage-${growthStage}`} aria-live="polite">
              <span className="nurture-widget__emoji" role="img" aria-label={stageInfo.label}>
                {stageInfo.emoji}
              </span>
              <span className="nurture-widget__stage-name">{stageInfo.label}</span>
            </div>

            <button
              type="button"
              className="pixel-btn pixel-btn--warm nurture-widget__btn"
              onClick={handleNurture}
            >
              {growthStage === 0 && <Sprout size={17} aria-hidden="true" />}
              {growthStage === 1 && <Droplets size={17} aria-hidden="true" />}
              {growthStage === 2 && <Sun size={17} aria-hidden="true" />}
              {growthStage === 3 && <Sparkles size={17} aria-hidden="true" />}
              <span>{stageInfo.action}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


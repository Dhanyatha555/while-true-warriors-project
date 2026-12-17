import { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, Heart, Footprints, Users, Eye } from 'lucide-react';
import { CHARACTERS } from '../data/gameData';
import './CharacterShowcase.css';

const POSE_OPTIONS = [
  { id: 'front', label: 'Front View' },
  { id: 'side', label: 'Side View' },
  { id: 'walk', label: 'Walking View' },
];

export default function CharacterShowcase() {
  const [selectedId, setSelectedId] = useState(CHARACTERS[0].id);
  const [pose, setPose] = useState('front');
  const [isWalking, setIsWalking] = useState(false);
  const [walkStep, setWalkStep] = useState(0);
  const [facingLeft, setFacingLeft] = useState(false);
  const [hopActive, setHopActive] = useState(false);
  const [hearts, setHearts] = useState(0);
  const [bursts, setBursts] = useState([]);
  const [paradeMode, setParadeMode] = useState(false);

  const selected = CHARACTERS.find((c) => c.id === selectedId) || CHARACTERS[0];

  // Animated walk cycle alternating walk & side frames and reversing across the stage
  useEffect(() => {
    if (!isWalking) return undefined;
    const timer = setInterval(() => {
      setWalkStep((prev) => {
        const next = prev + 1;
        if (next % 12 === 0) {
          setFacingLeft((dir) => !dir);
        }
        return next;
      });
    }, 260);
    return () => clearInterval(timer);
  }, [isWalking]);

  const activePoseKey = isWalking
    ? walkStep % 2 === 0
      ? 'walk'
      : 'side'
    : pose;

  const activeSprite = selected.poses[activePoseKey];

  const handleSelectCharacter = (id) => {
    setSelectedId(id);
    setHopActive(true);
    setTimeout(() => setHopActive(false), 520);
  };

  const handlePoseChange = (nextPose) => {
    setIsWalking(false);
    setPose(nextPose);
  };

  const triggerPetReaction = () => {
    setHearts((h) => h + 1);
    setHopActive(true);
    const id = Date.now() + Math.random();
    setBursts((prev) => [...prev.slice(-5), id]);
    setTimeout(() => setHopActive(false), 540);
    setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item !== id));
    }, 950);
  };

  return (
    <section id="characters" className="section characters">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Users size={14} aria-hidden="true" />
            Charming Companion Cast
          </span>
          <h2 className="section-title">Meet Your Five Meadow Companions</h2>
          <p className="section-subtitle">
            Select any companion to switch between Front, Side, and Walking poses, start an animated
            meadow stroll, or tap them for a happy reaction.
          </p>
        </div>

        {/* Character Roster Selector */}
        <div className="char-roster" role="tablist" aria-label="Select a companion character">
          {CHARACTERS.map((char) => {
            const isSelected = char.id === selectedId;
            return (
              <button
                key={char.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`char-tab ${isSelected ? 'is-selected' : ''}`}
                style={{ '--char-accent': char.accent, '--char-bg': char.accentSoft }}
                onClick={() => handleSelectCharacter(char.id)}
              >
                <span className="char-tab__avatar">
                  <img
                    src={char.poses.front}
                    alt={`${char.name} (${char.colorLabel})`}
                    className="pixel-art"
                  />
                </span>
                <span className="char-tab__meta">
                  <strong className="char-tab__name">{char.name}</strong>
                  <span
                    className="char-tab__color"
                    style={{ backgroundColor: char.badgeBg }}
                  >
                    {char.colorLabel}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage + Bio Panel */}
        <div className="char-stage-layout wood-panel">
          {/* Left: Interactive Pixel Stage */}
          <div className="char-stage">
            <div className="char-stage__hud">
              <span className="char-stage__pill">
                <Sparkles size={14} aria-hidden="true" />
                {isWalking ? 'Walking Animation Active' : `Pose: ${POSE_OPTIONS.find((p) => p.id === pose)?.label}`}
              </span>
              <span className="char-stage__hearts" aria-live="polite">
                <Heart size={15} fill="currentColor" aria-hidden="true" />
                <span>{hearts} Cheers</span>
              </span>
            </div>

            <div className={`char-meadow ${paradeMode ? 'is-parade' : ''}`}>
              <div className="char-meadow__sky" aria-hidden="true">
                <span className="char-meadow__cloud char-meadow__cloud--1" />
                <span className="char-meadow__cloud char-meadow__cloud--2" />
              </div>

              {!paradeMode ? (
                <button
                  type="button"
                  className={`char-sprite-btn ${isWalking ? 'is-walking' : 'is-idle'} ${hopActive ? 'is-hopping' : ''}`}
                  style={{
                    '--walk-offset': isWalking ? `${((walkStep % 12) - 5.5) * 14}px` : '0px',
                    '--flip': isWalking && facingLeft ? -1 : 1,
                  }}
                  onClick={triggerPetReaction}
                  aria-label={`Interact with ${selected.name} (${selected.colorLabel})`}
                >
                  <div className="char-speech">
                    <span>Click me!</span>
                  </div>

                  {bursts.map((bId) => (
                    <span key={bId} className="char-heart-burst" aria-hidden="true">
                      ❤ ✨
                    </span>
                  ))}

                  <img
                    src={activeSprite}
                    alt={`${selected.name} ${activePoseKey} sprite`}
                    className="char-sprite-img pixel-art"
                  />
                  <span className="char-shadow" aria-hidden="true" />
                </button>
              ) : (
                <div className="char-parade" aria-label="All five companions walking together">
                  {CHARACTERS.map((char, i) => (
                    <button
                      key={char.id}
                      type="button"
                      className="char-parade__item"
                      style={{ animationDelay: `${i * 0.14}s` }}
                      onClick={() => {
                        setParadeMode(false);
                        handleSelectCharacter(char.id);
                        triggerPetReaction();
                      }}
                      title={`Say hi to ${char.name}`}
                    >
                      <img
                        src={walkStep % 2 === 0 ? char.poses.walk : char.poses.front}
                        alt={`${char.name} walking`}
                        className="pixel-art"
                      />
                      <span className="char-parade__name">{char.name}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="char-meadow__ground" aria-hidden="true" />
            </div>

            {/* Interactive Controls */}
            <div className="char-controls">
              <div className="char-controls__poses" role="group" aria-label="Switch character pose">
                <span className="char-controls__label">
                  <Eye size={14} aria-hidden="true" />
                  Pose:
                </span>
                {POSE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`char-pose-btn ${!isWalking && pose === opt.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setParadeMode(false);
                      handlePoseChange(opt.id);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="char-controls__actions">
                <button
                  type="button"
                  className={`pixel-btn ${isWalking ? 'pixel-btn--warm' : 'pixel-btn--primary'} char-action-btn`}
                  onClick={() => {
                    setParadeMode(false);
                    setIsWalking((w) => !w);
                  }}
                >
                  {isWalking ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                  <span>{isWalking ? 'Pause Walk' : 'Animate Walk'}</span>
                </button>

                <button
                  type="button"
                  className="pixel-btn pixel-btn--secondary char-action-btn"
                  onClick={() => {
                    setParadeMode(false);
                    triggerPetReaction();
                  }}
                >
                  <Heart size={16} aria-hidden="true" />
                  <span>Cheer &amp; Hop</span>
                </button>

                <button
                  type="button"
                  className={`pixel-btn ${paradeMode ? 'pixel-btn--warm' : 'pixel-btn--secondary'} char-action-btn`}
                  onClick={() => {
                    setParadeMode((p) => !p);
                    setIsWalking(true);
                  }}
                >
                  <Footprints size={16} aria-hidden="true" />
                  <span>{paradeMode ? 'Single View' : 'Crew Parade'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Companion Lore & All-3-Poses Preview */}
          <div className="char-details">
            <div className="char-details__header">
              <span
                className="char-details__color-pill"
                style={{ backgroundColor: selected.badgeBg }}
              >
                {selected.colorLabel} Companion
              </span>
              <h3 className="char-details__name">{selected.name}</h3>
              <p className="char-details__role">{selected.role}</p>
            </div>

            <p className="char-details__desc">{selected.description}</p>

            <blockquote className="char-details__quote">{selected.quote}</blockquote>

            <div className="char-details__traits">
              <div className="char-trait">
                <span>Signature Gear</span>
                <strong>{selected.favoriteTool}</strong>
              </div>
              <div className="char-trait">
                <span>Favorite Flora</span>
                <strong>{selected.favoritePlant}</strong>
              </div>
            </div>

            <div className="char-pose-strip" aria-label={`${selected.name} three official poses`}>
              {POSE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`char-pose-card ${!isWalking && pose === opt.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setParadeMode(false);
                    handlePoseChange(opt.id);
                  }}
                >
                  <img
                    src={selected.poses[opt.id]}
                    alt={`${selected.name} ${opt.label}`}
                    className="pixel-art"
                  />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


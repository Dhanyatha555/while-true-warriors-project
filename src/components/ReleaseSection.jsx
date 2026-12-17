import { useState, useEffect } from 'react';
import { Calendar, Clock, Monitor, Tag, Sparkles, Users } from 'lucide-react';
import { GAME_INFO } from '../data/gameData';
import './ReleaseSection.css';

function getTimeRemaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, launched: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, launched: false };
}

export default function ReleaseSection() {
  const [countdown, setCountdown] = useState(() => getTimeRemaining(GAME_INFO.releaseIso));

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining(GAME_INFO.releaseIso));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="release" className="section section--twilight release">
      <div className="container">
        <div className="release-banner wood-panel--dark">
          <div className="release-banner__top">
            <span className="section-kicker">
              <Calendar size={14} aria-hidden="true" />
              Official Release Information
            </span>
            <h2 className="section-title">Mark Your Calendar for Meadow Day</h2>
            <p className="section-subtitle">
              Sprouts and Lands launches worldwide as a free single-player cozy adventure on Steam
              and Epic Games Store.
            </p>
          </div>

          <div className="release-cards" aria-label="Official Launch Details">
            <div className="release-card">
              <Calendar size={22} aria-hidden="true" />
              <span>Release Date</span>
              <strong>{GAME_INFO.releaseDate}</strong>
            </div>
            <div className="release-card">
              <Clock size={22} aria-hidden="true" />
              <span>Release Time</span>
              <strong>{GAME_INFO.releaseTime}</strong>
            </div>
            <div className="release-card">
              <Monitor size={22} aria-hidden="true" />
              <span>Platforms</span>
              <strong>{GAME_INFO.platforms.join(' & ')}</strong>
            </div>
            <div className="release-card release-card--free">
              <Tag size={22} aria-hidden="true" />
              <span>Price</span>
              <strong>{GAME_INFO.price}</strong>
            </div>
          </div>

          <div className="release-countdown" aria-label="Countdown to game release">
            <span className="release-countdown__label">
              {countdown.launched ? 'Now Available!' : 'Countdown to 24 Feb 2027 · 3:30 PM IST'}
            </span>
            <div className="release-countdown__grid">
              <div className="countdown-box">
                <strong>{String(countdown.days).padStart(2, '0')}</strong>
                <span>Days</span>
              </div>
              <div className="countdown-box">
                <strong>{String(countdown.hours).padStart(2, '0')}</strong>
                <span>Hours</span>
              </div>
              <div className="countdown-box">
                <strong>{String(countdown.minutes).padStart(2, '0')}</strong>
                <span>Minutes</span>
              </div>
              <div className="countdown-box">
                <strong>{String(countdown.seconds).padStart(2, '0')}</strong>
                <span>Seconds</span>
              </div>
            </div>
          </div>

          <div className="release-cta">
            <a href="#prebook" className="pixel-btn pixel-btn--primary">
              <Sparkles size={17} aria-hidden="true" />
              <span>Pre-book Your Free Copy</span>
            </a>
            <a href="#characters" className="pixel-btn pixel-btn--secondary">
              <Users size={17} aria-hidden="true" />
              <span>Meet the Companions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


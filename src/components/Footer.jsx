import { useState } from 'react';
import { Globe, MessageCircle, Share2, Tv, Sparkles } from 'lucide-react';
import { GAME_INFO, NAV_LINKS } from '../data/gameData';
import './Footer.css';

const SOCIAL_CHANNELS = [
  { name: 'Discord Community', handle: 'discord.gg/sproutsandlands', icon: MessageCircle },
  { name: 'X / Twitter', handle: '@SproutsAndLands', icon: Share2 },
  { name: 'YouTube Devlogs', handle: 'Mosslight Studio', icon: Tv },
  { name: 'Official Devblog', handle: 'mosslight.studio', icon: Globe },
];

export default function Footer() {
  const [socialNotice, setSocialNotice] = useState('');

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#top" className="footer__logo-link">
            <img
              src="./assets/branding/game-logo.webp"
              alt="Sprouts and Lands"
              className="footer__logo"
              width="76"
              height="68"
            />
            <div>
              <strong className="footer__title">{GAME_INFO.title}</strong>
              <span className="footer__studio">Developed by {GAME_INFO.developer}</span>
            </div>
          </a>
          <p className="footer__summary">
            A cozy, whimsical single-player pixel-art adventure launching {GAME_INFO.releaseDate} at{' '}
            {GAME_INFO.releaseTime}—completely {GAME_INFO.price} on{' '}
            {GAME_INFO.platforms.join(' & ')}.
          </p>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Explore</h3>
          <ul className="footer__links">
            <li>
              <a href="#top">Home</a>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Game Info</h3>
          <ul className="footer__info-list">
            <li>
              <span>Genre:</span> {GAME_INFO.genre}
            </li>
            <li>
              <span>Release:</span> {GAME_INFO.releaseDate}
            </li>
            <li>
              <span>Time:</span> {GAME_INFO.releaseTime}
            </li>
            <li>
              <span>Platforms:</span> {GAME_INFO.platforms.join(' & ')}
            </li>
            <li>
              <span>Price:</span> {GAME_INFO.price} ({GAME_INFO.mode})
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Community</h3>
          <div className="footer__socials">
            {SOCIAL_CHANNELS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  type="button"
                  className="footer__social-btn"
                  onClick={() =>
                    setSocialNotice(
                      `${item.name} (${item.handle}) — placeholder community link for Sprouts and Lands.`
                    )
                  }
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
          {socialNotice && (
            <p className="footer__social-notice" role="status">
              <Sparkles size={13} aria-hidden="true" />
              <span>{socialNotice}</span>
            </p>
          )}
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© 2026 {GAME_INFO.developer}. All rights reserved for {GAME_INFO.title}.</p>
          <p>Fictional indie game showcase · Frontend-only promotional experience.</p>
        </div>
      </div>
    </footer>
  );
}


import { useState, useEffect } from 'react';
import { Menu, X, Sprout } from 'lucide-react';
import { NAV_LINKS } from '../data/gameData';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" aria-label="Sprouts and Lands Home">
          <img
            src="./assets/branding/game-logo.webp"
            alt="Sprouts and Lands Logo"
            className="navbar__logo"
            width="44"
            height="40"
          />
          <span className="navbar__title">Sprouts &amp; Lands</span>
        </a>

        <nav className="navbar__links" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a href="#prebook" className="pixel-btn pixel-btn--primary navbar__cta">
            <Sprout size={16} aria-hidden="true" />
            <span>Pre-book Free</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="navbar__mobile" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#prebook"
            className="pixel-btn pixel-btn--primary navbar__mobile-cta"
            onClick={handleNavClick}
          >
            <Sprout size={16} aria-hidden="true" />
            <span>Pre-book Free Now</span>
          </a>
        </nav>
      )}
    </header>
  );
}


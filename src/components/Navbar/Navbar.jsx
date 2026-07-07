import { useState, useEffect } from 'react';
import { defaultContent } from '../../data/defaultContent';
import './Navbar.css';

const Navbar = ({ settings = defaultContent.settings }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const logo = settings.logo || defaultContent.settings.logo;
  const navLinks = settings.navLinks ?? defaultContent.settings.navLinks;
  const socialLinks = (settings.socialLinks ?? defaultContent.settings.socialLinks)
    .filter((link) => link.showInHero !== false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <a href="#hero" className="logo">{logo.text}<span>{logo.accent}</span></a>
        
        <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <li key={`${link.label}-${link.href}`}>
              <a href={link.href} onClick={() => setIsMenuOpen(false)}>{link.label}</a>
            </li>
          ))}
          <li className="nav-socials" aria-label="Social links">
            {socialLinks.map((link) => (
              <a
                className="nav-social-link"
                key={`${link.label}-${link.href}`}
                href={link.href}
                aria-label={link.label}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                onClick={() => setIsMenuOpen(false)}
              >
                <i className={link.iconClass}></i>
              </a>
            ))}
          </li>
        </ul>

        <button
          type="button"
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

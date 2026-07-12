'use client';

import { useEffect, useState } from 'react';

export default function Navbar({ settings, socialLinks }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const social = socialLinks.filter((link) => link.showInHero !== false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
    <div className="container nav-content">
      <a href="#hero" className="logo">{settings.logoText}<span>{settings.logoAccent}</span></a>
      <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
        {settings.navLinks.map((link) => <li key={link._key || `${link.label}-${link.href}`}><a href={link.href} onClick={() => setIsMenuOpen(false)}>{link.label}</a></li>)}
        <li className="nav-socials" aria-label={settings.uiLabels.socialLinks}>
          {social.map((link) => <a className="nav-social-link" key={link._id} href={link.href} aria-label={link.label} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer' : undefined} onClick={() => setIsMenuOpen(false)}><i className={link.iconClass} /></a>)}
        </li>
      </ul>
      <button type="button" className={`hamburger ${isMenuOpen ? 'active' : ''}`} aria-label={settings.uiLabels.navToggle} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)}><span /><span /><span /></button>
    </div>
  </nav>;
}

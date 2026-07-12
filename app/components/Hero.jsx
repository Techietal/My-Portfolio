'use client';

import { useEffect, useState } from 'react';

const getArticle = (role) => (/^[AEIOU]/i.test(role) ? 'an' : 'a');
const withArticle = (prefix, role, useArticle) => [prefix, useArticle ? getArticle(role) : null].filter(Boolean).join(' ');

export default function Hero({ settings }) {
  const roles = settings.heroRoles;
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  useEffect(() => {
    const currentRole = roles[roleIndex] || roles[0] || '';
    const handleTyping = () => {
      if (isDeleting) {
        setText(currentRole.substring(0, text.length - 1));
        if (text === '') { setIsDeleting(false); setRoleIndex((prev) => (prev + 1) % roles.length); }
      } else {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) setTimeout(() => setIsDeleting(true), 2000);
      }
    };
    const timer = setTimeout(handleTyping, isDeleting ? 100 : 150);
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles]);

  const currentRole = roles[roleIndex] || roles[0] || '';
  const roleIntro = withArticle(settings.rolePrefix, currentRole, settings.useRoleArticle !== false);
  const nameParts = settings.heroEyebrow.split(' ');
  const surname = nameParts.slice(0, -1).join(' ');
  const givenName = nameParts[nameParts.length - 1];
  return <section id="hero" className="hero"><div className="container hero-content">
    <p className="hero-eyebrow">{settings.heroTagline}</p>
    <h1 className="hero-name">{surname && <>{surname} </>}<span className="hero-name-given">{givenName}</span></h1>
    <p className="hero-title" aria-label={`${roleIntro} ${currentRole}`}><span className="hero-title-live"><span className="hero-terminal-prompt" aria-hidden="true">&gt;</span>{roleIntro} <span className="role-text">{text}</span><span className="cursor">|</span></span><span className="hero-title-measure" aria-hidden="true">{roles.map((role) => <span className="hero-title-measure-line" key={role}><span className="hero-terminal-prompt">&gt;</span>{withArticle(settings.rolePrefix, role, settings.useRoleArticle !== false)} <span className="role-text">{role}</span><span className="cursor">|</span></span>)}</span></p>
    {settings.heroBadges?.length > 0 && <ul className="hero-badges" aria-label={settings.uiLabels.heroHighlights}>{settings.heroBadges.map((badge) => <li key={badge._key || badge} className="hero-badge">{typeof badge === 'string' ? badge : badge.value}</li>)}</ul>}
    <p className="hero-description">{settings.heroDescription}</p>
    <div className="hero-ctas"><a href={settings.primaryCta.href} className="cta-btn primary">{settings.primaryCta.label}</a><a href={settings.secondaryCta.href} className="cta-btn ghost">{settings.secondaryCta.label}</a></div>
  </div></section>;
}

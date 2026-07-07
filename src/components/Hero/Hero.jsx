import { useState, useEffect } from 'react';
import { defaultContent } from '../../data/defaultContent';
import './Hero.css';

const getArticle = (role) => (/^[AEIOU]/.test(role) ? 'an' : 'a');
const withArticle = (prefix, role, useArticle) =>
  [prefix, useArticle ? getArticle(role) : null].filter(Boolean).join(' ');

const Hero = ({ settings = defaultContent.settings }) => {
  const hero = settings.hero || defaultContent.settings.hero;
  const roles = hero.roles?.length ? hero.roles : defaultContent.settings.hero.roles;
  const rolePrefix = hero.rolePrefix || defaultContent.settings.hero.rolePrefix;
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 150;
  const deletingSpeed = 100;
  const pauseTime = 2000;

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[roleIndex] || roles[0] || '';
      if (isDeleting) {
        setText(currentRole.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      } else {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles]);

  const currentRole = roles[roleIndex] || roles[0] || '';
  const roleIntro = withArticle(rolePrefix, currentRole, hero.useRoleArticle !== false);

  return (
    <section id="hero" className="hero">
      <div className="container hero-content">
        <h2 className="hero-subtitle">{hero.eyebrow}</h2>
        <h1 className="hero-title">
          <span className="hero-title-live">
            {roleIntro} <span className="role-text">{text}</span>
            <span className="cursor">|</span>
          </span>
          <span className="hero-title-measure" aria-hidden="true">
            {roles.map((role) => (
              <span className="hero-title-measure-line" key={role}>
                {withArticle(rolePrefix, role, hero.useRoleArticle !== false)} <span className="role-text">{role}</span>
                <span className="cursor">|</span>
              </span>
            ))}
          </span>
        </h1>
        <p className="hero-description">{hero.description}</p>
        
        <div className="hero-ctas">
          <a href={hero.primaryCta?.href || '#projects'} className="cta-btn primary">
            {hero.primaryCta?.label || 'View Projects'}
          </a>
          <a href={hero.secondaryCta?.href || '#contact'} className="cta-btn ghost">
            {hero.secondaryCta?.label || 'Get in Touch'}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

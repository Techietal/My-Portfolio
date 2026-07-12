'use client';

import { useScrollReveal } from './useScrollReveal';

export default function Experience({ experiences, section }) {
  const [ref, isVisible] = useScrollReveal({ once: true });
  return <section id="experience" className={`experience reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}><div className="container">
    <div className="section-header"><span className="section-num">{section.number}</span><h2 className="section-title">{section.title}</h2><span className="section-note">{section.note}</span></div>
    <div className="timeline">{experiences.map((exp) => <div key={exp._id} className="timeline-item"><div className="timeline-dot" /><div className="experience-card"><div className="experience-header"><h3>{exp.role}</h3><span>{exp.period}</span></div><h4>{exp.company}</h4><ul className="experience-bullets">{exp.bullets.map((bullet) => <li key={bullet._key || bullet}>{typeof bullet === 'string' ? bullet : bullet.value}</li>)}</ul><div className="experience-tags">{exp.tags.map((tag) => <span key={tag._key || tag} className="tag">{typeof tag === 'string' ? tag : tag.value}</span>)}</div></div></div>)}</div>
  </div></section>;
}

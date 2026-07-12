'use client';

import { useScrollReveal } from './useScrollReveal';

export default function Skills({ skillGroups, section }) {
  const [ref, isVisible] = useScrollReveal({ once: true });
  return <section id="skills" className={`skills reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}><div className="container">
    <div className="section-header"><span className="section-num">{section.number}</span><h2 className="section-title">{section.title}</h2><span className="section-note">{section.note}</span></div>
    <div className="skills-grid">{skillGroups.map((group) => <div key={group._id} className="skill-card"><div className="skill-header"><i className={`fas ${group.icon}`} /><h3>{group.category}</h3></div><div className="skill-tags">{group.items.map((item) => <span key={item._key || item} className="tag">{typeof item === 'string' ? item : item.value}</span>)}</div></div>)}</div>
  </div></section>;
}

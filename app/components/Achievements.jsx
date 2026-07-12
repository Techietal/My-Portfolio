'use client';

import { useScrollReveal } from './useScrollReveal';

export default function Achievements({ achievements, section }) {
  const [ref, isVisible] = useScrollReveal({ once: true });
  return <section id="achievements" className={`achievements reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}><div className="container">
    <div className="section-header"><span className="section-num">{section.number}</span><h2 className="section-title">{section.title}</h2><span className="section-note">{section.note}</span></div>
    <div className="achievements-grid">{achievements.map((achievement) => <div key={achievement._id} className="achievement-card"><i className={`fas ${achievement.icon}`} style={{ color: achievement.color }} /><h3>{achievement.title}</h3><p>{achievement.subtitle}</p></div>)}</div>
  </div></section>;
}

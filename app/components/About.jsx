'use client';

import Image from 'next/image';
import PortableText from './PortableText';
import { useScrollReveal } from './useScrollReveal';

export default function About({ settings, about, stats, portraitUrl }) {
  const [ref, isVisible] = useScrollReveal({ once: true });
  const section = settings.sectionTitles.about;
  return <section id="about" className={`about reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}><div className="container">
    <div className="section-header"><span className="section-num">{section.number}</span><h2 className="section-title">{section.title}</h2><span className="section-note">{section.note}</span></div>
    <div className="about-grid"><div className="about-portrait"><Image src={portraitUrl} alt={settings.portraitAlt} width={220} height={220} priority /></div><div className="about-bio"><PortableText value={about.body} /></div></div>
    <div className="about-stats">{stats.map((stat) => <div key={stat._id} className="stat-card"><h3>{stat.value}</h3><p>{stat.label}</p></div>)}</div>
  </div></section>;
}

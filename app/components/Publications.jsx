'use client';

import { useScrollReveal } from './useScrollReveal';

const externalLinkProps = (href = '') => /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noreferrer' } : {};

export default function Publications({ publications, settings, section }) {
  const [ref, isVisible] = useScrollReveal({ once: true });
  return <section id="publications" className={`publications reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}><div className="container">
    <div className="section-header"><span className="section-num">{section.number}</span><h2 className="section-title">{section.title}</h2><span className="section-note">{section.note}</span></div>
    <div className="publications-stack">{publications.map((publication) => <div key={publication._id} className="publication-card"><div className="pub-meta"><span className={`pub-badge ${publication.badgeClass}`}>{publication.badge}</span><span className="pub-year">{publication.year}</span></div><h3 className="pub-title">{publication.title}</h3><p className="pub-venue">{publication.venue}</p><a href={publication.link} className="read-more" {...externalLinkProps(publication.link)}>{settings.publicationReadMoreLabel} <i className={settings.publicationReadMoreIconClass} /></a></div>)}</div>
  </div></section>;
}

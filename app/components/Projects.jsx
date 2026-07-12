'use client';

import { useScrollReveal } from './useScrollReveal';

export default function Projects({ projects, section }) {
  const [ref, isVisible] = useScrollReveal({ once: true });
  return <section id="projects" className={`projects reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}><div className="container">
    <div className="section-header"><span className="section-num">{section.number}</span><h2 className="section-title">{section.title}</h2><span className="section-note">{section.note}</span></div>
    <div className="projects-grid">{projects.map((project) => <div key={project._id} className="project-card"><div className="project-icon"><i className={`fas ${project.icon}`} /></div><h3>{project.title}</h3><p className="project-desc">{project.description}</p><ul className="project-highlights">{project.highlights.map((highlight) => <li key={highlight._key || highlight}>{typeof highlight === 'string' ? highlight : highlight.value}</li>)}</ul><div className="project-tags">{project.tags.map((tag) => <span key={tag._key || tag} className="tag">{typeof tag === 'string' ? tag : tag.value}</span>)}</div></div>)}</div>
  </div></section>;
}

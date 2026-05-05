import React from 'react';
import './Publications.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const Publications = () => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  const publications = [
    {
      title: 'Energy-constrained workflow scheduling for DVFS-enabled heterogeneous systems in cloud computing environments',
      venue: 'Scientific Reports, Springer Nature',
      year: '2026',
      badge: 'Nature Portfolio',
      badgeClass: 'nature',
      link: 'https://www.nature.com/articles/s41598-026-49785-5'
    },
    {
      title: 'Performance Evaluation of Scheduling Algorithms in Heterogeneous Cloud Systems',
      venue: 'IndiaCOM 2025 – IEEE',
      year: '2025',
      badge: 'IEEE',
      badgeClass: 'ieee',
      link: 'https://ieeexplore.ieee.org/abstract/document/11115677'
    }
  ];

  return (
    <section id="publications" className={`publications reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <h2 className="section-title">Publications</h2>
        <div className="publications-stack">
          {publications.map((pub, i) => (
            <div key={i} className="glass-card publication-card">
              <div className="pub-meta">
                <span className={`pub-badge ${pub.badgeClass}`}>{pub.badge}</span>
                <span className="pub-year">{pub.year}</span>
              </div>
              <h3 className="pub-title">{pub.title}</h3>
              <p className="pub-venue">{pub.venue}</p>
              <a href={pub.link} className="read-more" target="_blank" rel="noopener noreferrer">
                Read Paper <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;

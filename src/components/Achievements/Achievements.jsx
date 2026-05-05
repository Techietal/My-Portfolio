import React from 'react';
import './Achievements.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const Achievements = () => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  const achievements = [
    {
      title: 'ICPC Rank 71',
      subtitle: 'Kanpur Regionals 2025',
      icon: 'fa-trophy',
      color: '#ffd700'
    },
    {
      title: '4★ CodeChef',
      subtitle: 'Max Rating 1817',
      icon: 'fa-star',
      color: '#3b82f6'
    },
    {
      title: 'Pupil Codeforces',
      subtitle: 'Max Rating 1325',
      icon: 'fa-bolt',
      color: '#a855f7'
    },
    {
      title: '500+ Problems',
      subtitle: 'Competitive Platforms',
      icon: 'fa-check-double',
      color: '#22c55e'
    }
  ];

  return (
    <section id="achievements" className={`achievements reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <h2 className="section-title">Achievements</h2>
        <div className="achievements-grid">
          {achievements.map((ach, i) => (
            <div key={i} className="glass-card achievement-card">
              <i className={`fas ${ach.icon}`} style={{ color: ach.color }}></i>
              <h3>{ach.title}</h3>
              <p>{ach.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;

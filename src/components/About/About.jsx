import React from 'react';
import './About.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const About = () => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  const stats = [
    { value: '2', label: 'Publications' },
    { value: '500+', label: 'Problems Solved' },
    { value: '71', label: 'ICPC Rank' },
    { value: '10+', label: 'AI Agents' },
  ];

  return (
    <section id="about" className={`about reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div className="about-bio">
            <p>
              I am an AI/ML Engineer specializing in agentic systems and multi-agent pipelines. 
              With a strong foundation in competitive programming (ICPC Rank 71), I bridge the gap 
              between algorithmic efficiency and cutting-edge artificial intelligence.
            </p>
            <p>
              My research, published in <strong>Scientific Reports (Nature Portfolio)</strong> and <strong>IEEE</strong>, 
              focuses on task scheduling and resource optimization in heterogeneous cloud environments. 
              I have architected over 10 specialized AI agents using state-of-the-art frameworks like AutoGen and LangGraph.
            </p>
          </div>
          <div className="about-stats">
            {stats.map((stat, i) => (
              <div key={i} className="glass-card stat-card">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

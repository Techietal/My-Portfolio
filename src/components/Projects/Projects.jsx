import React from 'react';
import './Projects.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const Projects = () => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  const projects = [
    {
      title: 'Project Pulse',
      icon: 'fa-chart-line',
      description: 'AI-powered project monitoring system orchestrating specialized agents for health reporting.',
      highlights: [
        'Sequential agent pipeline with typed state management',
        'ChromaDB-backed historical storage for trend analysis',
        'Streamlit dashboard with per-project risk metrics'
      ],
      tags: ['LangGraph', 'Azure DevOps', 'ChromaDB', 'Streamlit', 'Ollama']
    },
    {
      title: 'Heart Disease Prediction',
      icon: 'fa-heart-pulse',
      description: 'Hybrid ensemble model using medical datasets to predict cardiovascular risk.',
      highlights: [
        '93.44% accuracy via voting classifier ensemble',
        '33% reduction in log loss over base models',
        'Systematic feature selection for clinical efficiency'
      ],
      tags: ['XGBoost', 'SVM', 'Random Forest', 'Scikit-Learn']
    }
  ];

  return (
    <section id="projects" className={`projects reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <h2 className="section-title">Key Projects</h2>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <div key={i} className="glass-card project-card">
              <div className="project-icon">
                <i className={`fas ${proj.icon}`}></i>
              </div>
              <h3>{proj.title}</h3>
              <p className="project-desc">{proj.description}</p>
              <ul className="project-highlights">
                {proj.highlights.map((h, j) => (
                  <li key={j}>{h}</li>
                ))}
              </ul>
              <div className="project-tags">
                {proj.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

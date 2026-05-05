import React from 'react';
import './Experience.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const Experience = () => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  const experiences = [
    {
      company: 'MAQ Software',
      role: 'Associate Software Engineer',
      period: 'Jan 2026 – Present',
      bullets: [
        'Completed structured AI/ML and Agentic AI training covering Python, RAG, and multi-agent orchestration.',
        'Built 10 AI agents using Microsoft Copilot Studio, Semantic Kernel, AutoGen, and ChromaDB.',
        'Delivered a capstone Intelligent Client Delivery Agent with hybrid RAG and health scoring.'
      ],
      tags: ['AutoGen', 'Semantic Kernel', 'ChromaDB', 'LlamaIndex', 'RAG']
    },
    {
      company: 'Accenture',
      role: 'Advanced Application Engineer Analyst Intern',
      period: 'Jun – Jul 2025',
      bullets: [
        'Designed and tested SAP ABAP programs, CDS Views, and CPI integrations.',
        'Authored Functional Design (FD) and Technical Unit Test (TUT) plans.',
        'Facilitated knowledge transfer sessions, reducing onboarding ambiguity.'
      ],
      tags: ['SAP ABAP', 'CDS Views', 'CPI', 'Adobe Forms']
    },
    {
      company: 'IIIT Sonepat',
      role: 'Research Intern',
      period: 'Aug 2024 – May 2025',
      bullets: [
        'Designed a novel task scheduling algorithm reducing makespan by 23.2%.',
        'Developed an energy-constrained workflow scheduling algorithm published in Nature Portfolio.',
        'Benchmarked state-of-the-art scheduling heuristics for cost efficiency.'
      ],
      tags: ['Cloud Computing', 'Scheduling', 'DVFS']
    }
  ];

  return (
    <section id="experience" className={`experience reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experiences.map((exp, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="glass-card experience-card">
                <div className="experience-header">
                  <h3>{exp.role}</h3>
                  <span>{exp.period}</span>
                </div>
                <h4>{exp.company}</h4>
                <ul className="experience-bullets">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j}>{bullet}</li>
                  ))}
                </ul>
                <div className="experience-tags">
                  {exp.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

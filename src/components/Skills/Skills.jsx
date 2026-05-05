import React from 'react';
import './Skills.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const Skills = () => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  const skillGroups = [
    { 
      category: 'Programming Languages', 
      icon: 'fa-code',
      items: ['C++', 'Java', 'Python', 'JavaScript'] 
    },
    { 
      category: 'AI/ML Frameworks', 
      icon: 'fa-brain',
      items: ['LangChain', 'LangGraph', 'Crew AI', 'AutoGen', 'Semantic Kernel', 'PyTorch', 'Scikit-Learn'] 
    },
    { 
      category: 'Web & Backend', 
      icon: 'fa-laptop-code',
      items: ['React.js', 'Node.js', 'Express', 'FastAPI'] 
    },
    { 
      category: 'Databases', 
      icon: 'fa-database',
      items: ['MySQL', 'MongoDB', 'ChromaDB', 'PostgreSQL'] 
    },
    { 
      category: 'Tools & Platforms', 
      icon: 'fa-toolbox',
      items: ['Git', 'Docker', 'AWS', 'Azure', 'Microsoft Copilot Studio', 'SAP', 'LlamaIndex'] 
    }
  ];

  return (
    <section id="skills" className={`skills reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <div key={i} className="glass-card skill-card">
              <div className="skill-header">
                <i className={`fas ${group.icon}`}></i>
                <h3>{group.category}</h3>
              </div>
              <div className="skill-tags">
                {group.items.map(item => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

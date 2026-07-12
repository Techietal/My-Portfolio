import './Experience.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { defaultContent } from '../../data/defaultContent';

const Experience = ({
  experiences = defaultContent.experiences,
  title = defaultContent.settings.sectionTitles.experience,
}) => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  return (
    <section id="experience" className={`experience reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-num">02</span>
          <h2 className="section-title">{title}</h2>
          <span className="section-note">// Work</span>
        </div>
        <div className="timeline">
          {experiences.map((exp, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="experience-card">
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

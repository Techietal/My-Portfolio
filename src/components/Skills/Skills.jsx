import './Skills.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { defaultContent } from '../../data/defaultContent';

const Skills = ({
  skillGroups = defaultContent.skillGroups,
  title = defaultContent.settings.sectionTitles.skills,
}) => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  return (
    <section id="skills" className={`skills reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <h2 className="section-title">{title}</h2>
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

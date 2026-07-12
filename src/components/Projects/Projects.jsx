import './Projects.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { defaultContent } from '../../data/defaultContent';

const Projects = ({
  projects = defaultContent.projects,
  title = defaultContent.settings.sectionTitles.projects,
}) => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  return (
    <section id="projects" className={`projects reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-num">03</span>
          <h2 className="section-title">{title}</h2>
          <span className="section-note">// Build</span>
        </div>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <div key={i} className="project-card">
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

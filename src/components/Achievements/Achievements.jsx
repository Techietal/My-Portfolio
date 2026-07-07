import './Achievements.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { defaultContent } from '../../data/defaultContent';

const Achievements = ({
  achievements = defaultContent.achievements,
  title = defaultContent.settings.sectionTitles.achievements,
}) => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  return (
    <section id="achievements" className={`achievements reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <h2 className="section-title">{title}</h2>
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

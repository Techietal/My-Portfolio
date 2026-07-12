import portrait from '../../assets/Passport.png';
import './About.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { defaultContent } from '../../data/defaultContent';
import PortableText from '../PortableText/PortableText';

const About = ({
  settings = defaultContent.settings,
  stats = defaultContent.stats,
}) => {
  const [ref, isVisible] = useScrollReveal({ once: true });
  const about = settings.about || defaultContent.settings.about;
  const title = settings.sectionTitles?.about || defaultContent.settings.sectionTitles.about;

  return (
    <section id="about" className={`about reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-num">01</span>
          <h2 className="section-title">{title}</h2>
          <span className="section-note">// Background</span>
        </div>
        <div className="about-grid">
          <div className="about-portrait">
            <img src={portrait} alt={settings.hero?.eyebrow || 'Silaparasetti Lohith'} />
          </div>
          <div className="about-bio">
            <PortableText value={about.body} />
          </div>
        </div>
        <div className="about-stats">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

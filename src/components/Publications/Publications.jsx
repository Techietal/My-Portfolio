import './Publications.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { defaultContent } from '../../data/defaultContent';
import { externalLinkProps } from '../../utils/linkProps';

const Publications = ({
  publications = defaultContent.publications,
  settings = defaultContent.settings,
  title = defaultContent.settings.sectionTitles.publications,
}) => {
  const [ref, isVisible] = useScrollReveal({ once: true });
  const publicationCard = settings.publicationCard || defaultContent.settings.publicationCard;

  return (
    <section id="publications" className={`publications reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-num">04</span>
          <h2 className="section-title">{title}</h2>
          <span className="section-note">// Research</span>
        </div>
        <div className="publications-stack">
          {publications.map((pub, i) => (
            <div key={i} className="publication-card">
              <div className="pub-meta">
                <span className={`pub-badge ${pub.badgeClass}`}>{pub.badge}</span>
                <span className="pub-year">{pub.year}</span>
              </div>
              <h3 className="pub-title">{pub.title}</h3>
              <p className="pub-venue">{pub.venue}</p>
              <a href={pub.link} className="read-more" {...externalLinkProps(pub.link)}>
                {publicationCard.readMoreLabel} <i className={publicationCard.readMoreIconClass}></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;

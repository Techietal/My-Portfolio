import './Contact.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { defaultContent } from '../../data/defaultContent';
import { externalLinkProps } from '../../utils/linkProps';

const Contact = ({ settings = defaultContent.settings }) => {
  const [ref, isVisible] = useScrollReveal({ once: true });
  const contact = settings.contact || defaultContent.settings.contact;
  const title = settings.sectionTitles?.contact || defaultContent.settings.sectionTitles.contact;

  return (
    <section id="contact" className={`contact reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-num">07</span>
          <h2 className="section-title">{title}</h2>
          <span className="section-note">// Connect</span>
        </div>
        <div className="contact-card">
          <h3>{contact.headline}</h3>
          <p className="contact-subtitle">{contact.subtitle}</p>

          <div className="contact-info">
            {contact.items.map((info, i) => (
              <a key={`${info.label}-${info.href}-${i}`} href={info.href} className="contact-item" {...externalLinkProps(info.href)}>
                <i className={info.iconClass}></i>
                <div>
                  <span className="info-label">{info.label}</span>
                  <span className="info-value">{info.value}</span>
                </div>
              </a>
            ))}
          </div>

          <a href={contact.cta.href} className="cta-btn primary contact-btn" {...externalLinkProps(contact.cta.href)}>
            {contact.cta.label} <i className={contact.cta.iconClass}></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import React from 'react';
import './Contact.css';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const Contact = () => {
  const [ref, isVisible] = useScrollReveal({ once: true });

  const contactInfo = [
    { iconClass: 'fas fa-envelope', label: 'Email', value: 'lohith.its@gmail.com', href: 'mailto:lohith.its@gmail.com' },
    { iconClass: 'fas fa-phone', label: 'Phone', value: '+91 7386344894', href: 'tel:+917386344894' },
    { iconClass: 'fab fa-linkedin', label: 'LinkedIn', value: 'Silaparasetti Lohith', href: 'https://www.linkedin.com/in/lohith-silaparasetti-232166260/' },
    { iconClass: 'fab fa-github', label: 'GitHub', value: 'Techietal', href: 'https://github.com/Techietal' },
  ];

  return (
    <section id="contact" className={`contact reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="glass-card contact-card">
          <h3>Let's build something remarkable</h3>
          <p className="contact-subtitle">Currently open to new opportunities and collaborations in AI/ML.</p>
          
          <div className="contact-info">
            {contactInfo.map((info, i) => (
              <a key={i} href={info.href} className="contact-item" target="_blank" rel="noreferrer">
                <i className={info.iconClass}></i>
                <div>
                  <span className="info-label">{info.label}</span>
                  <span className="info-value">{info.value}</span>
                </div>
              </a>
            ))}
          </div>

          <a href="mailto:lohith.its@gmail.com" className="cta-btn primary contact-btn">Say Hello <i className="fas fa-paper-plane"></i></a>
        </div>
      </div>
    </section>
  );
};

export default Contact;

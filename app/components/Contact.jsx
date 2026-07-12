'use client';

import { useScrollReveal } from './useScrollReveal';

const externalLinkProps = (href = '') => /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noreferrer' } : {};

export default function Contact({ contact, socialLinks, section }) {
  const [ref, isVisible] = useScrollReveal({ once: true });
  const contactItems = socialLinks.filter((link) => link.showInContact);
  return <section id="contact" className={`contact reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}><div className="container">
    <div className="section-header"><span className="section-num">{section.number}</span><h2 className="section-title">{section.title}</h2><span className="section-note">{section.note}</span></div>
    <div className="contact-card"><h3>{contact.headline}</h3><p className="contact-subtitle">{contact.subtitle}</p><div className="contact-info">{contactItems.map((info) => <a key={info._id} href={info.href} className="contact-item" {...externalLinkProps(info.href)}><i className={info.iconClass} /><div><span className="info-label">{info.label}</span><span className="info-value">{info.value}</span></div></a>)}</div><a href={contact.cta.href} className="cta-btn primary contact-btn" {...externalLinkProps(contact.cta.href)}>{contact.cta.label} <i className={contact.cta.iconClass} /></a></div>
  </div></section>;
}

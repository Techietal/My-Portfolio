'use client';

const externalLinkProps = (href = '') => /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noreferrer' } : {};

export default function Footer({ settings, socialLinks, footer }) {
  const social = socialLinks.filter((link) => link.showInFooter !== false);
  return <footer className="footer"><div className="container footer-content"><div className="footer-logo">{settings.logoText}<span>{settings.logoAccent}</span></div><p className="copyright">{footer.copyrightTemplate.replace('{year}', new Date().getFullYear())}</p><div className="footer-socials">{social.map((link) => <a key={link._id} href={link.href} aria-label={link.label} {...externalLinkProps(link.href)}><i className={link.iconClass} /></a>)}</div></div></footer>;
}

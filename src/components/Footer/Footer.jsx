import './Footer.css';
import { defaultContent } from '../../data/defaultContent';
import { externalLinkProps } from '../../utils/linkProps';

const Footer = ({ settings = defaultContent.settings }) => {
  const logo = settings.logo || defaultContent.settings.logo;
  const socialLinks = (settings.socialLinks ?? defaultContent.settings.socialLinks)
    .filter((link) => link.showInFooter !== false);
  const copyrightTemplate =
    settings.footer?.copyrightTemplate || defaultContent.settings.footer.copyrightTemplate;

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          {logo.text}<span>{logo.accent}</span>
        </div>
        <p className="copyright">
          {copyrightTemplate.replace('{year}', new Date().getFullYear())}
        </p>
        <div className="footer-socials">
          {socialLinks.map((link) => (
            <a key={`${link.label}-${link.href}`} href={link.href} aria-label={link.label} {...externalLinkProps(link.href)}>
              <i className={link.iconClass}></i>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;

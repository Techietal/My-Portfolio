import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          SL<span>.</span>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} Silaparasetti Lohith. All rights reserved.
        </p>
        <div className="footer-socials">
          <a href="https://github.com/Techietal" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
          <a href="https://www.linkedin.com/in/lohith-silaparasetti-232166260/" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
          <a href="mailto:lohith.its@gmail.com"><i className="fas fa-envelope"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

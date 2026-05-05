import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = ["AI/ML Engineer", "Agentic Systems Builder", "Competitive Programmer"];
  const typingSpeed = 150;
  const deletingSpeed = 100;
  const pauseTime = 2000;

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        setText(currentRole.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      } else {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  // Determine if we should use 'a' or 'an' based on the first letter of the current role
  const currentRole = roles[roleIndex];
  const article = /^[AEIOU]/.test(currentRole) ? 'an' : 'a';

  return (
    <section id="hero" className="hero">
      <div className="container hero-content">
        <h2 className="hero-subtitle">Silaparasetti Lohith</h2>
        <h1 className="hero-title">
          I'm {article} <span className="role-text">{text}</span>
          <span className="cursor">|</span>
        </h1>
        <p className="hero-description">
          Published researcher · ICPC Rank 71 · Agent Builder. 
          Specializing in AI/ML and agentic systems with research in Nature Portfolio and IEEE.
        </p>
        
        <div className="hero-ctas">
          <a href="#projects" className="cta-btn primary">View Projects</a>
          <a href="#contact" className="cta-btn ghost">Get in Touch</a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/Techietal" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
          <a href="https://www.linkedin.com/in/lohith-silaparasetti-232166260/" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
          <a href="mailto:lohith.its@gmail.com"><i className="fas fa-envelope"></i></a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

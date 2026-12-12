import React from "react";
import '../About.css';
import aboutBg from "../About.png";
import { resumeUrl } from "../data";

function About() {
  const sectionStyle = {
    backgroundImage: `url(${aboutBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    width: '100%',
    minHeight: '100vh',
  };

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="hero-section position-relative overflow-hidden" style={sectionStyle}>
      <div className="hero-overlay"></div>

      {/* Social Sidebar (Desktop) */}
      <div className="d-none d-lg-flex flex-column position-absolute social-sidebar">
        <a
          href="https://www.linkedin.com/in/priya-prasad-96a73b184/"
          target="_blank"
          rel="noreferrer"
          className="social-icon"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <i className="fab fa-linkedin-in"></i>
        </a>
        <a
          href="https://github.com/priyaganga98"
          target="_blank"
          rel="noreferrer"
          className="social-icon"
          aria-label="GitHub"
          title="GitHub"
        >
          <i className="fab fa-github"></i>
        </a>
        <a
          href={resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="social-icon"
          aria-label="Resume"
          title="Resume"
        >
          <i className="fas fa-file-alt"></i>
        </a>
      </div>

      {/* Main Centered Content */}
      <div className="container hero-content d-flex flex-column justify-content-center align-items-center text-center" style={{ minHeight: '100vh' }}>
        <div className="hero-eyebrow mb-4">
          <span className="hero-status-dot"></span>
          <span>Java Backend Developer · Spring Boot · REST APIs</span>
        </div>

        <h1 className="hero-title mb-4">
          Hey, I'm <span className="hero-title-accent">Priya Prasad</span>
        </h1>

        <p className="hero-subtitle mb-5">
          Backend-focused Software Engineer with <strong>6 years of experience</strong> designing
          enterprise REST APIs in <strong>Java, Spring Boot, and Jersey</strong> — alongside{' '}
          <strong>Playwright</strong> automation, <strong>Oracle VBCS</strong> UIs, and{' '}
          <strong>AI-agent workflows</strong>.
        </p>

        {/* Action Buttons */}
        <div className="hero-cta-group">
          <a
            href="#projects"
            className="btn-hero-primary"
            onClick={(e) => handleScroll(e, 'projects')}
          >
            <span>Explore Projects</span>
            <i className="fas fa-arrow-right"></i>
          </a>
          <a
            href="#contact"
            className="btn-hero-secondary"
            onClick={(e) => handleScroll(e, 'contact')}
          >
            <i className="bi bi-envelope"></i>
            <span>Get in Touch</span>
          </a>
        </div>

        {/* Mobile / Tablet Social Links */}
        <div className="d-flex d-lg-none justify-content-center align-items-center mobile-social-links mt-4 pt-2">
          <a href="https://www.linkedin.com/in/priya-prasad-96a73b184/" target="_blank" rel="noreferrer" className="mobile-social-btn" aria-label="LinkedIn">
            <i className="fab fa-linkedin-in fa-lg"></i>
          </a>
          <a href="https://github.com/priyaganga98" target="_blank" rel="noreferrer" className="mobile-social-btn" aria-label="GitHub">
            <i className="fab fa-github fa-lg"></i>
          </a>
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="mobile-social-btn" aria-label="Resume">
            <i className="fas fa-file-alt fa-lg"></i>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#experience"
        onClick={(e) => handleScroll(e, 'experience')}
        className="mouse-container"
        aria-label="Scroll to experience"
      >
        <div className="mouse"></div>
      </a>
    </section>
  );
}

export default About;

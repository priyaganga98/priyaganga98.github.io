import React, { useState, useEffect } from 'react';
import { resumeUrl } from '../data';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar fixed-top navbar-expand-lg navbar-light portfolio-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container-fluid px-3 px-md-5">
        <a
          className="navbar-brand d-flex align-items-center"
          href="#about"
          onClick={(e) => handleScroll(e, 'about')}
          style={{ cursor: 'pointer' }}
        >
          <div className="rounded-circle overflow-hidden mr-2 navbar-brand-avatar">
            <img
              src="./priya.png"
              alt="Priya Prasad"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <span className="font-weight-bold text-uppercase navbar-brand-name">
            Priya Prasad
          </span>
        </a>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-controls="navbarSupportedContent"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarSupportedContent">
          <ul className="navbar-nav ml-auto align-items-lg-center text-center text-lg-left py-2 py-lg-0">
            <li className="nav-item">
              <a
                className="nav-link nav-link-modern px-3"
                href="#about"
                onClick={(e) => handleScroll(e, 'about')}
              >
                Home
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link nav-link-modern px-3"
                href="#experience"
                onClick={(e) => handleScroll(e, 'experience')}
              >
                Experience
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link nav-link-modern px-3"
                href="#skills"
                onClick={(e) => handleScroll(e, 'skills')}
              >
                Skills
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link nav-link-modern px-3"
                href="#projects"
                onClick={(e) => handleScroll(e, 'projects')}
              >
                Projects
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link nav-link-modern px-3"
                href="#contact"
                onClick={(e) => handleScroll(e, 'contact')}
              >
                Contact
              </a>
            </li>
            <li className="nav-item ml-lg-3">
              <a
                className="nav-resume-btn"
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                <i className="fas fa-file-alt"></i>
                <span>Resume</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

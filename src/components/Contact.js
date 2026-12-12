import React, { useState } from 'react';
import '../App.css';
import { resumeUrl } from '../data';

function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "priyaganga98@gmail.com";
  const phone = "+91 7025545433";

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2200);
        })
        .catch(() => {});
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-center">
          {/* Left Column */}
          <div className="col-lg-5 mb-4 mb-lg-0 text-center text-lg-left">
            <h2 className="contact-title">
              Reach out <br /> to me!
            </h2>
            <p className="contact-subtitle mb-0">
              Open to conversations on Java backend architectures, AI agent workflows, and test automation.
            </p>
          </div>

          {/* Right Column */}
          <div className="col-lg-7">
            <div className="contact-card text-center text-lg-left">
              <div className="contact-email-row">
                <a href={`mailto:${email}`} className="social-pill">
                  <i className="bi bi-envelope-fill"></i>
                  <span>{email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="copy-email-btn"
                >
                  <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'}`}></i>
                  <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>

              <div className="contact-social-row justify-content-center justify-content-lg-start">
                <a
                  href="tel:+917025545433"
                  className="contact-social-link"
                >
                  <i className="bi bi-telephone-fill"></i>
                  <span>{phone}</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/priya-prasad-96a73b184/"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-link"
                >
                  <i className="fab fa-linkedin-in"></i>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/priyaganga98"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-link"
                >
                  <i className="fab fa-github"></i>
                  <span>GitHub</span>
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-link"
                >
                  <i className="fas fa-file-alt"></i>
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="footer-bar">
          <span>© {new Date().getFullYear()} Priya Prasad. Built with React.</span>
          <button type="button" onClick={scrollToTop} className="back-to-top-btn">
            <i className="fas fa-arrow-up"></i>
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;

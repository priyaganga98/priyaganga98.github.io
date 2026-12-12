import React from "react";
import { skillsCategories, languages } from "../data";

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <h2 className="section-title">Skills &amp; Education</h2>
          <div className="section-line"></div>
        </div>

        <div className="row">
          {/* Left Column: Education */}
          <div className="col-lg-5 mb-4 mb-lg-0">
            <div className="info-panel-card d-flex flex-column justify-content-between">
              <div>
                <h3 className="panel-heading">
                  <span className="panel-heading-icon">
                    <i className="fas fa-graduation-cap"></i>
                  </span>
                  <span>Education</span>
                </h3>

                <div className="edu-card-inner">
                  <img
                    src="./gec.png"
                    alt="Government Engineering College, Thrissur"
                    className="edu-logo"
                  />
                  <div>
                    <h5 className="font-weight-bold text-dark mb-1">
                      Government Engineering College, Thrissur
                    </h5>
                    <p className="mb-1 text-muted" style={{ fontSize: '0.88rem' }}>
                      Thrissur, Kerala, India
                    </p>
                    <p className="mb-1 font-weight-bold" style={{ color: '#334155', fontSize: '0.95rem' }}>
                      B.Tech in Computer Science &amp; Engineering
                    </p>
                    <div className="edu-meta-badges">
                      <span className="edu-pill highlight">CGPA: 8.26/10</span>
                      <span className="edu-pill">Aug 2016 – May 2020</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div className="mt-4 pt-3" style={{ borderTop: '1px solid #f1f5f9' }}>
                <span className="skill-category-title mr-2">Languages:</span>
                <span className="text-muted" style={{ fontSize: '0.92rem', fontWeight: 600 }}>
                  {languages.join(" · ")}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Technical Skills */}
          <div className="col-lg-7">
            <div className="info-panel-card">
              <h3 className="panel-heading">
                <span className="panel-heading-icon">
                  <i className="fas fa-layer-group"></i>
                </span>
                <span>Technical Skills</span>
              </h3>

              {skillsCategories.map((category) => (
                <div key={category.title} className="skill-category-block">
                  <h4 className="skill-category-title">{category.title}</h4>
                  <div className="skills-badge-list">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;

import React from "react";
import { projects } from "../data";
import '../App.css';

const projectIcons = [
  "fas fa-id-card-alt",
  "fas fa-user-check",
  "fas fa-broadcast-tower"
];

function Project() {
  const columnClass =
    projects.length === 1
      ? "col-lg-8 mx-auto mb-4"
      : projects.length === 2
        ? "col-lg-6 mb-4"
        : "col-lg-4 col-md-6 mb-4";

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <h2 className="section-title">Projects</h2>
          <div className="section-line"></div>
        </div>

        <div className="row">
          {projects.map((project, index) => {
            const techList = (project.Used_technologies || "")
              .split(",")
              .map((item) => item.replace(/\.+$/, "").trim())
              .filter(Boolean);

            return (
              <div key={project.title} className={columnClass}>
                <div className="project-card h-100 d-flex flex-column text-left">
                  <div className="project-card-top">
                    <span className="project-icon-box" aria-hidden="true">
                      <i className={projectIcons[index % projectIcons.length]}></i>
                    </span>
                    <span className="project-date-pill">{project.subtitle}</span>
                  </div>

                  <h3 className="slider-title">{project.title}</h3>

                  <div className="slider-desc">
                    <ul className="styled-bullet-list">
                      {project.descriptionPoints &&
                        project.descriptionPoints.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                    </ul>
                  </div>

                  {techList.length > 0 && (
                    <div className="project-tech-stack mt-auto">
                      {techList.map((tech) => (
                        <span key={tech} className="project-tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Project;

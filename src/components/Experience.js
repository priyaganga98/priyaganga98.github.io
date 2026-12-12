import React from 'react';
import '../App.css';

const companies = [
  {
    id: 'oracle',
    name: 'Oracle',
    monogram: 'O',
    logoClass: 'oracle',
    location: 'Thiruvananthapuram, India',
    period: 'Dec 2021 – Present',
    isCurrent: true,
    roles: [
      {
        title: 'Senior Application Developer',
        date: 'Apr 2024 – Present',
        isCurrent: true,
        points: [
          'Architected and delivered production REST API endpoints for core enterprise features, enforcing strict input validation, standardized error contracts, and backward compatibility across client integrations.',
          'Built a Playwright UI and REST API automation framework executed daily via cron, expanding regression coverage and reducing post-release UI and API defects by 95%.',
          'Engineered AI agents with Oracle AI Agent Studio integrated with REST APIs to automate enterprise workflows; shortlisted as a finalist in an internal Oracle hackathon.',
          'Delivered 20+ enterprise UI pages across multiple applications using Oracle Visual Builder Cloud Service (VBCS), integrating modern client workflows with backend REST services.'
        ]
      },
      {
        title: 'Application Developer',
        date: 'Dec 2021 – Apr 2024',
        isCurrent: false,
        points: [
          'Designed, developed, and tested Jersey (JAX-RS) REST APIs for inter-service communication, optimizing payload contracts and adhering to enterprise reliability standards.',
          'Partnered with frontend engineers to integrate new REST API endpoints, resolving cross-layer contract and data-mapping bottlenecks during feature rollouts.',
          'Configured and scheduled JMeter performance test suites across multiple environments, monitoring throughput and latency metrics to safeguard system stability.'
        ]
      }
    ]
  },
  {
    id: 'incture',
    name: 'Incture Technologies',
    monogram: 'IT',
    logoClass: 'incture',
    location: 'Bengaluru, India',
    period: 'Oct 2020 – Dec 2021',
    isCurrent: false,
    roles: [
      {
        title: 'Associate Software Engineer',
        date: 'Jan 2021 – Dec 2021',
        isCurrent: false,
        points: [
          'Designed and developed scalable RESTful APIs using Spring MVC for enterprise products within a 20+ member engineering team.',
          'Delivered end-to-end client implementations and customizations, reducing recurring support tickets by 20%.',
          'Integrated and configured 3 external systems using public REST APIs, automating cross-platform data exchange.',
          'Owned QA and production issue triage, resolving critical defects to maintain application stability.'
        ]
      },
      {
        title: 'Java Developer (Trainee)',
        date: 'Oct 2020 – Jan 2021',
        isCurrent: false,
        points: [
          'Developed and enhanced enterprise Java applications and built Spring MVC RESTful APIs across Agile/Scrum sprints, consistently meeting delivery commitments.'
        ]
      }
    ]
  },
  {
    id: 'isro',
    name: 'Indian Space Research Organisation (ISRO)',
    monogram: 'IS',
    logoClass: 'isro',
    location: 'Thiruvananthapuram, India',
    period: 'Jul 2019 – Sep 2019',
    isCurrent: false,
    roles: [
      {
        title: 'Intern',
        date: 'Jul 2019 – Sep 2019',
        isCurrent: false,
        points: [
          'Built a Spring Boot web application featuring role-based access control and RESTful APIs for third-party integrations in a 4-member Agile team; contributed to architecture and maintainability reviews.'
        ]
      }
    ]
  }
];

function Experience() {
  return (
    <section id="experience" className="experience-section position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
          <div className="section-line"></div>
        </div>

        {/* All Companies Stacked Vertically */}
        <div className="mx-auto" style={{ maxWidth: '920px' }}>
          {companies.map((company) => (
            <div key={company.id} className="company-card">
              <div className="company-header">
                <div className="company-brand-group">
                  <div className={`exp-logo ${company.logoClass}`} aria-hidden="true">
                    {company.monogram}
                  </div>
                  <div>
                    <div className="exp-company">{company.name}</div>
                    <div className="exp-location">
                      <i className="bi bi-geo-alt"></i>
                      <span>{company.location}</span>
                    </div>
                  </div>
                </div>
                <span className={`exp-duration-pill ${company.isCurrent ? 'current-tenure' : ''}`}>
                  {company.period}
                </span>
              </div>

              <div className={`role-container ${company.roles.length === 1 ? 'single-role' : ''}`}>
                {company.roles.map((role, index) => (
                  <div
                    key={role.title}
                    className={`role-item position-relative ${role.isCurrent ? 'current' : ''} ${index < company.roles.length - 1 ? 'mb-4' : ''}`}
                  >
                    {company.roles.length > 1 && <div className="timeline-dot"></div>}
                    <div className="role-header-row">
                      <div className="exp-role-title">{role.title}</div>
                      {role.isCurrent && <span className="current-badge">Current</span>}
                    </div>
                    <div className="exp-date">{role.date}</div>
                    <div className="exp-desc">
                      <ul className="styled-bullet-list">
                        {role.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;

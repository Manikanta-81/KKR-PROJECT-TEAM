import React from 'react';
import '../styles/HandsOn.css';

const HandsOn = () => {
  const projects = [
    'AI Research Agents',
    'Autonomous Task Execution Agents',
    'RAG-powered Knowledge Bots',
    'Multi-Agent Collaboration Systems',
    'Tool-using AI Assistants',
    'End-to-End Agent Deployment'
  ];

  return (
    <section className="hands-on">
      <div className="container">
        <h2 className="section-title">Hands-On & Practical Learning</h2>
        <p className="hands-on-note">You will work on:</p>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-item">
              <span className="project-bullet">•</span>
              <span className="project-text">{project}</span>
            </div>
          ))}
        </div>
        <p className="hands-on-footer">
          Every module includes live demos, coding sessions, and assignments.
        </p>
      </div>
    </section>
  );
};

export default HandsOn;


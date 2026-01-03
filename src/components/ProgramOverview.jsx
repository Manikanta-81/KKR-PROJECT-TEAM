import React from 'react';
import '../styles/ProgramOverview.css';

const ProgramOverview = () => {
  return (
    <section className="program-overview">
      <div className="container">
        <div className="program-overview-content">
          <p className="program-presenter">KKRGENAI INNOVATIONS LLC PRESENTS</p>
          <h2 className="program-title">Program Overview</h2>
          <p className="program-description">
            A complete hands-on Agentic AI Master Program designed to help you master modern AI agent frameworks used in production systems.
          </p>
          
          <div className="focus-areas">
            <h3 className="focus-title">Focus Areas:</h3>
            <ul className="focus-list">
              <li>Building autonomous AI agents</li>
              <li>Orchestrating multi-agent systems</li>
              <li>Deploying scalable agent workflows</li>
              <li>Integrating LLMs with tools, memory, and APIs</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramOverview;


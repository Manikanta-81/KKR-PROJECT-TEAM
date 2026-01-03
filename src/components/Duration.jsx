import React from 'react';
import '../styles/Duration.css';

const Duration = () => {
  return (
    <section className="duration">
      <div className="container">
        <h2 className="section-title">Course Duration & Access</h2>
        <div className="duration-content">
          <div className="duration-main">
            <div className="duration-item">
              <h3 className="duration-label">Duration:</h3>
              <p className="duration-value">90 Days</p>
            </div>
          </div>
          
          <div className="lifetime-access">
            <h3 className="access-title">Lifetime Access includes:</h3>
            <ul className="access-list">
              <li>20+ Agentic AI Frameworks</li>
              <li>100+ Hours of Recorded Sessions</li>
              <li>Future content updates</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Duration;


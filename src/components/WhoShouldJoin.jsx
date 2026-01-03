import React from 'react';
import '../styles/WhoShouldJoin.css';

const WhoShouldJoin = () => {
  const targetAudience = [
    'Developers & Engineers',
    'AI / ML Aspirants',
    'Working Professionals',
    'Startup Founders',
    'Final-year students & Freshers'
  ];

  return (
    <section className="who-should-join">
      <div className="container">
        <h2 className="section-title">Who Should Join</h2>
        <div className="audience-list">
          {targetAudience.map((audience, index) => (
            <div key={index} className="audience-item">
              {audience}
            </div>
          ))}
        </div>
        <p className="no-experience-note">
          No prior Agentic AI experience required.
        </p>
      </div>
    </section>
  );
};

export default WhoShouldJoin;


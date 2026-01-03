import React from 'react';
import '../styles/Hero.css';

const Hero = ({ onEnrollClick, onCoursePlanClick }) => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-headline">
            🚀 Agentic AI Frameworks – 90-Day Master Program
          </h1>
          <p className="hero-subheadline">
            Build, deploy, and scale intelligent AI agents using real-world frameworks.
          </p>
          
          <div className="hero-badges">
            <span className="badge">New Batch: January 2026</span>
            <span className="badge">90 Days | 100+ Hours</span>
            <span className="badge">Real-Time Projects</span>
            <span className="badge">Lifetime Access to Recordings</span>
          </div>

          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={onEnrollClick}>
              Enroll Now
            </button>
            <button className="btn btn-secondary" onClick={onCoursePlanClick}>
              View Full Course Plan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


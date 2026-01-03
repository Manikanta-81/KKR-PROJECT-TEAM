import React from 'react';
import '../styles/Enrollment.css';

const Enrollment = () => {
  const enrollFormLink = 'https://docs.google.com/forms/d/1qtxAf4Nj5BhUkZR6MKg521iLUO1osGhtvB9cZcaaHFA/viewform';
  const coursePlanLink = 'https://docs.google.com/document/d/1UtPTBuAQwou4BY2IWx0lc5AmK__Itw7mFCSnhVsgVo0/edit';
  const contactNumber = '+1 (470) 861-6312';

  return (
    <section id="enrollment" className="enrollment">
      <div className="container">
        <h2 className="section-title enrollment-title">Enroll Now</h2>
        <p className="enrollment-subtitle">Start your journey to mastering Agentic AI Frameworks</p>
        
        <div className="enrollment-content">
          <div className="contact-info">
            <p className="contact-label">Contact Us:</p>
            <a href={`tel:${contactNumber.replace(/\s/g, '')}`} className="contact-number">
              {contactNumber}
            </a>
          </div>

          <div className="enrollment-buttons">
            <a 
              href={enrollFormLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-enroll"
            >
              Enroll Now
            </a>
            <a 
              href={coursePlanLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-course-plan"
            >
              View Detailed Course Plan
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Enrollment;


import React from 'react';
import '../styles/Header.css';

const Header = () => {
  const closeMobileMenu = () => {
    const nav = document.querySelector('.header-nav');
    nav.classList.remove('mobile-active');
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    closeMobileMenu();
  };

  const handleContactClick = () => {
    scrollToSection('enrollment');
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMobileMenu();
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo">
            <span className="logo-text">KKRGENAI</span>
          </div>
        </div>

        <nav className="header-nav">
          <ul className="nav-list">
            <li>
              <a href="#home" onClick={handleHomeClick}>
                Home
              </a>
            </li>
            <li>
              <a href="#enrollment" onClick={(e) => { e.preventDefault(); scrollToSection('enrollment'); }}>
                Contact
              </a>
            </li>
            <li>
              <a href="#curriculum" onClick={(e) => { e.preventDefault(); scrollToSection('curriculum'); }}>
                Our Services
              </a>
            </li>
            <li>
              <a href="#enrollment" onClick={(e) => { e.preventDefault(); scrollToSection('enrollment'); }}>
                Explore Now
              </a>
            </li>
          </ul>
          <div className="mobile-contact-btn">
            <button className="contact-btn" onClick={handleContactClick}>
              Contact Us
            </button>
          </div>
        </nav>

        <div className="header-right">
          <button className="contact-btn" onClick={handleContactClick}>
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-toggle" onClick={() => {
          const nav = document.querySelector('.header-nav');
          nav.classList.toggle('mobile-active');
        }}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Header;


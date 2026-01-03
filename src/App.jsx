import React from 'react';
import './styles/App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import ProgramOverview from './components/ProgramOverview';
import Curriculum from './components/Curriculum';
import HandsOn from './components/HandsOn';
import Duration from './components/Duration';
import WhoShouldJoin from './components/WhoShouldJoin';
import Testimonials from './components/Testimonials';
import Enrollment from './components/Enrollment';
import Footer from './components/Footer';

function App() {
  const scrollToEnrollment = () => {
    const enrollmentSection = document.getElementById('enrollment');
    if (enrollmentSection) {
      enrollmentSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openCoursePlan = () => {
    window.open(
      'https://docs.google.com/document/d/1UtPTBuAQwou4BY2IWx0lc5AmK__Itw7mFCSnhVsgVo0/edit',
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="App">
      <Header />
      <Hero 
        onEnrollClick={scrollToEnrollment}
        onCoursePlanClick={openCoursePlan}
      />
      <ProgramOverview />
      <div id="curriculum">
        <Curriculum />
      </div>
      <HandsOn />
      <Duration />
      <WhoShouldJoin />
      <Testimonials />
      <Enrollment />
      <Footer />
    </div>
  );
}

export default App;


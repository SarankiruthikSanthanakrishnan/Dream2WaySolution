import React from 'react';
import Footer from '../components/Footer';
import AboutHero from '../components/AboutHero';
import IdeaCreation from '../components/IdeaCreation';
import AboutIntro from '../components/AboutIntro';
import PathSection from '../components/PathSection';
import AboutTeam from '../components/AboutTeam';
import AboutTimeline from '../components/AboutTimeline';

const About = () => {
  return (
    <div className='overflow-hidden bg-white'>
      <div data-aos="fade-up">
        <AboutHero />
      </div>

      <div data-aos="fade-up">
        <IdeaCreation />
      </div>

      <div data-aos="fade-up">
        <AboutIntro />
      </div>

      <div data-aos="fade-up">
        <PathSection />
      </div>

      <div data-aos="fade-up">
        <AboutTimeline />
      </div>

      <div data-aos="fade-up">
        <AboutTeam />
      </div>

      <div data-aos="fade-up">
        <Footer />
      </div>
    </div>
  );
};

export default About;

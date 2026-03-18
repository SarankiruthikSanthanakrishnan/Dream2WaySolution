import React from 'react';
import Footer from '../components/Footer';
import PortfolioHero from '../components/PortfolioHero';
import Projects from '../components/Projects';
import PortfolioStats from '../components/PortfolioStats';
import PortfolioProcess from '../components/PortfolioProcess';

const Portfolio = () => {
  return (
    <div className='overflow-hidden bg-white'>
      <div data-aos="fade-up">
        <PortfolioHero />
      </div>

      <div data-aos="fade-up">
        <Projects />
      </div>

      <div data-aos="fade-up">
        <PortfolioProcess />
      </div>

      <div data-aos="fade-up">
        <PortfolioStats />
      </div>

      <div data-aos="fade-up">
        <Footer />
      </div>
    </div>
  );
};

export default Portfolio;

import React from 'react';
import HeroSection from '../components/HeroSection';
import Partner from '../components/Partner';
import Aboutus from '../components/Aboutus';
import Slider from '../components/Slider';
import Footer from '../components/Footer';
import SubFooter from '../components/SubFooter';
import Strategy from '../components/Strategy';
import ReviewSlider from '../components/ReviewSlider';

const Home = () => {
  return (
    <div className='overflow-hidden'>
      <div data-aos="fade-up">
        <HeroSection />
      </div>

      <div data-aos="fade-up">
        <Partner />
      </div>

      <div data-aos="fade-right">
        <Aboutus />
      </div>

      <div data-aos="zoom-in">
        <Slider />
      </div>

      <div data-aos="fade-up">
        <Strategy />
      </div>

      <div data-aos="fade-left">
        <ReviewSlider />
      </div>

      <div data-aos="zoom-in-up">
        <SubFooter />
      </div>

      <div data-aos="fade-up">
        <Footer />
      </div>
    </div>
  );
};

export default Home;

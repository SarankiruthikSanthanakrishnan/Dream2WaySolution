import React from 'react';
import Footer from '../components/Footer';
import ServiceHero from '../components/ServiceHero';
import ServicesGrid from '../components/ServiceGrid';
import ClientSay from '../components/ClientSay';
import FAQ from '../components/FAQ';

const Service = () => {
  return (
    <div className='overflow-hidden'>
      <div data-aos="fade-up">
        <ServiceHero />
      </div>

      <div data-aos="fade-up">
        <ServicesGrid />
      </div>

      <div data-aos="fade-right">
        <ClientSay />
      </div>

      <div data-aos="fade-left">
        <FAQ />
      </div>

      <div data-aos="fade-up">
        <Footer />
      </div>
    </div>
  );
};

export default Service;

import React from 'react';
import Footer from '../components/Footer';
import Contact from '../components/Contact';
import ContactHero from '../components/ContactHero';
import FAQ from '../components/FAQ'; // Reusing our beautiful FAQ block for the extra helpful links/support topics!

const Contactus = () => {
  return (
    <div className='overflow-hidden bg-gray-50'>
      <div data-aos="fade-up">
        <ContactHero />
      </div>

      <div data-aos="fade-up" data-aos-delay="100">
        <Contact />
      </div>

      {/* Adding FAQ section to the Contact page to give users immediate support topics and "helpful links" without needing to fill out the form for basic info. */}
      <div data-aos="fade-up">
         <FAQ />
      </div>

      <div data-aos="fade-up">
        <Footer />
      </div>
    </div>
  );
};

export default Contactus;

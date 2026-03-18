import React from 'react';
import Footer from '../components/Footer';
import BlogHero from '../components/BlogHero';
import BlogCard from '../components/BlogCard';
import BlogGroup from '../components/BlogGroup';
import BlogCategories from '../components/BlogCategories';
import BlogNewsletter from '../components/BlogNewsletter';

const Blog = () => {
  return (
    <div className='overflow-hidden bg-white'>
      <div data-aos="fade-in" data-aos-duration="1000">
        <BlogHero />
      </div>

      <div data-aos="fade-up" data-aos-duration="1000">
        <BlogCard />
      </div>

      <div data-aos="fade-up">
        <BlogCategories />
      </div>

      <div data-aos="fade-up">
        <BlogGroup />
      </div>

      <div data-aos="fade-in">
        <BlogNewsletter />
      </div>

      <div data-aos="fade-up">
        <Footer />
      </div>
    </div>
  );
};

export default Blog;

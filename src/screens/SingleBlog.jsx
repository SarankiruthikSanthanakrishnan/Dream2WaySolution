import React from 'react';
import Footer from '../components/Footer';
import ViewBlog from '../components/ViewBlog';

const SingleBlog = () => {
  return (
    <>
      <div data-aos="fade-up">
        <ViewBlog />
      </div>

      <div data-aos="fade-up">
        <Footer />
      </div>
    </>
  );
};

export default SingleBlog;

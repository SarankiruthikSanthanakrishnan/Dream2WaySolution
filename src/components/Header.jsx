import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../screens/Home';
import About from '../screens/About';
import Blog from '../screens/Blog';
import Portfolio from '../screens/Portfolio';
import Contactus from '../screens/Contactus';
import Service from '../screens/Service';
import SingleBlog from '../screens/SingleBlog';

const Header = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Service />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contactus />} />
        <Route path="/blog/single" element={<SingleBlog />} />
      </Routes>
    </div>
  );
};

export default Header;

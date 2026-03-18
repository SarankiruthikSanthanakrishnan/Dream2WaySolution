import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const linkStyle =
    'text-gray-700 hover:text-blue-700 transition-all duration-300';

  const activeStyle =
    'text-blue-700 border-b-2 border-blue-700 pb-1 transition-all duration-300';

  return (
    <div className="w-full">
      <div className="h-3 bg-blue-900"></div>

      <nav className="bg-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <img src={logo} alt="Dream2Way" className="h-10 w-auto" />

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-10 font-medium">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? activeStyle : linkStyle
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? activeStyle : linkStyle
                }
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  isActive ? activeStyle : linkStyle
                }
              >
                Services
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  isActive ? activeStyle : linkStyle
                }
              >
                Blog
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/portfolio"
                className={({ isActive }) =>
                  isActive ? activeStyle : linkStyle
                }
              >
                Portfolio
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? activeStyle : linkStyle
                }
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
          <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <ul
          className={`md:hidden flex flex-col items-center gap-6 font-medium overflow-hidden transition-all duration-300 ${
            open ? 'max-h-96 opacity-100 py-4' : 'max-h-0 opacity-0'
          }`}
        >
          <li>
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? activeStyle : linkStyle)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? activeStyle : linkStyle)}
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/services"
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? activeStyle : linkStyle)}
            >
              Services
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blog"
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? activeStyle : linkStyle)}
            >
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/portfolio"
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? activeStyle : linkStyle)}
            >
              Portfolio
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? activeStyle : linkStyle)}
            >
              Contact Us
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;

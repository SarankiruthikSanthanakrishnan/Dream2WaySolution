import React from 'react';
import logo from '../assets/logo.png';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ExternalLink } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#081327] pt-20 pb-10 px-6 text-gray-300 relative border-t-4 border-[#47B3DF]">
      {/* Decorative top blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-linear-to-b from-[#47B3DF]/10 to-transparent blur-2xl"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10 lg:gap-16 relative z-10 mb-16">
        
        {/* Company Info */}
        <div className="md:col-span-4">
          <div className="bg-white/5 p-4 rounded-2xl inline-block mb-6 backdrop-blur-sm border border-white/10">
            <img src={logo} alt="Dream2Way" className="h-12 filter brightness-0 invert opacity-90" />
          </div>
          <p className="text-gray-400 leading-relaxed mb-8">
            Dream2Way is a creative digital agency specializing in video
            production, social media marketing, and influencer marketing,
            helping brands grow through impactful strategies.
          </p>
          
          <div className="flex gap-4">
            {[
              { icon: <Facebook size={20} />, href: '#' },
              { icon: <Twitter size={20} />, href: '#' },
              { icon: <Instagram size={20} />, href: '#' },
              { icon: <Linkedin size={20} />, href: '#' },
            ].map((social, idx) => (
              <a key={idx} href={social.href} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#47B3DF] hover:text-white hover:border-[#47B3DF] transition-all duration-300 hover:-translate-y-1">
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="md:col-span-3">
          <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#47B3DF]"></span>
            Services
          </h3>
          <ul className="space-y-3">
            {[
              'Web Design', 'Full Stack Development', 'Android App Development',
              'SEO Service', 'SaaS Solutions', 'E-Commerce Design',
              'Social Media Marketing', 'Influencer Marketing', 'Video Content'
            ].map((service, idx) => (
              <li key={idx}>
                <a href="#" className="text-gray-400 hover:text-[#47B3DF] transition-colors flex items-center justify-between group">
                  <span>{service}</span>
                  <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div className="md:col-span-2">
          <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#47B3DF]"></span>
            Links
          </h3>
          <ul className="space-y-3">
            {[
              { label: 'Home', path: '/' },
              { label: 'About Us', path: '/about' },
              { label: 'Services', path: '/services' },
              { label: 'Blog', path: '/blog' },
              { label: 'Careers', path: '/careers' },
            ].map((link, idx) => (
              <li key={idx}>
                <NavLink to={link.path} className={({isActive}) => `flex items-center gap-2 transition-colors ${isActive ? 'text-[#47B3DF]' : 'text-gray-400 hover:text-white'}`}>
                  <span className="hover:translate-x-1 transition-transform">{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-[#47B3DF]"></span>
             Contact Us
          </h3>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-[#47B3DF]">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Email us at</p>
                <a href="mailto:abc@gmail.com" className="hover:text-[#47B3DF] transition-colors font-medium">abc@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-[#47B3DF]">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Call us on</p>
                <a href="tel:+91 987654321" className="hover:text-[#47B3DF] transition-colors font-medium">+91 987654321</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-[#47B3DF]">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Find us at</p>
                <p className="text-gray-300 leading-relaxed font-medium">
                  Abc street, Abc nagar,<br />
                  Madurai, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Dream2Way Solutions. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

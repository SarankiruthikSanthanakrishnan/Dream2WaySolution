import React from 'react';
import PortfolioImage from '../assets/portfolio-hero.png';
import { Briefcase, ArrowRight } from 'lucide-react';

const PortfolioHero = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#EAF2F9] to-white py-24 px-6 overflow-hidden">
      {/* Decorative background spheres */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#47B3DF] rounded-full mix-blend-multiply filter blur-3xl opacity-[0.03]"></div>
      <div className="absolute -bottom-10 left-10 w-[400px] h-[400px] bg-[#1E468D] rounded-full mix-blend-multiply filter blur-3xl opacity-[0.03]"></div>

      <div className="max-w-7xl mx-auto flex flex-col items-center relative z-10 pt-10">
        {/* Label Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm mb-10 border border-blue-50">
          <Briefcase className="w-4 h-4 text-[#47B3DF]" />
          <span className="text-sm font-medium text-[#1E468D] uppercase tracking-wider">Our Portfolio</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-4xl lg:text-5xl font-semibold leading-tight mb-6 text-gray-900">
              Projects That Speak for <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1E468D] to-[#47B3DF]">
                Themselves
              </span>
            </h1>

            <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 mb-8 font-light leading-relaxed">
              From initial concept to final execution, our work reflects our ongoing commitment to
              quality, innovative creativity, and delivering highly measurable results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-3.5 bg-[#1E468D] text-white rounded-full font-medium hover:bg-[#15346b] transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 group">
                View Latest Works
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center order-1 lg:order-2 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#EAF2F9] to-[#cde7f5] rounded-full filter blur-3xl opacity-50 transform scale-90"></div>
            <img
              src={PortfolioImage}
              alt="Our Case Studies"
              className="w-[85%] sm:w-[70%] lg:w-[90%] xl:w-full max-w-lg object-contain relative z-10 transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;

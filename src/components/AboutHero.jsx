import React from 'react';
import aboutHero from '../assets/about-hero.png';
import { ArrowDownRight, Sparkles } from 'lucide-react';

const AboutHero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gray-50 overflow-hidden pt-20">

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#47B3DF]/20 to-transparent rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-gradient-to-tr from-[#1E468D]/10 to-transparent rounded-full blur-[120px] -translate-x-1/4 translate-y-1/4 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* LEFT TEXT */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md mb-8 border border-white/40">
              <Sparkles className="w-4 h-4 text-[#47B3DF]" />
              <span className="text-sm font-medium text-[#1E468D] uppercase tracking-widest">
                About Our Agency
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-medium tracking-tight text-gray-900 leading-[1.15] mb-8">
              We engineer digital <br className="hidden md:block" />
              experiences that <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1E468D] to-[#47B3DF] font-semibold italic pr-2">
                fuel brand growth.
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-500 font-light leading-relaxed max-w-2xl mb-12">
              From creative storytelling to advanced technical solutions, we partner with ambitious brands to navigate and conquer the modern digital landscape.
            </p>

            <button className="h-14 px-8 bg-[#1E468D] text-white rounded-full font-medium flex items-center gap-3 hover:bg-[#15346b] transition-all group">
              Discover Our Story
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:rotate-45 transition-transform">
                <ArrowDownRight className="w-4 h-4 text-white" />
              </div>
            </button>

          </div>

          {/* RIGHT IMAGE + BADGE */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start gap-6">

            {/* Image */}
            <img
              src={aboutHero}
              alt="Digital Agency"
              className="w-full max-w-[420px] h-auto object-contain transition-transform duration-700 hover:scale-105"
            />

            {/* ✅ Badge beside (below in mobile, side feel in desktop) */}
            <div className="flex items-center gap-3 lg:ml-10">
              <div className="w-11 h-11 rounded-full bg-[#1E468D] text-white flex items-center justify-center text-sm font-semibold">
                10+
              </div>
              <p className="text-sm text-gray-600">
                Years of Experience
              </p>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
};

export default AboutHero;
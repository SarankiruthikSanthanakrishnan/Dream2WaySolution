import React from 'react';
import FooterImage from '../assets/FooterImage.png';
import { MoveUpRight, Sparkles } from 'lucide-react';

const SubFooter = () => {
  return (
    <section className="bg-gradient-to-r from-[#1E468D] to-[#244a86] py-10 md:py-14 px-4 md:px-8 relative overflow-hidden rounded-bl-[80px] rounded-br-[80px] mb-6 mx-2 md:mx-8 shadow-xl">

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Glow */}
      <div className="absolute right-0 top-0 w-52 h-52 bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>

      {/* 🚀 Rocket Image (FIXED) */}
      <img
        src={FooterImage}
        alt="rocket"
        className="
          absolute 
          left-[-20px] md:left-10 lg:left-20 
          bottom-0 
          h-[90%] md:h-[110%] 
          max-h-[420px]
          w-auto 
          object-contain 
          animate-float 
          z-10 
          pointer-events-none
        "
      />

      {/* Content */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:pl-40 lg:pl-64 relative z-20">

        {/* Text */}
        <div className="text-center md:text-left">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full border border-white/20 mb-3 backdrop-blur-sm">
            <Sparkles size={14} className="text-[#47B3DF]" />
            <span className="text-white text-[10px] font-semibold tracking-wider uppercase">
              Let's talk
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-white text-2xl md:text-4xl font-bold mb-3 tracking-tight leading-snug">
            Ready To Scale{' '}
            <span className="text-[#47B3DF]">Your Brand?</span>
          </h2>

          {/* Paragraph */}
          <p className="text-blue-100 text-sm md:text-base max-w-md mx-auto md:mx-0 leading-relaxed">
            Start your digital journey with us today and transform your ideas
            into exceptional digital experiences.
          </p>
        </div>

        {/* Button */}
        <button className="flex items-center gap-2 bg-white text-[#1E468D] font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 hover:bg-[#47B3DF] hover:text-white transition-all duration-300 text-sm md:text-lg group">
          
          Get Started Now

          <span className="bg-blue-50 group-hover:bg-white text-[#1E468D] p-1.5 rounded-full transition-colors">
            <MoveUpRight size={18} className="group-hover:rotate-45 transition-transform duration-300" />
          </span>
        </button>
      </div>
    </section>
  );
};

export default SubFooter;
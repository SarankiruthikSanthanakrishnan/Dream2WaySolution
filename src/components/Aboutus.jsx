import React from 'react';
import About from '../assets/Aboutus.jpg';
import { CheckCircle2 } from 'lucide-react';

const Aboutus = () => {
  return (
    <section className="py-24 px-6 overflow-hidden bg-gray-50">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Image Group */}
        <div className="lg:w-1/2 relative flex justify-center w-full">
          {/* Decorative shapes behind image */}
          <div className="absolute top-10 -left-10 w-full h-full border-2 border-[#47B3DF] rounded-[40px] rounded-bl-[120px] z-0"></div>
          <div className="absolute -bottom-6 -right-6 w-3/4 h-3/4 bg-linear-to-br from-[#1E468D]/10 to-transparent rounded-[40px] rounded-br-[120px] z-0"></div>
          
          <img
            src={About}
            alt="About Us"
            className="w-full max-w-md h-auto rounded-[40px] rounded-bl-[120px] shadow-2xl relative z-10 transition-transform duration-500 hover:-translate-y-2"
          />
          
          {/* Floating badge */}
          <div className="absolute -bottom-8 md:bottom-10 md:-left-12 bg-white px-6 py-4 rounded-xl shadow-xl z-20 flex items-center gap-4 border border-gray-100 animate-float" style={{animationDelay: '1s'}}>
            <div className="w-12 h-12 rounded-full bg-linear-to-br from-[#47B3DF] to-[#1E468D] flex items-center justify-center text-white font-bold text-xl">
              10+
            </div>
            <div>
              <p className="font-bold text-[#081327] leading-tight">Years of</p>
              <p className="text-gray-500 text-sm">Experience</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:w-1/2 max-w-xl">
          {/* Small label */}
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-1 bg-[#47B3DF] rounded-full"></span>
            <h3 className="text-base font-semibold uppercase tracking-wider bg-linear-to-r from-[#47B3DF] to-[#1E468D] bg-clip-text text-transparent">
              About Us
            </h3>
          </div>

          {/* Main title */}
          <h2 className="text-3xl md:text-5xl font-semibold mb-8 text-[#081327] leading-tight">
            Driving Brands Forward Through <span className="text-[#1E468D] font-medium">Digital Innovation</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Dream2Way is a creative digital agency delivering innovative and
            customized solutions for modern businesses. We specialize in video
            production, social media marketing, and influencer marketing,
            creating powerful digital experiences that enhance brand visibility,
            drive growth, and support long-term success.
          </p>

          {/* Bullet points */}
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              'Custom Digital Solutions',
              'Video Production & Content',
              'Social Media Strategy',
              'Influencer Marketing'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle2 className="text-[#47B3DF] fill-[#47B3DF]/10" size={24} />
                <span className="text-gray-700 font-medium">{item}</span>
              </div>
            ))}
          </div>

          <button className="bg-white border-2 border-[#1E468D] text-[#1E468D] hover:bg-[#1E468D] hover:text-white px-8 py-3 rounded-full font-semibold transition-colors duration-300">
            Discover More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Aboutus;

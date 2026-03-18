import React from 'react';
import aboutImg from '../assets/about-video.jpg';
import { Play } from 'lucide-react';

const AboutIntro = () => {
  return (
    <section className="py-32 px-6 bg-[#081327] text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1E468D]/30 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Images/Video */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-[2rem] overflow-hidden group w-full aspect-[4/3]">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
              <img
                src={aboutImg}
                alt="Company Culture"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                 <button className="w-24 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-500 group/btn">
                    <Play className="w-8 h-8 text-white group-hover/btn:text-[#1E468D] ml-1 transition-colors" fill="currentColor" />
                 </button>
              </div>
            </div>

            {/* Stats Overlays */}
            <div className="absolute -bottom-10 right-4 lg:-right-10 bg-gradient-to-br from-[#47B3DF] to-[#1E468D] p-8 rounded-3xl shadow-2xl backdrop-blur-md border border-white/10 w-48 text-center z-30" data-aos="fade-up">
               <h3 className="text-4xl font-semibold mb-2 text-white">100+</h3>
               <p className="text-white/80 text-sm font-medium uppercase tracking-wider">Clients Worldwide</p>
            </div>
          </div>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
               <span className="w-2 h-2 rounded-full bg-[#47B3DF]"></span>
               <span className="text-sm font-medium text-white/90 uppercase tracking-widest">Who We Are</span>
            </div>

            <h2 className="text-3xl lg:text-5xl font-medium leading-[1.15] mb-8">
              Creative Minds. <br />
              <span className="text-[#47B3DF] font-semibold italic">Smart Solutions.</span>
            </h2>

            <p className="text-white/60 text-lg font-light leading-relaxed mb-12">
              At Dream2Way, we believe every successful project starts with profoundly understanding your vision. Our team blends artful creativity, cutting-edge technology, and rigorous strategy to deliver customized digital systems that drive monumental results.
            </p>

            <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
               <div>
                  <h4 className="text-3xl font-semibold text-white mb-2">10+</h4>
                  <p className="text-white/50 text-sm font-light uppercase tracking-wider">Years Experience</p>
               </div>
               <div>
                  <h4 className="text-3xl font-semibold text-white mb-2">250+</h4>
                  <p className="text-white/50 text-sm font-light uppercase tracking-wider">Projects Completed</p>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutIntro;

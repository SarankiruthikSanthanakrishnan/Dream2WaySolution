import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import blogHeroImg from '../assets/blog-hero.png';

const BlogHero = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center bg-white overflow-hidden pt-24 pb-16">
      
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#f0f9ff] -skew-x-12 translate-x-20 z-0 hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* ✅ Centered Label Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white shadow-sm mb-8 border border-blue-50 mx-auto lg:mx-0">
              <BookOpen className="w-4 h-4 text-[#47B3DF]" />
              <span className="text-sm font-semibold text-[#1E468D] uppercase tracking-wider">
                Our Blog
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6">
              Digital Marketing & <br />
              <span className="text-[#1E468D]">
                Technology Insights
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-2xl mb-8">
              Insights, ideas, and updates from the world of digital marketing,
              design, development, and technology—crafted to inform, inspire,
              and help your business grow.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-5">
              
              <button className="h-14 px-10 bg-[#1E468D] text-white rounded-md font-semibold flex items-center gap-3 hover:bg-[#081327] transition-all shadow-md group">
                Explore Articles
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Readers */}
              <div className="flex items-center gap-3 py-2 px-4 border-l-2 border-slate-200">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white"
                    ></div>
                  ))}
                </div>
                <p className="text-sm text-slate-500 font-medium">
                  Join 5k+ readers
                </p>
              </div>

            </div>
          </div>

          {/* Image Section */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px]">
              
              <img
                src={blogHeroImg}
                alt="Digital Marketing Illustration"
                className="w-full h-auto object-contain drop-shadow-sm"
              />

              {/* Glow Effect */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#47B3DF]/10 rounded-full blur-3xl"></div>
            
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BlogHero;
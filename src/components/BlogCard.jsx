import React from 'react';
import { NavLink } from 'react-router-dom';
import BlogImg from '../assets/Blog1.jpg';
import { Clock, ArrowRight, ArrowUpRight } from 'lucide-react';

const BlogCard = () => {
  return (
    <section className="px-6 relative z-20 pb-24 bg-white py-10">
      <div className="max-w-7xl mx-auto">
        
        {/* The Card - Refined & Minimalist */}
        <div className="bg-white border border-slate-100 overflow-hidden group transition-all duration-300 hover:border-slate-200">
          <div className="flex flex-col lg:flex-row">
            
            {/* LEFT IMAGE - Clean & Sharp */}
            <div className="relative w-full lg:w-[45%] h-[400px] lg:h-[550px] overflow-hidden shrink-0">
              <img
                src={BlogImg}
                alt="Featured Blog"
                className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              {/* Simple Badge */}
              <div className="absolute top-8 left-8 z-20">
                <div className="bg-[#1E468D] text-white px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em]">
                  Featured Article
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT - High Contrast */}
            <div className="w-full lg:w-[55%] p-8 lg:p-20 flex flex-col justify-center bg-white">
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[#1E468D] text-xs font-bold uppercase tracking-widest">
                  Marketing Trends
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
                <span className="flex items-center gap-2 text-slate-400 text-sm font-medium uppercase tracking-tighter">
                  <Clock className="w-3.5 h-3.5" /> 8 Min Read
                </span>
              </div>

              {/* Title - Bold & Professional */}
              <h2 className="text-3xl lg:text-5xl font-bold mb-8 text-slate-900 leading-tight">
                The Anatomy of a <br className="hidden lg:block"/> 
                <span className="text-[#1E468D]">Viral Social Campaign</span>
              </h2>

              {/* Description */}
              <p className="text-slate-500 text-lg font-normal leading-relaxed mb-12 max-w-lg border-l-2 border-slate-100 pl-6">
                Going viral is rarely an accident. We break down the exact mathematical and psychological frameworks required to manufacture organic social media growth.
              </p>

              {/* Link - Minimalist Button */}
              <NavLink 
                to="/blog/single" 
                target="_blank" 
                className="inline-flex items-center gap-4 text-slate-900 font-bold uppercase text-xs tracking-widest group/btn border-b-2 border-slate-100 pb-2 hover:border-[#1E468D] transition-all w-max"
              >
                Read Full Case Study
                <ArrowUpRight className="w-4 h-4 text-[#1E468D] transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
              </NavLink>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default BlogCard;
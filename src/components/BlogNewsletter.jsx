import React from 'react';
import { ArrowRight } from 'lucide-react';

const BlogNewsletter = () => {
  return (
    <section className="py-0 relative">
      <div className="bg-[#1E468D] py-24 px-6 relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute -bottom-10 right-0 w-[600px] h-[600px] bg-[#47B3DF] rounded-full filter blur-[150px] opacity-30"></div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          
          <h2 className="text-3xl lg:text-5xl font-medium text-white leading-[1.2] mb-6">
            Join our weekly <span className="font-semibold italic text-[#47B3DF]">Digest</span>
          </h2>
          
          <p className="text-blue-100/80 font-light text-lg lg:text-xl mb-12 max-w-2xl mx-auto">
            Get exclusive marketing strategies, UX trends, and development insights delivered directly to your inbox every Thursday.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-8 py-4 text-white placeholder:text-white/50 focus:outline-none focus:border-[#47B3DF] focus:bg-white/20 transition-all text-lg font-light"
            />
            <button 
              type="button" 
              className="bg-white text-[#1E468D] font-medium flex items-center justify-center gap-2 px-10 py-4 rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)] shrink-0"
            >
              Subscribe <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-white/40 text-sm mt-6 font-light">
            We respect your privacy. Unsubscribe anytime with one click.
          </p>

        </div>
      </div>
    </section>
  );
};

export default BlogNewsletter;

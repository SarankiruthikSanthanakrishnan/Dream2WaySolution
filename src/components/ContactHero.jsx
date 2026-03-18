import React from 'react';
import { Mail, ArrowDown } from 'lucide-react';

const ContactHero = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#EAF2F9] to-white py-24 px-6 overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#47B3DF] rounded-full mix-blend-multiply filter blur-3xl opacity-[0.03]"></div>
      <div className="absolute -bottom-10 left-10 w-[400px] h-[400px] bg-[#1E468D] rounded-full mix-blend-multiply filter blur-3xl opacity-[0.03]"></div>

      <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10 pt-10">
        {/* Label Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm mb-10 border border-blue-50">
          <Mail className="w-4 h-4 text-[#47B3DF]" />
          <span className="text-sm font-medium text-[#1E468D] uppercase tracking-wider">Reach Out</span>
        </div>

        <h1 className="text-4xl lg:text-6xl font-semibold leading-tight mb-6 text-gray-900">
          Get in Touch With <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1E468D] to-[#47B3DF]">
            Our Team
          </span>
        </h1>

        <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          Whether you have a question about our services, need to discuss a new project, or just want to say hello, we're here and ready to help you grow.
        </p>

        <button 
          onClick={() => window.scrollTo({ top: document.body.scrollHeight/2, behavior: 'smooth' })}
          className="w-14 h-14 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#1E468D] hover:bg-[#EAF2F9] transition-colors group"
        >
          <ArrowDown className="w-6 h-6 animate-bounce group-hover:animate-none" />
        </button>
      </div>
    </section>
  );
};

export default ContactHero;

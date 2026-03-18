import React, { useState, useRef } from 'react';
import { ChevronDown, MessageSquare } from 'lucide-react';

const FAQ = () => {
  const faqData = [
    {
      question: 'What services does Dream2Way offer?',
      answer:
        'We provide video production, social media marketing, influencer marketing, web design, full stack development, Android app development, SEO services, SaaS solutions, and eCommerce design.',
    },
    {
      question: 'How do you start a new project?',
      answer:
        'We begin by understanding your business goals and requirements, then create a customized strategy and clear project plan before execution.',
    },
    {
      question: 'Do you provide customized solutions?',
      answer:
        'Yes, all our services are tailored to match your business needs, target audience, and growth objectives.',
    },
    {
      question: 'How long does it take to complete a project?',
      answer:
        'Project timelines vary based on scope and complexity, but we always ensure timely delivery with quality execution.',
    },
    {
      question: 'Will my website and services be mobile-friendly?',
      answer:
        'Absolutely. All our designs and digital solutions are optimized for mobile, tablet, and desktop devices.',
    },
    {
      question: 'How can I get started with Dream2Way?',
      answer:
        'You can contact us through our website or reach out directly to discuss your project and start your digital journey.',
    },
  ];

  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="bg-gray-50 py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-16 lg:gap-24 items-start">
        {/* LEFT SIDE (FAQ) */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white mb-6 border border-gray-200">
             <MessageSquare className="w-4 h-4 text-[#1E468D]" />
            <span className="text-xs font-medium text-[#1E468D] uppercase tracking-wider">FAQ</span>
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-semibold mb-10 text-gray-900">
            Questions? <br className="hidden lg:block"/> Look Here.
          </h2>

          <div className="space-y-4">
            {faqData.map((item, i) => {
               const isOpen = openIndex === i;
               return (
                <div
                  key={i}
                  className={`bg-white rounded-2xl border transition-all duration-300 ${isOpen ? 'border-[#47B3DF] shadow-md' : 'border-gray-200 shadow-sm hover:border-gray-300'}`}
                >
                  {/* Question */}
                  <button
                    onClick={() => toggle(i)}
                    className="w-full flex justify-between items-center p-6 text-left group"
                  >
                    <span className={`font-medium pr-4 transition-colors ${isOpen ? 'text-[#1E468D]' : 'text-gray-900 group-hover:text-[#1E468D]'}`}>
                       {item.question}
                    </span>

                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-[#EAF2F9] text-[#1E468D]' : 'bg-gray-50 text-gray-400 group-hover:bg-gray-100'}`}>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </button>

                  {/* Answer */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-gray-600 font-light leading-relaxed px-6 pb-6 pt-0">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
               )
            })}
          </div>
        </div>

        {/* RIGHT SIDE (FORM) */}
        <div className="bg-gradient-to-br from-[#1E468D] to-[#0f244b] rounded-[2.5rem] p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#47B3DF] opacity-20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

           <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-semibold mb-2">
              Let's Talk About Your Project
            </h3>
            <p className="text-blue-100 font-light mb-10 text-sm sm:text-base">
               Tell us a bit about yourself and we'll get in touch with you shortly.
            </p>

            <form className="space-y-6">
              <div className="space-y-1">
                 <label className="text-xs font-medium text-blue-200 uppercase tracking-wider pl-1">Full Name</label>
                 <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-blue-200/50 focus:outline-none focus:border-[#47B3DF] focus:ring-1 focus:ring-[#47B3DF] transition-all"
                 />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <div className="space-y-1">
                   <label className="text-xs font-medium text-blue-200 uppercase tracking-wider pl-1">Mobile Number</label>
                   <input
                    type="text"
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-blue-200/50 focus:outline-none focus:border-[#47B3DF] focus:ring-1 focus:ring-[#47B3DF] transition-all"
                   />
                 </div>

                 <div className="space-y-1">
                   <label className="text-xs font-medium text-blue-200 uppercase tracking-wider pl-1">Email Id</label>
                   <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-blue-200/50 focus:outline-none focus:border-[#47B3DF] focus:ring-1 focus:ring-[#47B3DF] transition-all"
                   />
                 </div>
              </div>

              <div className="space-y-1">
                 <label className="text-xs font-medium text-blue-200 uppercase tracking-wider pl-1">Message</label>
                 <textarea
                  placeholder="Tell us about your project requirements..."
                  rows="4"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-blue-200/50 focus:outline-none focus:border-[#47B3DF] focus:ring-1 focus:ring-[#47B3DF] transition-all resize-none"
                 ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#47B3DF] to-[#3a9ac2] text-white font-semibold px-6 py-4 rounded-xl hover:shadow-[0_0_20px_rgba(71,179,223,0.4)] transition-all duration-300 mt-4 active:scale-[0.98]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

import React from 'react';
import { ArrowRight } from 'lucide-react';

const PathSection = () => {
  const items = [
    {
      title: 'Our Mission',
      desc: 'To deliver exceptional creative and reliable digital solutions that inherently help modern businesses scale massively. We fixate purely on high quality, digital innovation, and generating strictly measurable outcomes.',
      num: '01'
    },
    {
      title: 'Our Vision',
      desc: 'To become a definitive, globally trusted digital partner for the worlds leading brands. We aim to lead through raw creativity, deep technical excellence, and transparent collaboration methodologies.',
      num: '02'
    },
    {
      title: 'Our Purpose',
      desc: 'To passionately transform conceptual ideas into incredibly impactful digital experiences. We empower brands to connect intimately, engage deeply, and succeed wildly online.',
      num: '03'
    },
  ];

  return (
    <section className="py-32 px-6 bg-gray-50 z-10 relative">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-5xl font-medium text-gray-900 leading-[1.2]">
              Focused on <span className="text-[#1E468D] font-semibold">Purpose</span>, <br />
              Driven by <span className="text-[#47B3DF] font-semibold italic">Impact.</span>
            </h2>
          </div>
          <p className="text-gray-500 font-light text-lg max-w-md md:text-right leading-relaxed">
            At every stage of our explosive growth, our fundamental core values have remained strictly unchanged.
          </p>
        </div>

        {/* Interactive List Rows instead of generic cards */}
        <div className="flex flex-col border-t border-gray-200">
          {items.map((item, i) => (
            <div 
              key={i}
              data-aos="fade-up"
              className="group flex flex-col md:flex-row md:items-center py-12 border-b border-gray-200 hover:bg-white transition-colors duration-500 cursor-default px-6 -mx-6 rounded-3xl"
            >
              <div className="w-full md:w-[15%] text-2xl font-light text-gray-300 group-hover:text-[#47B3DF] mb-4 md:mb-0 transition-colors duration-500">
                {item.num}
              </div>
              <div className="w-full md:w-[25%] text-2xl lg:text-4xl font-medium text-gray-900 group-hover:text-[#1E468D] mb-4 md:mb-0 transition-colors duration-500">
                {item.title}
              </div>
              <div className="w-full md:w-[50%] text-gray-500 font-light text-lg leading-relaxed md:pr-10">
                {item.desc}
              </div>
              <div className="hidden md:flex w-[10%] justify-end opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                <div className="w-12 h-12 rounded-full border border-[#1E468D] text-[#1E468D] flex items-center justify-center">
                   <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PathSection;

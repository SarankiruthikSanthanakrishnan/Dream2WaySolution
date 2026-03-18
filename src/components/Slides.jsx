import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Slides = ({ data = [] }) => {
  const [index, setIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setVisibleCards(1);
      else if (window.innerWidth < 1024) setVisibleCards(2);
      else setVisibleCards(3);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const next = () => {
    if (index < data.length - visibleCards) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <div className="relative max-w-7xl mx-auto py-8 px-4 lg:px-10">
      {/* Navigation Buttons */}
      <button
        onClick={prev}
        disabled={index === 0}
        className={`absolute left-0 lg:-left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center 
          justify-center bg-white shadow-md border border-gray-100 rounded-full transition-all
           duration-300 ${index === 0 ? 'opacity-0 cursor-default' : 
            'hover:bg-[#47B3DF] hover:text-white text-[#1E468D]'}`}
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={next}
        disabled={index >= data.length - visibleCards}
        className={`absolute right-0 lg:-right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center 
          justify-center bg-white shadow-md border border-gray-100 rounded-full transition-all
           duration-300 ${index >= data.length - visibleCards ? 'opacity-0 cursor-default' : 
            'hover:bg-[#47B3DF] hover:text-white text-[#1E468D]'}`}
      >
        <ChevronRight size={20} />
      </button>

      {/* Slider Window */}
      <div className="overflow-hidden py-4">
        <div
          className="flex gap-4 lg:gap-6 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${index * (100 / visibleCards)}%)`,
          }}
        >
          {data.map((item, i) => (
            <div
              key={i}
              style={{ 
                minWidth: `calc(${100 / visibleCards}% - ${(visibleCards - 1) * (visibleCards === 1 ? 0 : visibleCards === 2 ? 1 : 1.5)}rem / ${visibleCards})` 
              }}
              className="bg-white border border-gray-100 shadow-sm hover:shadow-xl rounded-2xl
                p-6 transition-all duration-300 hover:-translate-y-1.5 group relative overflow-hidden"
            >
              {/* Subtle background glow */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-linear-to-bl from-[#47B3DF]/10 
                to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity 
                duration-500 blur-xl"></div>

              <div className="flex flex-col gap-4 relative z-10">
                {/* Header: Icon + Title in Flex Row */}
                <div className="flex items-center gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-linear-to-br from-[#1E468D] to-[#47B3DF]
                    text-white flex items-center justify-center text-xl shadow-md shadow-blue-500/20
                    transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#081327] group-hover:text-[#1E468D] 
                    transition-colors leading-tight">
                    {item.title}
                  </h3>
                </div>

                {/* Content */}
                <div>
                  <p className="text-gray-600 leading-snug text-sm">
                    {item.description}
                  </p>
                </div>
                
                {/* Footer Action */}
                <div className="text-[#47B3DF] font-semibold text-xs flex items-center gap-1.5 
                  opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  Read More <ArrowRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Note: Ensure you import ArrowRight from lucide-react if you use it in the footer
import { ArrowRight } from 'lucide-react';

export default Slides;
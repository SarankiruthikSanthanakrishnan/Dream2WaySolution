import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const reviews = [
  {
    name: 'Mani',
    role: 'Real Estate',
    text: 'Dream2Way truly understands our brand and delivered outstanding results. Their video production and social media marketing helped us increase our online visibility and engagement. The team was professional, creative, and easy to work with.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400',
    avatar: 'https://i.pravatar.cc/150?u=mani'
  },
  {
    name: 'Arun',
    role: 'Startup Founder',
    text: 'Amazing service and support. highly recommend for digital growth. The strategies they implemented transformed our business within months, bringing in quality leads that turned into loyal customers.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=400&h=400',
    avatar: 'https://i.pravatar.cc/150?u=arun'
  },
  {
    name: 'Priya',
    role: 'E-commerce Owner',
    text: 'The web design and development team at Dream2Way exceeded my expectations. Our new online store is fast, beautiful, and our conversion rates have doubled since launch.',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=400&h=400',
    avatar: 'https://i.pravatar.cc/150?u=priya'
  }
];

const ReviewSlider = () => {
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [index, isAnimating]);

  const handleNext = () => {
    if(isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) => (prev + 1) % reviews.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrev = () => {
    if(isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section className="py-24 px-6 bg-gray-50 overflow-hidden relative">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20px 20px, #e5e7eb 2px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* LEFT SIDE */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 mb-4 bg-white px-4 py-2 rounded-full shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#47B3DF] animate-pulse"></span>
            <p className="uppercase tracking-wider text-sm font-bold text-[#1E468D]">
              Testimonials
            </p>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-[#081327] leading-tight">
            Words From <br/> <span className="text-transparent bg-clip-text bg-linear-to-r from-[#1E468D] to-[#47B3DF]">Our Clients</span>
          </h2>

          <p className="text-gray-600 mt-6 text-lg max-w-md leading-relaxed">
            Don't just take our word for it. Read honest reviews and experiences shared by the amazing people we work with.
          </p>

          {/* Controls */}
          <div className="flex gap-4 mt-10">
            <button
              onClick={handlePrev}
              className="w-14 h-14 rounded-full border-2 border-gray-200 bg-white hover:border-[#47B3DF] hover:bg-[#47B3DF] hover:text-white transition-all duration-300 flex items-center justify-center group"
            >
              <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
            </button>

            <button
              onClick={handleNext}
              className="w-14 h-14 rounded-full border-2 border-transparent bg-[#1E468D] text-white hover:bg-[#081327] transition-all duration-300 flex items-center justify-center group shadow-lg shadow-blue-900/20"
            >
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          {/* Indicators */}
          <div className="flex gap-2 mt-8">
            {reviews.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${index === i ? 'w-8 bg-[#47B3DF]' : 'w-2 bg-gray-300 hover:bg-gray-400'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-7 relative">
          {/* Decorative element */}
          <div className="absolute -top-10 -right-10 text-[#47B3DF]/10 hidden md:block">
            <Quote size={200} />
          </div>

          <div
            className={`flex flex-col md:flex-row items-stretch gap-0 w-full rounded-3xl overflow-hidden shadow-2xl transition-opacity duration-300 ${isAnimating ? 'opacity-50' : 'opacity-100'}`}
          >
            {/* Image Side */}
            <div className="md:w-2/5 relative h-64 md:h-auto">
              <img
                src={reviews[index].image}
                alt={reviews[index].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>
            </div>

            {/* Content Side */}
            <div className="md:w-3/5 bg-white p-8 md:p-12 relative flex flex-col justify-center">
              <Quote className="absolute top-8 right-8 text-blue-50" size={60} />
              
              <div className="flex text-yellow-400 mb-6 gap-1 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-700 text-lg md:text-xl font-medium leading-relaxed italic mb-8 relative z-10 w-full pr-10">
                "{reviews[index].text}"
              </p>

              <div className="flex items-center gap-4 mt-auto relative z-10 border-t border-gray-100 pt-6">
                <img
                  src={reviews[index].avatar}
                  alt={reviews[index].name}
                  className="w-14 h-14 rounded-full border-2 border-white shadow-md object-cover"
                />
                <div>
                  <h4 className="font-bold text-lg text-[#081327]">{reviews[index].name}</h4>
                  <p className="text-[#47B3DF] font-medium">{reviews[index].role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewSlider;

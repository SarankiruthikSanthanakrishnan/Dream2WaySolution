import React from 'react';
import { Target, TrendingUp, Zap, ShieldCheck } from 'lucide-react';

const Partner = () => {
  return (
    <section className="bg-white py-20 relative overflow-hidden">
      {/* Subtle dotted background pattern */}
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#e5e7eb 1px, transparent 1px)', backgroundSize: '24px 24px', opacity: 0.5 }}></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          {/* Label */}
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-6">
            <h2 className="text-sm font-semibold tracking-wider uppercase bg-linear-to-r from-[#47B3DF] to-[#1E468D] bg-clip-text text-transparent">
              Partnered for Success
            </h2>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-semibold text-[#081327] mb-6 tracking-tight">
            Driving Success for <br className="hidden md:block"/><span className="text-[#1E468D] font-medium">Leading Brands</span>
          </h1>

          {/* Description */}
          <p className="max-w-2xl text-gray-600 text-lg md:text-xl leading-relaxed">
            We help industry-leading businesses accelerate growth through
            innovative digital solutions, creative strategies, and
            performance-driven execution.
          </p>
        </div>

        {/* Feature Highlights Grid instead of empty space */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {[
              { icon: <Target size={28} className="text-[#47B3DF]" />, title: 'Targeted Strategy', value: '100%+' },
              { icon: <TrendingUp size={28} className="text-[#1E468D]" />, title: 'Growth Rate', value: '3x' },
              { icon: <Zap size={28} className="text-yellow-500" />, title: 'Fast Execution', value: '2x' },
              { icon: <ShieldCheck size={28} className="text-green-500" />, title: 'Secure & Reliable', value: '24/7' },
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-semibold text-[#081327] mb-1">{stat.value}</h3>
                <p className="text-gray-500 font-medium">{stat.title}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Partner;

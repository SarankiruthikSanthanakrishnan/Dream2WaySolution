import React from 'react';
import { Trophy, Users, Globe, Target } from 'lucide-react';

const stats = [
  { icon: Trophy, count: '50+', label: 'Awards Won', desc: 'Industry recognition for design and development.' },
  { icon: Users, count: '100+', label: 'Happy Clients', desc: 'Satisfied partners across the globe.' },
  { icon: Target, count: '250+', label: 'Projects Delivered', desc: 'Successful launches delivering real impact.' },
  { icon: Globe, count: '10+', label: 'Global Reach', desc: 'Countries where our digital solutions operate.' },
];

const PortfolioStats = () => {
  return (
    <section className="py-24 px-6 bg-gray-50 relative overflow-hidden">
      {/* Decorative Blob */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#EAF2F9] to-transparent rounded-full mix-blend-multiply filter blur-3xl opacity-60 z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white mb-6 shadow-sm border border-gray-100">
            <span className="text-xs font-medium text-[#1E468D] uppercase tracking-wider">Our Impact</span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-semibold mb-6 text-gray-900 leading-tight">
            Delivering Results <span className="text-[#1E468D]">At Scale</span>
          </h2>
          <p className="text-gray-600 font-light text-lg">
            Our portfolio isn't just about looking good; it's about creating tangible business value and lasting digital footprints.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div 
                key={i} 
                data-aos="fade-up" 
                data-aos-delay={i * 100}
                className="bg-white rounded-[2rem] p-8 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 bg-[#EAF2F9] rounded-2xl flex items-center justify-center text-[#1E468D] mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-4xl font-semibold text-[#1E468D] mb-2 group-hover:text-[#47B3DF] transition-colors">{stat.count}</h3>
                <h4 className="font-medium text-gray-900 mb-3">{stat.label}</h4>
                <p className="text-gray-500 font-light text-sm leading-relaxed">{stat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PortfolioStats;

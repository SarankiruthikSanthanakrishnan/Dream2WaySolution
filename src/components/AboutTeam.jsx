import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const teamMembers = [
  {
    name: 'Mano',
    role: 'Founder & CEO',
    image: 'https://i.pravatar.cc/500?img=11',
  },
  {
    name: 'Vanmathi',
    role: 'Creative Director',
    image: 'https://i.pravatar.cc/500?img=5',
  },
  {
    name: 'Pugal',
    role: 'Lead Developer',
    image: 'https://i.pravatar.cc/500?img=13',
  },
  {
    name: 'Indhu',
    role: 'Marketing Head',
    image: 'https://i.pravatar.cc/500?img=9',
  },
];

const AboutTeam = () => {
  return (
    <section className="py-32 px-6 bg-white shrink-0">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-5xl font-medium text-gray-900 leading-[1.2]">
              Meet The <span className="text-[#1E468D] font-semibold italic">Minds</span> <br />
              Behind The Magic
            </h2>
          </div>
          <button className="flex items-center gap-2 text-lg text-[#1E468D] font-medium group hover:text-[#47B3DF] transition-colors">
             Join Our Team <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {teamMembers.map((member, i) => (
            <div 
              key={i} 
              data-aos="fade-up" 
              data-aos-delay={i * 100}
              className={`group cursor-pointer ${i % 2 !== 0 ? 'lg:mt-16' : ''}`} // Staggered layout on desktop
            >
               <div className="relative overflow-hidden rounded-[2rem] aspect-[3/4] mb-6">
                 {/* Monochrome to Color effect */}
                 <div className="absolute inset-0 bg-[#1E468D]/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
                 <img 
                   src={member.image} 
                   alt={member.name} 
                   className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transform group-hover:scale-105 transition-all duration-700"
                 />
               </div>
               
               <div className="flex items-center justify-between">
                 <div>
                   <h3 className="text-2xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                   <p className="text-[#47B3DF] font-medium tracking-wide uppercase text-xs">{member.role}</p>
                 </div>
                 <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-[#1E468D] group-hover:border-[#1E468D] group-hover:text-white transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;

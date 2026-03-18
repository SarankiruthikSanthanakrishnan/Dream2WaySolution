import React from 'react';
import { Lightbulb, PenTool, Code, Rocket } from 'lucide-react';

const processSteps = [
  {
    icon: Lightbulb,
    title: '1. Discovery & Strategy',
    desc: 'Understanding your vision, business goals, and defining the precise project roadmap.',
  },
  {
    icon: PenTool,
    title: '2. UI/UX Prototyping',
    desc: 'Crafting the visual layout and user experience, ensuring a seamless interface.',
  },
  {
    icon: Code,
    title: '3. Agile Development',
    desc: 'Building scalable architecture using the latest technologies and best practices.',
  },
  {
    icon: Rocket,
    title: '4. Testing & Launch',
    desc: 'Rigorous quality assurance followed by a smooth, heavily monitored deployment.',
  },
];

const PortfolioProcess = () => {
  return (
    <section className="py-24 px-6 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 lg:gap-24 items-center">
          
          {/* LEFT: HEADING */}
          <div>
             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EAF2F9] mb-6 border border-blue-50">
               <span className="text-xs font-medium text-[#1E468D] uppercase tracking-wider">How We Work</span>
             </div>

             <h2 className="text-3xl lg:text-5xl font-semibold mb-6 text-gray-900 leading-tight">
               Our Proven <br />
               <span className="text-[#1E468D]">Execution Process</span>
             </h2>

             <p className="text-gray-600 text-lg font-light leading-relaxed mb-8">
               We don't just jump into code. Every project in our portfolio is the result of a meticulously planned four-step process engineered to guarantee top-tier quality and timely deliveries.
             </p>
             
             <button className="px-8 py-3.5 bg-gradient-to-r from-[#1E468D] to-[#15346b] text-white rounded-full font-medium hover:shadow-lg hover:shadow-blue-900/20 active:scale-[0.98] transition-all">
                Start a New Project
             </button>
          </div>

          {/* RIGHT: STEPS */}
          <div className="grid sm:grid-cols-2 gap-8">
             {processSteps.map((step, i) => {
               const Icon = step.icon;
               return (
                 <div 
                   key={i}
                   data-aos="fade-left"
                   data-aos-delay={i * 100}
                   className="bg-white p-8 rounded-[2rem] shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 relative group overflow-hidden"
                 >
                    {/* Hover internal gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#EAF2F9]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <div className="relative z-10">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#1E468D] to-[#47B3DF] rounded-2xl flex items-center justify-center text-white mb-6 shadow-md">
                        <Icon size={24} />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#1E468D] transition-colors">{step.title}</h3>
                      <p className="text-gray-500 font-light leading-relaxed">{step.desc}</p>
                    </div>
                 </div>
               );
             })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default PortfolioProcess;

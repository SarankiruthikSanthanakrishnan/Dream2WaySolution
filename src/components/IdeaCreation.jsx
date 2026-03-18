import React from 'react';
import { Target, Lightbulb, TrendingUp } from 'lucide-react';

const IdeaCreation = () => {
  return (
    <section className="py-32 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Massive Statement */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <h2 className="text-3xl lg:text-5xl font-medium text-gray-900 leading-[1.2]">
             We make sure your ideas are <span className="text-[#1E468D] font-semibold italic relative">
               properly delivered
               <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#47B3DF]/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
               </svg>
             </span>
          </h2>
          <p className="mt-8 text-xl text-gray-500 font-light leading-relaxed max-w-2xl mx-auto">
            From the initial concept spark to the final execution, our team focuses on precision, modern aesthetics, and unparalleled quality to bring your vision strictly to life.
          </p>
        </div>

        {/* Feature Blocks */}
        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {[
            {
              icon: Lightbulb,
              title: "Creative Conceptualization",
              text: "We ensure every idea is carefully understood and thoughtfully crafted before moving into execution.",
              delay: 0
            },
            {
              icon: Target,
              title: "Strategic Precision",
              text: "Our process is built strictly upon clear communication strategies and intensive attention to detail.",
              delay: 100
            },
            {
              icon: TrendingUp,
              title: "Real Business Results",
              text: "By marrying creativity with bleeding-edge technology, we turn ideas into true digital impacts.",
              delay: 200
            }
          ].map((item, i) => {
             const Icon = item.icon;
             return (
                <div 
                  key={i} 
                  data-aos="fade-up" 
                  data-aos-delay={item.delay}
                  className="group p-10 bg-gray-50 rounded-[2rem] hover:bg-[#1E468D] transition-colors duration-500 cursor-default"
                >
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:bg-[#47B3DF] transition-colors duration-500">
                     <Icon className="w-6 h-6 text-[#1E468D] group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h3 className="text-2xl font-medium text-gray-900 mb-4 group-hover:text-white transition-colors duration-500">{item.title}</h3>
                  <p className="text-gray-500 font-light leading-relaxed group-hover:text-blue-100 transition-colors duration-500">
                    {item.text}
                  </p>
                </div>
             );
          })}
        </div>
      </div>
    </section>
  );
};

export default IdeaCreation;

import React from 'react';
import { FileSearch, PenTool, Code2, TestTube, Rocket } from 'lucide-react';

const steps = [
  {
    no: '01',
    title: 'Plan',
    desc: 'Understand goals and strategy',
    icon: <FileSearch size={24} />,
    color: 'from-blue-400 to-blue-600'
  },
  {
    no: '02',
    title: 'Design',
    desc: 'Create clean, engaging visuals',
    icon: <PenTool size={24} />,
    color: 'from-indigo-400 to-indigo-600'
  },
  {
    no: '03',
    title: 'Build',
    desc: 'Develop fast, reliable solutions',
    icon: <Code2 size={24} />,
    color: 'from-[#47B3DF] to-[#1E468D]'
  },
  {
    no: '04',
    title: 'Test',
    desc: 'Ensure quality and performance',
    icon: <TestTube size={24} />,
    color: 'from-purple-400 to-purple-600'
  },
  {
    no: '05',
    title: 'Launch',
    desc: 'Go live with confidence',
    icon: <Rocket size={24} />,
    color: 'from-emerald-400 to-emerald-600'
  },
];

const Strategy = () => {
  return (
    <section className="py-24 px-6 bg-[#081327] text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-linear-to-b from-[#1E468D]/20 to-transparent rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
             <h2 className="text-sm font-bold tracking-wider uppercase text-[#47B3DF]">
              Our Process
            </h2>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Strategy That Drives <span className="text-transparent bg-clip-text bg-linear-to-r from-[#47B3DF] to-blue-400">Growth</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Tailored digital strategies built around your business goals and
            executed through a proven, step-by-step process.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
          {steps.map((item, index) => (
            <div key={index} className="relative group">
              {/* Desktop connecting line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[100%] h-0.5 bg-linear-to-r from-white/20 to-transparent object-cover z-0">
                  <div className="absolute inset-0 bg-linear-to-r from-[#47B3DF] to-transparent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
                </div>
              )}

              {/* Icon & Number */}
              <div className="relative z-10 mb-8">
                <div className="w-24 h-24 mx-auto bg-white/5 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center relative group-hover:-translate-y-2 transition-transform duration-300">
                  <div className={`w-16 h-16 rounded-full bg-linear-to-br ${item.color} flex items-center justify-center shadow-lg shadow-blue-500/20`}>
                    {item.icon}
                  </div>
                  {/* Floating Number */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white text-[#081327] font-bold flex items-center justify-center text-sm shadow-xl">
                    {item.no}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="text-center px-2">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-[#47B3DF] transition-colors">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Strategy;

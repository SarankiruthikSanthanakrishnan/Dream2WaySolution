import React from 'react';

const timelineData = [
  {
    year: '2015',
    title: 'The Origin Story',
    desc: 'Founded with a pure vision to build digital solutions that matter deeply to users.',
  },
  {
    year: '2018',
    title: 'Scaling Excellence',
    desc: 'Transitioned to enterprise-grade software capabilities and expanded the dream team.',
  },
  {
    year: '2021',
    title: 'Global Impact',
    desc: 'Hit the 100+ satisfied clients milestone while picking up significant industry design awards.',
  },
  {
    year: '2024',
    title: 'The Future Bound',
    desc: 'Integrating AI and massive scalable systems to power the next generation of brands.',
  },
];

const AboutTimeline = () => {
  return (
    <section className="py-32 px-6 bg-[#081327] text-white relative overflow-hidden">
      {/* Abstract Grid background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1E468D] rounded-full filter blur-[150px] opacity-40"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="mb-24">
          <h2 className="text-3xl lg:text-5xl font-medium leading-[1.2]">
            Our Journey <br />
            <span className="text-[#47B3DF] font-semibold italic">Through Time</span>
          </h2>
        </div>

        {/* Horizontal Track Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {timelineData.map((item, i) => (
            <div 
              key={i} 
              data-aos="fade-up" 
              data-aos-delay={i * 150}
              className="relative pt-12"
            >
               {/* Track Line */}
               <div className="absolute top-0 left-0 right-0 h-px bg-white/20">
                 {/* Progress highlight line that covers up partially */}
                 <div className="absolute top-0 left-0 h-full bg-[#47B3DF] w-1/3"></div>
               </div>

               {/* Track Dot */}
               <div className="absolute top-0 left-0 -translate-y-[5px] w-3 h-3 rounded-full bg-[#47B3DF] shadow-[0_0_15px_rgba(71,179,223,0.8)]"></div>

               <h3 className="text-5xl font-light text-white/20 mb-6">{item.year}</h3>
               <h4 className="text-2xl font-medium text-white mb-4">{item.title}</h4>
               <p className="text-white/60 font-light leading-relaxed">
                 {item.desc}
               </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutTimeline;

import React from 'react';
import { 
  MonitorPlay, 
  Smartphone, 
  LineChart, 
  PenTool, 
  Code2, 
  Search, 
  Megaphone, 
  Brush 
} from 'lucide-react';

const categories = [
  { name: 'Web Dev', count: '12', icon: Code2 },
  { name: 'UI/UX Design', count: '24', icon: Brush },
  { name: 'Growth Mktg', count: '18', icon: LineChart },
  { name: 'Video Prod', count: '8', icon: MonitorPlay },
  { name: 'Mobile Apps', count: '15', icon: Smartphone },
  { name: 'SEO Strategy', count: '20', icon: Search },
  { name: 'Copywriting', count: '14', icon: PenTool },
  { name: 'Social Media', count: '32', icon: Megaphone },
];

const BlogCategories = () => {
  return (
    <section className="py-24 px-6 bg-white shrink-0 relative border-b border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-10">
           <div className="max-w-2xl">
             <h2 className="text-3xl lg:text-4xl font-medium text-gray-900 leading-[1.2]">
               Explore By <span className="text-[#47B3DF] font-semibold italic">Topic</span>
             </h2>
           </div>
           <p className="text-gray-500 font-light text-lg max-w-sm md:text-right leading-relaxed">
             Jump directly into the precise category of expertise you are looking to learn about today.
           </p>
        </div>

        {/* Minimal Tag Cloud Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <div 
                key={i} 
                data-aos="fade-up" 
                data-aos-delay={i * 50}
                className="group cursor-pointer flex items-center justify-between p-6 rounded-3xl border border-gray-200 hover:border-[#47B3DF] hover:bg-[#EAF2F9]/50 transition-all duration-300"
              >
                 <div className="flex items-center gap-4">
                    <div className="text-gray-400 group-hover:text-[#1E468D] transition-colors duration-300">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                    <span className="font-medium text-gray-900 group-hover:text-[#1E468D] transition-colors">
                       {cat.name}
                    </span>
                 </div>
                 
                 <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-3 py-1 rounded-full group-hover:bg-white group-hover:text-[#47B3DF] transition-colors">
                    {cat.count}
                 </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogCategories;

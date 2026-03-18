import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: 'E-Commerce Platform Revamp',
    category: 'Web Development',
    desc: 'A complete overhaul of an online retail store aiming for higher conversions.',
    imageStyle: 'from-[#1E468D] to-[#2a5cb3]',
    colSpan: 'lg:col-span-2'
  },
  {
    id: 2,
    title: 'Fintech App UI/UX',
    category: 'App Design',
    desc: 'Designing intuitive financial tracking for mobile users.',
    imageStyle: 'from-[#47B3DF] to-[#5dc2eb]',
    colSpan: 'lg:col-span-1'
  },
  {
    id: 3,
    title: 'Brand Identity',
    category: 'Design',
    desc: 'Creating visually stunning brand systems for a modern SaaS company.',
    imageStyle: 'from-[#EAF2F9] to-[#cde7f5] text-[#1E468D]',
    colSpan: 'lg:col-span-1'
  },
  {
    id: 4,
    title: 'Social Marketing Campaign',
    category: 'Marketing',
    desc: 'Viral social media strategy driving 300% audience growth.',
    imageStyle: 'from-[#081327] to-[#1E468D]',
    colSpan: 'lg:col-span-2'
  },
  {
    id: 5,
    title: 'Enterprise CRM Software',
    category: 'Software Development',
    desc: 'Custom built customer relationship management solution.',
    imageStyle: 'from-[#47B3DF] to-[#1E468D]',
    colSpan: 'lg:col-span-3',
    height: 'h-[400px]'
  }
];

const categories = ['All', 'Web Development', 'App Design', 'Marketing', 'Software Development'];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = projectsData.filter(proj => 
    activeFilter === 'All' ? true : proj.category === activeFilter
  );

  return (
    <section className="bg-white py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-5xl font-semibold text-gray-900 leading-tight mb-4">
              Our Featured <span className="text-[#1E468D]">Works</span>
            </h2>
            <p className="text-gray-600 font-light text-lg">
              Explore some of our best work across various industries, showcasing our dedication to impactful digital experiences.
            </p>
          </div>

          {/* Badges/Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat 
                    ? 'bg-[#1E468D] text-white shadow-md' 
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Masonry/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 100}
              className={`relative overflow-hidden rounded-[2rem] group cursor-pointer ${project.colSpan} ${project.height || ''}`}
            >
              {/* Background gradient instead of image for placeholders */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.imageStyle} transition-transform duration-700 group-hover:scale-105`}></div>
              
               {/* Dark overlay for hover */}
              <div className="absolute inset-0 bg-gray-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              
              <div className={`relative z-20 h-full p-8 flex flex-col justify-end ${project.imageStyle.includes('text-[#1E468D]') ? 'text-gray-900' : 'text-white'}`}>
                {/* Top Right Icon */}
                <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                   <ArrowUpRight className={project.imageStyle.includes('text-[#1E468D]') ? 'text-gray-900' : 'text-white'} />
                </div>

                {/* Content sliding up */}
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10 shadow-sm">
                    {project.category}
                  </span>
                  <h3 className="text-2xl lg:text-3xl font-semibold mb-2">{project.title}</h3>
                  <p className="font-light opacity-90 max-w-md line-clamp-2">
                    {project.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Empty State just in case */}
        {filteredProjects.length === 0 && (
           <div className="text-center py-20 bg-gray-50 rounded-3xl">
              <p className="text-gray-500 font-medium">No projects found in this category right now.</p>
           </div>
        )}
      </div>
    </section>
  );
};

export default Projects;

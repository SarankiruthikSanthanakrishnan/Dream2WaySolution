import React from 'react';
import { NavLink } from 'react-router-dom';
import blog2 from '../assets/Blog2.jpg';
import blog3 from '../assets/Blog3.jpg';
import blog4 from '../assets/Blog4.jpg';
import { ArrowUpRight } from 'lucide-react';

const BlogGroup = () => {
  const blogs = [
    {
      title: 'How Next.js is Changing the Landscape of Modern Web Apps',
      description: 'Discover the specific speed and SEO benefits Next.js provides to rapidly scaling enterprise platforms.',
      image: blog2,
      date: 'Aug 15',
      category: 'Engineering',
      colSpan: 'lg:col-span-8'
    },
    {
      title: 'Minimalism in UI Design',
      description: 'Why removing elements often vastly improves user conversion funnels.',
      image: blog3,
      date: 'Aug 20',
      category: 'Design',
      colSpan: 'lg:col-span-4'
    },
    {
      title: 'The Psychology of Color in Consumer Branding',
      description: 'A deep dive into how specific hues trigger profound purchasing behaviors.',
      image: blog4,
      date: 'Sep 05',
      category: 'Branding',
      colSpan: 'lg:col-span-4'
    },
    {
      title: 'Scaling Performance Marketing Spend Efficiently',
      description: 'The strict framework we use to scale paid ads without diminishing ROAS.',
      image: blog2, // Reusing for aesthetic volume
      date: 'Sep 12',
      category: 'Marketing',
      colSpan: 'lg:col-span-8'
    },
  ];

  return (
    <section className="bg-gray-50 py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-10">
          <h2 className="text-3xl lg:text-5xl font-medium text-gray-900 leading-[1.2] max-w-xl">
             Latest <span className="text-[#1E468D] font-semibold italic">Thoughts</span> & Industry News
          </h2>
          <button className="flex items-center gap-2 text-lg text-[#47B3DF] font-medium group hover:text-[#1E468D] transition-colors">
             View Complete Archive <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {blogs.map((blog, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 100}
              className={`group flex flex-col ${blog.colSpan}`}
            >
              <div className="relative overflow-hidden rounded-[2rem] aspect-[16/10] mb-8 bg-black shrink-0">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover filter brightness-[0.85] group-hover:brightness-100 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute top-6 left-6 z-20">
                   <span className="bg-white/20 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full border border-white/20">
                      {blog.category}
                   </span>
                </div>
              </div>

              <div className="flex flex-col flex-1 pl-2">
                <div className="flex items-center gap-4 text-gray-400 text-sm font-semibold uppercase tracking-widest mb-4">
                  {blog.date} <span className="w-8 h-px bg-gray-300"></span>
                </div>
                
                <h3 className="font-medium text-2xl lg:text-3xl text-gray-900 mb-4 group-hover:text-[#1E468D] transition-colors leading-tight">
                  <NavLink to="/blog/single">{blog.title}</NavLink>
                </h3>

                <p className="text-gray-500 font-light text-lg mb-6 line-clamp-2">
                  {blog.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogGroup;

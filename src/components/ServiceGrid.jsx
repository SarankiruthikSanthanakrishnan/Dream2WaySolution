import React from 'react';
import {
  Monitor,
  Code2,
  Smartphone,
  Search,
  Cloud,
  ShoppingCart,
  Video,
  Share2,
  Users,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Web Design',
    desc: 'We design modern, user-friendly websites that reflect your brand and deliver seamless user experiences.',
    colorText: 'text-blue-500',
    colorBg: 'bg-blue-50',
    colorBorder: 'group-hover:border-blue-200'
  },
  {
    icon: Code2,
    title: 'Full Stack Development',
    desc: 'Our development team builds secure, scalable, and high-performing digital solutions tailored to your business needs.',
    colorText: 'text-sky-500',
    colorBg: 'bg-sky-50',
    colorBorder: 'group-hover:border-sky-200'
  },
  {
    icon: Smartphone,
    title: 'Android App Development',
    desc: 'We develop intuitive and reliable Android applications designed for performance and user engagement.',
    colorText: 'text-orange-500',
    colorBg: 'bg-orange-50',
    colorBorder: 'group-hover:border-orange-200'
  },
  {
    icon: Search,
    title: 'SEO Services',
    desc: 'Our SEO strategies improve search visibility, attract organic traffic, and support long-term growth.',
    colorText: 'text-emerald-500',
    colorBg: 'bg-emerald-50',
    colorBorder: 'group-hover:border-emerald-200'
  },
  {
    icon: Cloud,
    title: 'SaaS Solutions',
    desc: 'We build scalable SaaS platforms that streamline operations and support business innovation.',
    colorText: 'text-indigo-500',
    colorBg: 'bg-indigo-50',
    colorBorder: 'group-hover:border-indigo-200'
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Design',
    desc: 'We create conversion-focused eCommerce platforms that enhance user experience and drive online sales.',
    colorText: 'text-purple-500',
    colorBg: 'bg-purple-50',
    colorBorder: 'group-hover:border-purple-200'
  },
  {
    icon: Video,
    title: 'Video Production',
    desc: 'We create high-quality videos that communicate your brand story and drive engagement.',
    colorText: 'text-red-500',
    colorBg: 'bg-red-50',
    colorBorder: 'group-hover:border-red-200'
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    desc: 'Our strategic social media campaigns help brands connect with their audience and grow consistently.',
    colorText: 'text-amber-500',
    colorBg: 'bg-amber-50',
    colorBorder: 'group-hover:border-amber-200'
  },
  {
    icon: Users,
    title: 'Influencer Marketing',
    desc: 'We partner brands with the right creators to build authentic campaigns that expand reach.',
    colorText: 'text-teal-500',
    colorBg: 'bg-teal-50',
    colorBorder: 'group-hover:border-teal-200'
  },
];

const ServicesGrid = () => {
  return (
    <section className="bg-gray-50 py-24 px-6 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-[#EAF2F9] rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0"></div>
      <div className="absolute bottom-40 right-0 w-96 h-96 bg-[#cde7f5] rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading Area */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white mb-6 shadow-sm border border-gray-100">
            <span className="text-xs font-medium text-[#1E468D] uppercase tracking-wider">Our Services</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-semibold mb-6 text-gray-900 leading-tight">
            End-to-End Digital Solutions for <span className="text-[#1E468D]">Growing Brands</span>
          </h2>

          <p className="text-gray-600 text-lg font-light leading-relaxed">
            We deliver creative, technical, and marketing solutions that help
            businesses build strong digital identities, engage audiences, and
            achieve sustainable growth.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((item, i) => {
            const Icon = item.icon;

            return (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className={`bg-white rounded-[2rem] p-8 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-transparent hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group ${item.colorBorder}`}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 ${item.colorBg} rounded-2xl flex items-center justify-center ${item.colorText} mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={24} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="font-semibold text-xl text-gray-900 mb-3 group-hover:text-[#1E468D] transition-colors">
                  {item.title}
                </h3>

                {/* Desc */}
                <p className="text-gray-500 font-light leading-relaxed mb-6">
                  {item.desc}
                </p>

                {/* Read More link */}
                <div className="inline-flex items-center text-sm font-medium text-[#1E468D] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Read More <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;

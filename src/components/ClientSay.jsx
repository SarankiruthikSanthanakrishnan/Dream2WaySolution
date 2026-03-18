import React from 'react';
import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    name: 'Mano',
    role: 'CEO',
    image: 'https://i.pravatar.cc/150?img=11',
    text: 'Dream2Way delivered exactly what we needed. Their video production and social media strategies helped improve our brand visibility and engagement significantly.',
  },
  {
    name: 'Vanmathi',
    role: 'Founder',
    image: 'https://i.pravatar.cc/150?img=5',
    text: 'The team at Dream2Way is creative, responsive, and professional. From design to development, they understood our goals and delivered quality results on time.',
  },
  {
    name: 'Pugal',
    role: 'Manager',
    image: 'https://i.pravatar.cc/150?img=13',
    text: 'Working with Dream2Way was a great experience. Their influencer marketing and digital solutions helped us reach the right audience and grow our online presence.',
  },
];

const ClientSay = () => {
  return (
    <section className="bg-white py-24 px-6 relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.5fr] gap-16 lg:gap-24 items-center">
        {/* LEFT */}
        <div className="max-w-md">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EAF2F9] mb-6 border border-blue-50">
            <span className="text-xs font-medium text-[#1E468D] uppercase tracking-wider">Testimonials</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-semibold mb-6 text-gray-900 leading-tight">
            What Our <span className="text-[#1E468D]">Clients</span> Say
          </h2>

          <p className="text-gray-600 text-lg font-light leading-relaxed mb-8">
            Our clients share their experiences of working with us, highlighting
            our creativity, commitment, and ability to deliver results-driven
            digital solutions that help their businesses grow and succeed.
          </p>

          {/* Aggregate Rating snippet */}
          <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl bg-gray-50 shadow-sm">
             <div className="text-3xl font-bold text-[#1E468D]">4.9</div>
             <div>
                <div className="flex text-amber-400 mb-1">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="text-sm text-gray-500 font-medium">Based on 100+ Reviews</p>
             </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-6">
          {reviews.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 relative group"
            >
              <Quote className="absolute right-8 top-8 w-12 h-12 text-[#EAF2F9] group-hover:text-[#cde7f5] transition-colors duration-300 -z-0" fill="currentColor"/>

              <div className="relative z-10 flex flex-col sm:flex-row gap-6">
                {/* Image */}
                <div className="shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-gray-50 shadow-sm"
                  />
                </div>

                {/* Content */}
                <div>
                  <p className="text-gray-600 font-light leading-relaxed italic mb-4">
                    "{item.text}"
                  </p>
                  <div>
                    <h4 className="font-semibold text-gray-900">{item.name}</h4>
                    <p className="text-sm text-[#47B3DF] font-medium">{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientSay;

import React from "react";
import HeroImage from "../assets/HeroSection.png";
import { MoveUpRight, Star, ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#F8FAFC] py-12 md:py-20 lg:py-28">
      {/* --- BACKGROUND ORNAMENTS --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-linear-to-br from-[#47B3DF]/20 to-transparent blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-linear-to-tr from-[#1E468D]/10 to-transparent blur-[100px]"></div>
        {/* Subtle Grid Pattern for tech feel */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(#081327 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-12 lg:gap-8">
        {/* --- LEFT CONTENT --- */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 md:space-y-10">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-md px-5 py-2.5 rounded-full shadow-lg shadow-blue-900/5 border border-blue-50 animate-fade-in">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`}
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  alt="user"
                />
              ))}
            </div>
            <div className="w-[1px] h-4 bg-gray-200 mx-1"></div>
            <div className="flex items-center gap-1.5">
              <div className="flex text-yellow-400">
                <Star size={14} fill="currentColor" />
              </div>
              <p className="text-xs font-bold text-[#081327] tracking-wide uppercase">
                People Trust Us
              </p>
            </div>
          </div>

          {/* Headline - Reduced font-weight on "Where Creativity" for contrast */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-[#081327] leading-[1.1]">
            Where Creativity <br className="hidden md:block" />
            Meets Technology to <br className="hidden lg:block" />
            <span className="font-semibold bg-clip-text text-transparent bg-linear-to-r from-[#1E468D] via-[#47B3DF] to-[#1E468D] bg-[length:200%_auto] animate-gradient-x">
              Build Success
            </span>
          </h1>

          {/* Body Text - Max width for better readability */}
          <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">
            At <span className="font-semibold text-[#1E468D]">Dream2Way</span>,
            creativity and technology work hand in hand to create impactful
            digital experiences. We build smart, scalable solutions that help
            your business connect, engage, and succeed online.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
            <a href="#" className="group relative">
              <button className="flex items-center gap-3 bg-[#1E468D] hover:bg-[#081327] text-white px-10 py-4 rounded-full transition-all duration-300 font-bold text-lg shadow-xl shadow-blue-900/20 group-hover:-translate-y-1">
                Contact Us
                <MoveUpRight
                  size={22}
                  className="group-hover:rotate-45 transition-transform duration-300"
                />
              </button>
            </a>

            <div className="flex items-center gap-3 text-gray-400 font-medium group cursor-default">
              <span className="w-10 h-[2px] bg-linear-to-r from-[#47B3DF] to-transparent"></span>
              <span className="text-sm tracking-widest uppercase group-hover:text-[#47B3DF] transition-colors">
                Fast & Reliable
              </span>
            </div>
          </div>
        </div>

        {/* --- RIGHT IMAGE --- */}
        <div className="relative flex justify-center items-center lg:justify-end">
          {/* Animated Background Rings */}
          <div className="absolute w-[80%] h-[80%] border border-[#47B3DF]/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
          <div className="absolute w-[95%] h-[95%] border border-dashed border-[#1E468D]/10 rounded-full animate-[spin_30s_linear_infinite_reverse]"></div>

          {/* Image Container */}
          <div className="relative z-10 w-full max-w-lg lg:max-w-xl group">
            <div className="absolute inset-0 bg-linear-to-tr from-[#47B3DF]/30 to-transparent rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <img
              src={HeroImage}
              alt="Dream2Way Innovation"
              className="w-full h-auto relative z-10 drop-shadow-[0_20px_50px_rgba(30,70,141,0.15)] animate-float"
            />

            {/* Floating Achievement Card (Visual Enhancement) */}
            <div className="absolute bottom-8 -left-4 md:-left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/50 z-20 animate-float-delayed hidden sm:flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-[#1E468D]">
                <ArrowRight size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-tighter">
                  Current Projects
                </p>
                <p className="text-lg font-semibold text-[#081327]">
                  Active & Live
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

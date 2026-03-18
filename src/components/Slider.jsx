import React from "react";
import Slides from "./Slides";
import {
  Rocket,
  Lightbulb,
  TrendingUp,
  Users,
  Zap,
  ShieldCheck,
} from "lucide-react";

const data = [
  {
    icon: <Rocket size={28} />,
    title: "Innovative Solutions",
    description:
      "We craft smart digital solutions that help businesses scale faster, improve efficiency, and stay ahead of the competition.",
  },
  {
    icon: <Lightbulb size={28} />,
    title: "Creative Strategy",
    description:
      "Our team builds powerful strategies that connect brands with the right audience and turn ideas into measurable success.",
  },
  {
    icon: <TrendingUp size={28} />,
    title: "Growth Focused",
    description:
      "Every project is designed to increase visibility, boost engagement, and deliver real business growth.",
  },
  {
    icon: <Users size={28} />,
    title: "Client Partnership",
    description:
      "We work closely with our clients, ensuring transparent communication and long-term digital success.",
  },
  {
    icon: <Zap size={28} />,
    title: "Fast Execution",
    description:
      "From planning to launch, we deliver high-quality solutions quickly without compromising performance.",
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Reliable & Secure",
    description:
      "Our systems are built with strong security, stability, and scalability to support your future expansion.",
  },
];

const CardSlider = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-8 h-1 bg-[#47B3DF] rounded-full"></span>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#1E468D]">
            Why Choose Us
          </h2>
          <span className="w-8 h-1 bg-[#47B3DF] rounded-full"></span>
        </div>
        <h1 className="text-3xl md:text-5xl font-semibold text-[#081327] mb-6 tracking-tight">
          Values That{" "}
          <span className="text-[#1E468D] font-medium">Drive Us</span>
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600 text-lg">
          We bring together expertise, innovation, and passion to deliver
          outstanding results for your business.
        </p>
      </div>
      <Slides data={data} />
      <div className="mt-8">
        <Slides data={[...data].reverse()} />
      </div>
    </section>
  );
};

export default CardSlider;

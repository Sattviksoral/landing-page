import React from 'react';
import { Palette, Flame, ShieldAlert, Cpu, HeartHandshake, TrendingUp } from 'lucide-react';

export default function WhyMe() {
  const points = [
    {
      icon: <Palette className="text-indigo-400" size={24} />,
      title: "Premium Designs",
      desc: "No boring templates. Custom-tailored layouts fitting your specific brand image and modern aesthetic standards."
    },
    {
      icon: <Flame className="text-indigo-400" size={24} />,
      title: "Rapid Execution",
      desc: "Quick turnaround times through structured code standards and agile workflows, keeping your business milestones on schedule."
    },
    {
      icon: <ShieldAlert className="text-emerald-400" size={24} />,
      title: "Mobile-First Architecture",
      desc: "With mobile search traffic dominating, we engineer sites to load flawlessly and look spectacular on small viewports first."
    },
    {
      icon: <Cpu className="text-emerald-400" size={24} />,
      title: "AI-Assisted Workflow",
      desc: "By combining modern AI developer tools with custom hand-written styling, we maximize speed and architectural efficiency."
    },
    {
      icon: <HeartHandshake className="text-indigo-400" size={24} />,
      title: "Collaborative Partnership",
      desc: "No complex agency hierarchies. You work and align directly with our core engineering team for immediate impact."
    },
    {
      icon: <TrendingUp className="text-indigo-400" size={24} />,
      title: "Built for Conversion",
      desc: "Every button, layout, and copy structure is meticulously planned to guide visitors into becoming your active customers."
    }
  ];

  return (
    <section 
      id="why-us" 
      className="py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/5 relative"
    >
      <div className="text-center max-w-2xl mx-auto mb-24 space-y-4">
        <div className="text-indigo-400 text-sm font-semibold uppercase tracking-widest font-mono">
          01 / The Prime Advantage
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
          Why Choose Us
        </h2>
        <p className="text-gray-400 font-light text-base md:text-lg">
          We build professional digital interfaces rooted in trust, efficiency, and modern design standards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {points.map((point, index) => (
          <div 
            key={index} 
            className="glass-panel border-white/5 rounded-2xl p-8 hover:border-white/10 hover:bg-slate-900/40 transition-all duration-500 glow-card group text-left flex flex-col h-full"
          >
            <div className="p-3 w-fit rounded-xl bg-white/5 mb-6 group-hover:scale-110 transition-transform duration-300">
              {point.icon}
            </div>
            <h3 className="font-display font-bold text-lg text-white mb-2">
              {point.title}
            </h3>
            <p className="text-gray-400 leading-relaxed font-light text-sm flex-grow">
              {point.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

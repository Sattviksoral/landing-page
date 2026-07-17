import React from 'react';
import { Cpu, GraduationCap, Zap, Award, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About({ expanded = false }) {
  const values = [
    {
      icon: <Target className="text-indigo-400" size={24} />,
      title: "Outcome-Driven",
      desc: "We don't just build websites; we build digital assets designed to increase conversions, generate leads, and drive measurable business growth."
    },
    {
      icon: <Cpu className="text-indigo-400" size={24} />,
      title: "Modern Architecture",
      desc: "By combining advanced AI-assisted workflows with robust hand-written React code, we deliver high-performance applications at an accelerated pace."
    },
    {
      icon: <Zap className="text-emerald-400" size={24} />,
      title: "Speed & Precision",
      desc: "Performance is a feature. We optimize every layer of the stack to ensure lightning-fast load times and flawless execution across all devices."
    },
    {
      icon: <Users className="text-emerald-400" size={24} />,
      title: "Client-Centric",
      desc: "We work directly with businesses, clinics, and startups to translate complex requirements into intuitive, elegant digital experiences."
    }
  ];

  return (
    <section 
      id="about" 
      className={`py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto ${expanded ? '' : 'border-t border-white/5'} relative`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-24">
        {/* Title & Introduction */}
        <div className="lg:col-span-5 text-left space-y-6">
          {!expanded && (
            <div className="text-indigo-400 text-sm font-semibold uppercase tracking-widest font-mono">
              01 / About Us
            </div>
          )}
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
            Engineering structure, <br />
            developing growth.
          </h2>
          <p className="text-gray-400 leading-relaxed font-light text-base md:text-lg">
            <span className="text-white font-medium">Prime Digital</span> is a premium web development agency specializing in high-converting digital products for forward-thinking businesses.
          </p>
          <p className="text-gray-400 leading-relaxed font-light text-base md:text-lg">
            We believe that a website should be more than a digital brochure. It must act as your best salesperson—fast, persuasive, and always available.
          </p>
          {!expanded && (
            <div className="pt-4">
              <Link to="/about" className="inline-flex items-center gap-2 text-indigo-400 hover:text-emerald-400 font-semibold transition-colors">
                Read Our Story &rarr;
              </Link>
            </div>
          )}
        </div>

        {/* Feature Cards Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          {values.map((card, index) => (
            <div 
              key={index} 
              className="glass-panel border-white/5 rounded-2xl p-8 text-left hover:border-white/10 hover:bg-slate-900/40 transition-all duration-500 glow-card group"
            >
              <div className="p-3 w-fit rounded-xl bg-white/5 mb-6 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-white mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {expanded && (
        <div className="mt-24 pt-24 border-t border-white/5 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden glass-panel border border-white/10 p-2 shadow-2xl">
              <div className="w-full h-full bg-slate-900 rounded-2xl relative overflow-hidden flex items-center justify-center group">
                 {/* This would be the actual image in production */}
                 <img 
                    src="/profile.jpg" 
                    alt="Sattvik Soral, Founder of Prime Digital" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                 <div className="absolute bottom-6 left-6 text-left">
                    <div className="text-white font-display font-bold text-xl">Sattvik Soral</div>
                    <div className="text-indigo-400 font-mono text-xs uppercase tracking-wider">Founder & Lead Engineer</div>
                 </div>
              </div>
            </div>
            
            {/* Decorative background element */}
            <div className="absolute -inset-4 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
          </div>

          <div className="md:col-span-7 space-y-6 text-left">
            <h3 className="text-2xl md:text-4xl font-display font-bold text-white mb-6">
              The Founder's Vision
            </h3>
            <p className="text-gray-400 leading-relaxed font-light text-base">
              Prime Digital was founded by Sattvik Soral with a singular mission: to bring engineering rigor and architectural precision to modern web development.
            </p>
            <p className="text-gray-400 leading-relaxed font-light text-base">
              With a background in Mechanical Engineering, Sattvik applies analytical, structured problem-solving to digital systems. The philosophy is simple—build fast, build clean, and build for business growth.
            </p>
            <div className="p-6 rounded-2xl bg-indigo-950/20 border border-indigo-500/10 mt-6 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
               <h4 className="text-white font-semibold mb-2">AI-Assisted Development</h4>
               <p className="text-sm text-gray-400 font-light leading-relaxed">
                 We leverage advanced AI tooling to accelerate the development lifecycle. By automating boilerplate and rapidly prototyping logic, we pass the speed and cost benefits directly to our clients without ever compromising on code quality or architecture.
               </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

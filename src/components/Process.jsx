import React from 'react';
import { HelpCircle, Layers, Code, Laptop, Rocket, Search, Settings, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Process({ expanded = false }) {
  const steps = [
    {
      num: "01",
      icon: <Search className="text-indigo-400" size={24} />,
      title: "Discovery & Research",
      desc: "Deep-diving into your target audience, business goals, competitive landscape, and specific core requirements to form a solid strategic foundation."
    },
    {
      num: "02",
      icon: <HelpCircle className="text-emerald-400" size={24} />,
      title: "Strategy Formulation",
      desc: "Defining the site architecture, SEO keywords, and user journey flows that will drive conversions and engagement."
    },
    {
      num: "03",
      icon: <Layers className="text-indigo-400" size={24} />,
      title: "Design & Wireframing",
      desc: "Creating structural wireframes and high-fidelity visual mockups. We focus on premium aesthetics, smooth navigation paths, and brand alignment."
    },
    {
      num: "04",
      icon: <Code className="text-emerald-400" size={24} />,
      title: "Development",
      desc: "Writing clean, modular React code. We utilize AI-assisted development workflows to ensure faster delivery without compromising on architectural quality."
    },
    {
      num: "05",
      icon: <Laptop className="text-indigo-400" size={24} />,
      title: "Testing & QA",
      desc: "Rigorous responsive testing across devices (mobile, tablet, desktop) and modern browsers. Verifying performance metrics and accessibility standards."
    },
    {
      num: "06",
      icon: <Rocket className="text-emerald-400" size={24} />,
      title: "Deployment",
      desc: "Deploying production bundles to modern infrastructures (Vercel/Netlify), configuring custom domains, and completing final pre-launch SEO checklists."
    },
    {
      num: "07",
      icon: <ShieldCheck className="text-indigo-400" size={24} />,
      title: "Maintenance & Support",
      desc: "Providing ongoing technical support, performance monitoring, and content updates to ensure your digital asset remains secure and optimized."
    }
  ];

  const displayedSteps = expanded ? steps : steps.slice(0, 4);

  return (
    <section 
      id="process" 
      className={`py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto ${expanded ? '' : 'border-t border-white/5'} relative`}
    >
      <div className="text-center max-w-2xl mx-auto mb-24 space-y-4">
        {!expanded && (
          <div className="text-indigo-400 text-sm font-semibold uppercase tracking-widest font-mono">
            04 / Our Process
          </div>
        )}
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
          How We Work
        </h2>
        <p className="text-gray-400 font-light text-base md:text-lg">
          A structured, professional workflow designed by Prime Digital to deliver premium results on time.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative max-w-4xl mx-auto">
        <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500/50 via-emerald-500/30 to-indigo-500/50 -translate-x-1/2 hidden md:block" />
        <div className="absolute left-[30px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500/50 via-emerald-500/30 to-indigo-500/50 -translate-x-1/2 md:hidden" />

        <div className="space-y-12">
          {displayedSteps.map((step, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={idx} 
                className={`relative flex flex-col md:flex-row items-start ${
                  isEven ? 'md:flex-row-reverse' : ''
                } justify-between w-full group`}
              >
                {/* Timeline node circle */}
                <div className="absolute left-[30px] md:left-1/2 top-1.5 w-6 h-6 rounded-full border-2 border-indigo-400 bg-slate-950 -translate-x-1/2 z-10 flex items-center justify-center shadow-lg group-hover:border-emerald-400 transition-colors duration-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                {/* Card side */}
                <div className={`w-full md:w-[45%] pl-16 md:pl-0 ${
                  isEven ? 'md:text-left' : 'md:text-right'
                }`}
                >
                  <div className={`glass-panel border-white/5 rounded-2xl p-6 hover:border-white/10 hover:bg-slate-900/30 transition-all duration-500 glow-card inline-block text-left w-full`}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-2.5 rounded-lg bg-white/5">
                        {step.icon}
                      </div>
                      <div>
                        <span className="text-xs font-semibold font-mono text-indigo-400">Phase {step.num}</span>
                        <h3 className="font-display font-bold text-lg text-white">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed font-light">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <div className="hidden md:block w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>

      {!expanded && (
        <div className="mt-20 text-center">
          <Link to="/process" className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold tracking-wide text-white rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
            View Full Process
          </Link>
        </div>
      )}
    </section>
  );
}

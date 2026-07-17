import React from 'react';
import { Briefcase, Target, RefreshCw, Code, PenTool, Zap, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services({ expanded = false }) {
  const allServices = [
    {
      icon: <Briefcase className="text-indigo-400 group-hover:text-white transition-colors duration-300" size={28} />,
      title: "Business Websites",
      for: "Corporate entities, professional services, and growing businesses.",
      benefits: "Professional websites built to establish credibility, improve conversions, and strengthen your online presence.",
      outcome: "Increased trust, higher inbound lead generation, and a professional digital footprint.",
    },
    {
      icon: <Target className="text-emerald-400 group-hover:text-white transition-colors duration-300" size={28} />,
      title: "Landing Pages",
      for: "Marketing campaigns, product launches, and lead generation.",
      benefits: "High-converting landing pages focused purely on capturing leads and driving specific action metrics.",
      outcome: "Maximized ad spend ROI, higher conversion rates, and clear user journeys.",
    },
    {
      icon: <RefreshCw className="text-indigo-400 group-hover:text-white transition-colors duration-300" size={28} />,
      title: "Website Redesigns",
      for: "Businesses with outdated or underperforming websites.",
      benefits: "Modernize outdated websites with improved UX, performance, accessibility, and conversion-focused design.",
      outcome: "Rejuvenated brand image, better user retention, and improved web standards compliance.",
    },
    {
      icon: <Code className="text-emerald-400 group-hover:text-white transition-colors duration-300" size={28} />,
      title: "React Web Applications",
      for: "Startups and companies needing custom digital products.",
      benefits: "Modern, scalable React applications with clean architecture and excellent performance.",
      outcome: "Reliable custom tools, seamless user experiences, and scalable codebases.",
    },
    {
      icon: <PenTool className="text-indigo-400 group-hover:text-white transition-colors duration-300" size={28} />,
      title: "UI / UX Design",
      for: "Any digital product requiring a polished interface.",
      benefits: "User-first interfaces focused on clarity, trust, usability, and business outcomes.",
      outcome: "Reduced user friction, higher engagement, and premium brand perception.",
    },
    {
      icon: <Zap className="text-emerald-400 group-hover:text-white transition-colors duration-300" size={28} />,
      title: "Performance & SEO Optimization",
      for: "Slow or unresponsive websites losing traffic.",
      benefits: "Improve loading speed, Core Web Vitals, accessibility, technical SEO, and overall user experience.",
      outcome: "Flawless operation on all devices, lower bounce rates, and improved search rankings.",
    },
    {
      icon: <ShieldCheck className="text-indigo-400 group-hover:text-white transition-colors duration-300" size={28} />,
      title: "Website Maintenance & Support",
      for: "Businesses needing reliable long-term technical partners.",
      benefits: "Ongoing updates, optimization, bug fixes, and long-term support for your digital assets.",
      outcome: "Zero-downtime updates, secure infrastructure, and peace of mind.",
    }
  ];

  const industries = [
    "Restaurants & Cafés",
    "Dental Clinics",
    "Fitness Brands",
    "Real Estate",
    "Professional Services",
    "Small Businesses"
  ];

  const displayedServices = expanded ? allServices : allServices.slice(0, 4);

  return (
    <section 
      id="services" 
      className={`py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto ${expanded ? '' : 'border-t border-white/5'} relative`}
    >
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        {!expanded && (
          <div className="text-indigo-400 text-sm font-semibold uppercase tracking-widest font-mono">
            02 / Services
          </div>
        )}
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
          Capabilities & Solutions
        </h2>
        <p className="text-gray-400 font-light text-base md:text-lg">
          Prime Digital provides professional web design and development services optimized for high conversions and measurable business outcomes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        {displayedServices.map((svc, index) => (
          <div 
            key={index} 
            className="glass-panel border-white/5 rounded-2xl p-8 hover:border-white/15 hover:bg-slate-900/40 transition-all duration-500 glow-card group text-left flex flex-col h-full"
          >
            <div className="p-4 w-fit rounded-xl bg-white/5 mb-6 group-hover:bg-indigo-600 transition-all duration-500 group-hover:scale-110 shadow-inner">
              {svc.icon}
            </div>
            <h3 className="font-display font-bold text-2xl text-white mb-2">
              {svc.title}
            </h3>
            
            <div className="space-y-4 mt-4 flex-grow">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-1">Who It's For</h4>
                <p className="text-gray-300 font-light text-sm">{svc.for}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-1">How We Solve It</h4>
                <p className="text-gray-300 font-light text-sm">{svc.benefits}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-1">Expected Outcome</h4>
                <p className="text-gray-300 font-light text-sm">{svc.outcome}</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
              <Link to="/contact" className="text-sm font-semibold text-indigo-400 hover:text-emerald-400 transition-colors inline-flex items-center gap-2">
                Discuss Your Project <span className="text-lg leading-none">&rarr;</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {expanded && (
        <div className="mt-16 border-t border-white/5 pt-24 text-center">
          <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-12">
            Industries We've Worked With
          </h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {industries.map((industry, index) => (
              <span key={index} className="px-6 py-3 rounded-full glass-panel border-white/10 text-sm font-medium text-gray-300 shadow-md">
                {industry}
              </span>
            ))}
          </div>
        </div>
      )}

      {!expanded && (
        <div className="mt-16 text-center">
          <Link to="/services" className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold tracking-wide text-white rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
            View All Capabilities
          </Link>
        </div>
      )}
    </section>
  );
}

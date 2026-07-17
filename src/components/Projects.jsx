import React from 'react';
import { ExternalLink, Sparkles, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Projects({ expanded = false, limit }) {
  const allProjects = [
    {
      id: "dentowell",
      title: "Dentist and Clinic Template",
      industry: "Healthcare & Medicine",
      problem: "Clinics struggle to convert website visitors into booked appointments due to poor trust signals and complicated booking UX.",
      goals: "Create a HIPAA-aligned, trust-building digital portal that streamlines appointment scheduling.",
      solution: "A premium, high-converting clinic website featuring modular treatment showcases, clinical credibility layers, and integrated booking channels.",
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      designPhilosophy: "Clean, sterile, yet welcoming. Utilizing ample whitespace and trust-evoking emerald and indigo tones.",
      features: ["Live Appointment Booking", "Treatment Galleries", "Specialist Profiles", "Patient Testimonials"],
      url: "https://dentowell-web.vercel.app",
      github: "https://github.com",
    },
    {
      id: "olive-and-ember",
      title: "Olive & Ember",
      industry: "Fine Dining & Hospitality",
      problem: "Premium restaurants often rely on outdated PDF menus and third-party reservation systems that dilute their brand experience.",
      goals: "Build an immersive dining presentation that keeps users engaged and drives direct table reservations.",
      solution: "An elegant dining presentation featuring interactive menus, seamless table reservation requests, and smooth scroll page architecture.",
      tech: ["React", "Next.js", "Tailwind CSS"],
      designPhilosophy: "Dark, moody, and atmospheric. Focusing on high-quality imagery to stimulate appetite and exclusivity.",
      features: ["Interactive Digital Menu", "Direct Reservation System", "Event Booking", "Visual Gallery"],
      url: "https://olive-and-ember-beta.vercel.app",
      github: "https://github.com",
    },
    {
      id: "origin-fitness",
      title: "Origin Fitness",
      industry: "Health & Fitness",
      problem: "Gym websites fail to communicate energy and community, leading to low membership signups.",
      goals: "Develop a high-energy booking portal that clearly outlines membership tiers and class schedules.",
      solution: "A dynamic portal configured with membership details, trainer profiles, and interactive calculators.",
      tech: ["React", "Tailwind CSS", "Supabase"],
      designPhilosophy: "Bold, energetic, and action-oriented. Using high contrast and aggressive typography.",
      features: ["Class Scheduler", "Membership Calculator", "Trainer Profiles", "Member Portal"],
      url: "https://origin-fitness-inky.vercel.app",
      github: "https://github.com",
    },
    {
      id: "apex-estates",
      title: "Apex Estates",
      industry: "Real Estate",
      problem: "Property listings are often cluttered and hard to navigate, frustrating potential buyers.",
      goals: "Create a clean, search-oriented listing portfolio supporting advanced filtering systems.",
      solution: "A visual property grid with lead generation panels and immersive individual property pages.",
      tech: ["React", "Tailwind CSS", "Mapbox"],
      designPhilosophy: "Minimalist, spacious, and highly structured to let property images take center stage.",
      features: ["Advanced Search Filters", "Interactive Maps", "Virtual Tours", "Agent Contact Forms"],
      url: "https://apex-estates-sepia.vercel.app",
      github: "https://github.com",
    }
  ];

  const displayLimit = limit || (expanded ? allProjects.length : 1);
  const displayedProjects = allProjects.slice(0, displayLimit);

  return (
    <section 
      id="portfolio" 
      className={`py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto ${expanded ? '' : 'border-t border-white/5'} relative`}
    >
      <div className="text-center max-w-2xl mx-auto mb-24 space-y-4">
        {!expanded && (
          <div className="text-indigo-400 text-sm font-semibold uppercase tracking-widest font-mono">
            03 / Featured Work
          </div>
        )}
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
          {expanded ? "Premium Portfolio" : "Selected Case Studies"}
        </h2>
        <p className="text-gray-400 font-light text-base md:text-lg">
          Explore modern digital products built for speed, conversion, and premium presentation by Prime Digital.
        </p>
      </div>

      <div className="space-y-32">
        {displayedProjects.map((project, index) => (
          <div key={project.id} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Visual Centerpiece / Mockup */}
            <div className={`lg:col-span-7 group relative ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
              <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/10 to-emerald-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#0F1322] shadow-[0_20px_40px_rgba(0,0,0,0.4)] group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.7)] group-hover:border-indigo-500/30 transition-all duration-700 h-80 md:h-[500px] flex flex-col">
                <div className="bg-[#121626] border-b border-white/5 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <div className="mx-auto bg-slate-950/40 border border-white/5 rounded-md px-8 py-0.5 text-xs text-gray-500 font-mono tracking-wide">
                    {project.title.toLowerCase().replace(/\s+/g, '-')}.com
                  </div>
                </div>
                <div className="flex-1 relative overflow-hidden group-hover:shadow-[inset_0_0_30px_rgba(0,0,0,0.3)] transition-shadow duration-500 cursor-default">
                  <img 
                    src={`/screenshots/${project.id}.jpg`} 
                    alt={`${project.title} Interface`}
                    className="w-full h-full object-cover object-top transform transition-transform duration-700 group-hover:scale-[1.03] group-hover:brightness-105"
                  />
                </div>
              </div>
            </div>

            {/* Case Study Details */}
            <div className={`lg:col-span-5 text-left space-y-8 ${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold tracking-wider text-emerald-400 mb-4">
                  <Sparkles size={12} />
                  <span>{project.industry}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                  {project.title}
                </h3>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-2">The Problem</h4>
                  <p className="text-gray-300 font-light text-sm leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2">The Solution</h4>
                  <p className="text-gray-300 font-light text-sm leading-relaxed">{project.solution}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-3">Key Features</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map(feature => (
                    <li key={feature} className="text-gray-400 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 inline-block" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-3">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-full glass-panel border-white/5 text-xs text-indigo-300 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4 border-t border-white/5 mt-8">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold tracking-wide text-white bg-indigo-600 hover:bg-emerald-500 transition-all duration-300 shadow-md group"
                >
                  Live Demo
                  <ExternalLink size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                
                <Link
                  to={`/case-study/${project.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold tracking-wide text-gray-300 bg-transparent border border-white/20 hover:border-emerald-400 hover:text-emerald-400 transition-all duration-300 group"
                >
                  Case Study
                  <FileText size={16} className="transform group-hover:scale-110 transition-transform" />
                </Link>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold tracking-wide text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
                >
                  GitHub
                  <svg className="text-white group-hover:text-white transition-colors" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>

      {!expanded && (
        <div className="mt-24 text-center">
          <Link to="/portfolio" className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold tracking-wide text-white rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
            View Full Portfolio
          </Link>
        </div>
      )}
    </section>
  );
}

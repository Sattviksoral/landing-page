import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Sparkles, CheckCircle2, Info } from 'lucide-react';

const caseStudies = {
  "dentowell": {
    title: "SmileCraft",
    industry: "Dental Clinic Website",
    summary: "Building trust before asking patients to book an appointment.",
    url: "https://dentowell-web.vercel.app",
    overview: "SmileCraft was created as a premium dental clinic website to explore how thoughtful design can make healthcare businesses feel more approachable and trustworthy. Rather than simply creating a visually attractive website, the goal was to reduce hesitation and encourage visitors to confidently book an appointment.",
    challenge: "Many clinic websites are overloaded with information, technical terminology, and cluttered layouts. Patients visiting these websites are often already anxious, so adding more complexity only increases uncertainty. The challenge was to create a calm, professional experience that immediately communicates trust and credibility.",
    approach: "Before writing any code, I spent time thinking about how patients actually browse healthcare websites. Most visitors are not comparing treatment techniques—they simply want to know whether they can trust the clinic. Every design decision focused on making information easier to understand, improving clarity, and reducing unnecessary distractions.",
    decisions: [
      "Large whitespace",
      "Soft calming colours",
      "Simple navigation",
      "Clear appointment buttons",
      "Professional imagery",
      "Mobile-first responsiveness"
    ],
    learned: [
      "Healthcare websites are built on trust before technology.",
      "The easier it is for visitors to feel comfortable, the easier it becomes for them to take action."
    ],
    buildingInPublic: "This project was created as a case study rather than for a real client. It allowed me to explore how design decisions influence trust, usability, and business outcomes. Every lesson learned here directly improves the work I deliver to future healthcare clients.",
    benefits: "Every healthcare project I build now benefits from this experience. Instead of starting from zero, I begin with a deeper understanding of what makes patients feel confident enough to choose a clinic."
  },
  "olive-and-ember": {
    title: "Olive & Ember",
    industry: "Restaurant Website",
    summary: "Designing an experience that makes visitors want to book a table.",
    url: "https://olive-and-ember-beta.vercel.app",
    overview: "Olive & Ember was created to demonstrate how restaurant websites should sell atmosphere before they sell food. The objective was to create an experience that feels warm, inviting, and memorable from the very first screen.",
    challenge: "Many restaurant websites either overwhelm visitors with unnecessary information or fail to create any emotional connection. Visitors usually decide within seconds whether a restaurant feels worth visiting.",
    approach: "Instead of making the menu the hero, I focused on storytelling. Large imagery, elegant typography, generous spacing, and subtle motion work together to recreate the feeling of dining at the restaurant before visitors even see the menu.",
    decisions: [
      "Story-driven layout",
      "Large photography",
      "Elegant typography",
      "Simple reservation flow",
      "Minimal navigation",
      "Subtle animations"
    ],
    learned: [
      "Restaurants don't sell food first.",
      "They sell an experience.",
      "The website should make visitors imagine themselves already sitting at the table."
    ],
    buildingInPublic: "This project helped me better understand how emotion influences digital experiences. Every hospitality project I build from now on benefits from these lessons.",
    benefits: "Future restaurant clients receive a website built around customer psychology rather than simply displaying menus and contact information."
  },
  "origin-fitness": {
    title: "Origin Fitness",
    industry: "Fitness Website",
    summary: "Building motivation into every section of the website.",
    url: "https://origin-fitness-inky.vercel.app",
    overview: "Origin Fitness explores how digital design can communicate ambition, confidence, and personal transformation. The goal was to inspire visitors to take action rather than simply browse.",
    challenge: "Fitness websites often become cluttered with pricing tables, offers, and excessive information. The challenge was creating excitement without overwhelming the visitor.",
    approach: "Every section was designed around momentum. Strong typography, energetic imagery, clear calls-to-action, and straightforward navigation help visitors naturally move toward becoming members.",
    decisions: [
      "High-impact hero",
      "Transformation-focused messaging",
      "Clear membership options",
      "Controlled animations",
      "Fast loading",
      "Responsive layouts"
    ],
    learned: [
      "People don't join gyms because of equipment.",
      "They join because they believe in the person they can become."
    ],
    buildingInPublic: "This project helped me understand how motivation can be communicated visually without relying on aggressive marketing tactics.",
    benefits: "Every fitness business I work with now benefits from these lessons, resulting in websites that encourage action while remaining clean and professional."
  },
  "apex-estates": {
    title: "Apex Estates",
    industry: "Luxury Real Estate Website",
    summary: "Creating luxury through restraint rather than excess.",
    url: "https://apex-estates-sepia.vercel.app",
    overview: "Apex Estates was built to explore how premium real estate brands establish trust online. Instead of relying on flashy effects, the project focuses on elegance, simplicity, and professionalism.",
    challenge: "Luxury clients expect confidence, not noise. The challenge was creating a website that feels premium without becoming visually overwhelming.",
    approach: "I intentionally reduced unnecessary animations, embraced generous whitespace, strengthened typography, and allowed the property photography to become the centre of attention.",
    decisions: [
      "Reduced motion",
      "Premium spacing",
      "Clean information hierarchy",
      "Professional photography",
      "Simple navigation",
      "Consistent layouts"
    ],
    learned: [
      "Premium design is rarely about adding more.",
      "It is usually about knowing what to remove."
    ],
    buildingInPublic: "This project fundamentally changed how I think about premium digital experiences. The lessons learned here influence every luxury-focused website I build.",
    benefits: "Clients working with Prime Digital benefit from a design philosophy focused on trust, clarity, and long-term credibility rather than short-lived visual trends."
  }
};

export default function CaseStudyPage() {
  const { id } = useParams();
  const study = caseStudies[id];

  useEffect(() => {
    if (study) {
      document.title = `Case Study: ${study.title} | Prime Digital`;
      window.scrollTo(0, 0);
    }
  }, [study]);

  if (!study) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <div className="pt-32 pb-24 px-4 md:px-8 max-w-4xl mx-auto min-h-screen">
      
      {/* 1. HERO */}
      <div className="mb-16">
        <Link to="/portfolio" className="inline-flex items-center gap-2 text-indigo-400 hover:text-emerald-400 font-mono text-sm tracking-widest uppercase font-semibold mb-12 transition-colors">
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>

        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold tracking-wider text-emerald-400">
            <Sparkles size={12} />
            <span>{study.industry}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white">
            {study.title}
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl leading-relaxed">
            {study.summary}
          </p>
        </div>
      </div>

      {/* Hero Image / Mockup */}
      <div className="mb-24 relative rounded-xl overflow-hidden border border-white/10 bg-[#0F1322] shadow-[0_25px_60px_rgba(0,0,0,0.4)]">
        <div className="bg-[#121626] border-b border-white/5 px-4 py-3 flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
          </div>
          <div className="mx-auto bg-slate-950/40 border border-white/5 rounded-md px-8 py-0.5 text-xs text-gray-500 font-mono tracking-wide">
            {study.title.toLowerCase().replace(/\s+/g, '-')}.com
          </div>
        </div>
        <div className="w-full">
          <img 
            src={`/screenshots/${id}.jpg`} 
            alt={`${study.title} Interface`}
            className="w-full h-auto object-cover object-top block"
          />
        </div>
      </div>

      <article className="space-y-24 text-lg text-gray-300 font-light leading-relaxed">
        
        {/* 2. PROJECT OVERVIEW */}
        <section>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
            Project Overview
          </h2>
          <p>{study.overview}</p>
        </section>

        {/* 3. THE CHALLENGE */}
        <section>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
            The Challenge
          </h2>
          <p>{study.challenge}</p>
        </section>

        {/* 4. MY APPROACH */}
        <section>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
            My Approach
          </h2>
          <p>{study.approach}</p>
        </section>

        {/* 5. KEY DECISIONS */}
        <section>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
            Key Decisions
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {study.decisions.map((decision, idx) => (
              <li key={idx} className="flex items-start gap-3 glass-panel p-4 rounded-xl border border-white/5">
                <CheckCircle2 className="text-indigo-400 mt-0.5 shrink-0" size={20} />
                <span className="text-white font-medium">{decision}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 6. WHAT I LEARNED */}
        <section>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
            What I Learned
          </h2>
          <div className="space-y-4">
            {study.learned.map((line, idx) => {
              const isLast = idx === study.learned.length - 1;
              return isLast ? (
                <div key={idx} className="mt-8 border-l-4 border-emerald-500 pl-6 py-2">
                  <p className="text-2xl md:text-3xl text-white font-display font-bold leading-tight">
                    "{line}"
                  </p>
                </div>
              ) : (
                <p key={idx}>{line}</p>
              );
            })}
          </div>
        </section>

        {/* 7. BUILDING IN PUBLIC */}
        <section>
          <div className="bg-indigo-950/30 border border-indigo-500/20 rounded-2xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Info size={120} />
            </div>
            <div className="relative z-10">
              <h2 className="text-2xl font-display font-bold text-indigo-300 mb-4 flex items-center gap-3">
                <Info size={24} />
                Building in Public
              </h2>
              <p className="text-indigo-100/80">{study.buildingInPublic}</p>
            </div>
          </div>
        </section>

        {/* 8. HOW THIS BENEFITS FUTURE CLIENTS */}
        <section>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
            How This Benefits Future Clients
          </h2>
          <p>{study.benefits}</p>
        </section>

        {/* BOTTOM NAVIGATION */}
        <section className="pt-16 border-t border-white/5 flex flex-col sm:flex-row items-center gap-6 justify-between">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold tracking-wide text-gray-300 bg-transparent border border-white/20 hover:border-emerald-400 hover:text-emerald-400 transition-all duration-300 group w-full sm:w-auto justify-center"
          >
            <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
          </Link>
          
          <a
            href={study.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold tracking-wide text-white bg-indigo-600 hover:bg-emerald-500 transition-all duration-300 shadow-md group w-full sm:w-auto justify-center"
          >
            View Live Demo
            <ExternalLink size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </section>
      </article>
    </div>
  );
}

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Process({ expanded = false }) {
  const steps = [
    {
      num: "01",
      title: "Discovery & Strategy",
      desc: "Deep-diving into your target audience, business goals, and competitive landscape to form a solid strategic foundation and site architecture."
    },
    {
      num: "02",
      title: "Design & Prototyping",
      desc: "Creating structural wireframes and high-fidelity visual mockups. We focus on premium aesthetics, smooth navigation paths, and brand alignment."
    },
    {
      num: "03",
      title: "Development & Motion",
      desc: "Writing clean, modular React code and integrating performant motion choreography. We build resilient front-ends with smooth, tactile interactions."
    },
    {
      num: "04",
      title: "Testing & Deployment",
      desc: "Rigorous QA across devices, performance audits, and accessibility checks before deploying to modern, global CDN infrastructures."
    }
  ];

  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current || !lineRef.current) return;

    let mm = gsap.matchMedia();

    mm.add("all", () => {
      // The line is 1000 units long in SVG coordinates (0 to 1000)
      const pathLength = 1000;
      
      // Initially hide the line
      gsap.set(lineRef.current, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      // Draw the line on scroll
      gsap.to(lineRef.current, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        },
      });

      // Animate the step nodes AND text as the line passes them
      const stepRows = gsap.utils.toArray('.process-step-row');
      
      stepRows.forEach((row) => {
        const node = row.querySelector('.process-node');
        const content = row.querySelector('.process-content');
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top center+=50", // Triggers just as the line reaches it
            toggleActions: "play none none reverse"
          }
        });

        if (node) {
          gsap.set(node, { scale: 0, opacity: 0 });
          tl.to(node, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" });
        }
        
        if (content) {
          gsap.set(content, { opacity: 0, y: 20 });
          tl.to(content, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.3");
        }
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section 
      id="process" 
      className="relative py-24 md:py-32 px-4 md:px-8 max-w-5xl mx-auto border-t border-white/5"
    >
      <div className="text-center mb-24">
        {!expanded && (
          <div className="text-indigo-400 text-sm font-semibold uppercase tracking-widest font-mono mb-4">
            03 / Process
          </div>
        )}
        <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
          How it comes together.
        </h2>
      </div>

      <div ref={containerRef} className="relative max-w-3xl mx-auto pb-16">
        
        {/* SVG Drawing Line (Desktop & Mobile) */}
        <div className="absolute left-6 md:left-[50%] top-0 bottom-0 w-2 md:-translate-x-1/2 z-0">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 8 1000">
            {/* Faint background line */}
            <line x1="4" y1="0" x2="4" y2="1000" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
            {/* The animated drawing line */}
            <line 
              ref={lineRef}
              x1="4" y1="0" x2="4" y2="1000" 
              stroke="#6366F1" /* Indigo */
              strokeWidth="2" 
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* Process Steps */}
        <div className="space-y-24">
          {steps.map((step, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={idx} className={`process-step-row relative flex flex-col md:flex-row items-center w-full ${isEven ? '' : 'md:flex-row-reverse'}`}>
                
                {/* Center Node */}
                <div className="absolute left-6 md:left-[50%] w-4 h-4 rounded-full bg-[#0B0F19] border-2 border-indigo-400 -translate-x-1 md:-translate-x-1/2 z-10 process-node shadow-[0_0_15px_rgba(99,102,241,0.5)]" />

                {/* Content Side */}
                <div className={`process-content w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                  <div className="flex flex-col">
                    <span className="text-4xl font-display font-extrabold text-white/10 mb-2">
                      {step.num}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>

      {!expanded && (
        <div className="mt-12 text-center">
          <Link to="/process" className="group inline-flex items-center gap-4 py-4 border-b border-white/20 hover:border-white transition-colors duration-300">
            <span className="text-sm font-mono tracking-widest uppercase text-white">View Full Process</span>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-300">
              <ArrowUpRight size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      )}
    </section>
  );
}

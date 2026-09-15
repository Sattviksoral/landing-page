import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, Flame, ShieldAlert, Cpu, HeartHandshake, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function WhyMe() {
  const points = [
    {
      icon: <Palette size={20} />,
      title: "Premium Designs",
      desc: "Custom-tailored layouts fitting your brand image."
    },
    {
      icon: <Flame size={20} />,
      title: "Rapid Execution",
      desc: "Quick turnaround times through agile workflows."
    },
    {
      icon: <ShieldAlert size={20} />,
      title: "Mobile-First",
      desc: "Engineered to load flawlessly on small viewports first."
    },
    {
      icon: <Cpu size={20} />,
      title: "AI-Assisted",
      desc: "Combining modern AI tools with custom styling for speed."
    },
    {
      icon: <HeartHandshake size={20} />,
      title: "Direct Partnership",
      desc: "No complex hierarchies. Align directly with engineers."
    },
    {
      icon: <TrendingUp size={20} />,
      title: "Conversion Focused",
      desc: "Meticulously planned to convert active customers."
    }
  ];

  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!containerRef.current || !gridRef.current) return;

    if (prefersReducedMotion) {
      gsap.set(headerRef.current, { opacity: 1, y: 0 });
      gsap.set(gridRef.current, { opacity: 1, scale: 1 });
      return;
    }

    let mm = gsap.matchMedia();

    const gridItems = gsap.utils.toArray('.why-grid-item', gridRef.current);
    const titles = gsap.utils.toArray('.why-title', gridRef.current);
    const descs = gsap.utils.toArray('.why-desc', gridRef.current);
    const icons = gsap.utils.toArray('.why-icon', gridRef.current);
    
    // Desktop & Tablet: Scrubbed Three-Stage Architectural Assembly
    mm.add("(min-width: 768px)", () => {
      // Stage 0 initial setup
      gsap.set(headerRef.current, { opacity: 0, y: 50 });
      gsap.set(gridRef.current, { 
        opacity: 0, 
        scale: 0.96,
        borderColor: "rgba(255,255,255,0)",
        backgroundColor: "rgba(255,255,255,0)"
      });
      gsap.set(gridItems, { 
        backgroundColor: "rgba(11, 15, 25, 0.4)",
        opacity: 0
      });
      gsap.set(titles, { opacity: 0, y: 25 });
      gsap.set(icons, { opacity: 0, scale: 0.6 });
      gsap.set(descs, { opacity: 0, y: 15 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 75%",
          scrub: 1,
        }
      });

      // STAGE 1 — ARRIVAL (0% -> 25%)
      // Section number, "Why Choose Us", intro paragraph, architectural outer frame
      tl.to(headerRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.25,
        ease: "power2.out"
      }, 0)
      .to(gridRef.current, {
        opacity: 1,
        scale: 1,
        borderColor: "rgba(255,255,255,0.1)",
        backgroundColor: "rgba(255,255,255,0.05)",
        duration: 0.25,
        ease: "power2.out"
      }, 0);

      // STAGE 2 — CONSTRUCTION (25% -> 65%)
      // Principles assemble into the grid: grid structure forms -> headings -> icons -> descs
      tl.to(gridItems, {
        opacity: 1,
        backgroundColor: "rgba(11, 15, 25, 1)",
        duration: 0.15,
        stagger: 0.03,
        ease: "power1.inOut"
      }, 0.25)
      .to(titles, {
        opacity: 1,
        y: 0,
        duration: 0.2,
        stagger: 0.03,
        ease: "power2.out"
      }, 0.3)
      .to(icons, {
        opacity: 1,
        scale: 1,
        duration: 0.15,
        stagger: 0.03,
        ease: "back.out(1.4)"
      }, 0.35)
      .to(descs, {
        opacity: 1,
        y: 0,
        duration: 0.2,
        stagger: 0.03,
        ease: "power2.out"
      }, 0.4);

      // STAGE 3 — SETTLE (65% -> 100%)
      // The complete composition holds stable for comfortable reading before transition
      tl.to({}, { duration: 0.35 }, 0.65);
    });

    // Mobile: Clean vertical progression without pinning
    mm.add("(max-width: 767px)", () => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      gsap.fromTo(gridItems, 
        { opacity: 0, y: 25 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.1, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section 
      id="why-us" 
      ref={containerRef}
      className="min-h-[100dvh] flex flex-col justify-center py-20 px-4 md:px-8 max-w-5xl mx-auto border-t border-white/5 relative"
    >
      <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-12 space-y-4">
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

      {/* The Monolithic Feature Grid */}
      <div 
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/10 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
      >
        {points.map((point, index) => (
          <div 
            key={index} 
            className="why-grid-item p-8 bg-[#0B0F19] flex flex-col group hover:bg-[#0f1523] transition-colors duration-500"
          >
            <div className="why-icon text-indigo-400 mb-6 transition-all duration-300 transform origin-left">
              {point.icon}
            </div>
            <h3 className="why-title font-display font-bold text-lg text-white mb-3 relative z-10">
              {point.title}
            </h3>
            <p className="why-desc text-gray-400 leading-relaxed font-light text-sm flex-grow">
              {point.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

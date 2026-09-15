import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Services({ expanded = false }) {
  const allServices = [
    {
      title: "Business Websites",
      for: "Corporate entities, professional services, and growing businesses.",
      benefits: "Professional websites built to establish credibility, improve conversions, and strengthen your online presence.",
      outcome: "Increased trust, higher inbound lead generation, and a professional digital footprint.",
    },
    {
      title: "Landing Pages",
      for: "Marketing campaigns, product launches, and lead generation.",
      benefits: "High-converting landing pages focused purely on capturing leads and driving specific action metrics.",
      outcome: "Maximized ad spend ROI, higher conversion rates, and clear user journeys.",
    },
    {
      title: "Website Redesigns",
      for: "Businesses with outdated or underperforming websites.",
      benefits: "Modernize outdated websites with improved UX, performance, accessibility, and conversion-focused design.",
      outcome: "Rejuvenated brand image, better user retention, and improved web standards compliance.",
    },
    {
      title: "React Web Applications",
      for: "Startups and companies needing custom digital products.",
      benefits: "Modern, scalable React applications with clean architecture and excellent performance.",
      outcome: "Reliable custom tools, seamless user experiences, and scalable codebases.",
    },
    {
      title: "UI / UX Design",
      for: "Any digital product requiring a polished interface.",
      benefits: "User-first interfaces focused on clarity, trust, usability, and business outcomes.",
      outcome: "Reduced user friction, higher engagement, and premium brand perception.",
    },
    {
      title: "Performance & SEO Optimization",
      for: "Slow or unresponsive websites losing traffic.",
      benefits: "Improve loading speed, Core Web Vitals, accessibility, technical SEO, and overall user experience.",
      outcome: "Flawless operation on all devices, lower bounce rates, and improved search rankings.",
    }
  ];

  const displayedServices = allServices;

  const containerRef = useRef(null);
  const leftColRef = useRef(null);
  const [mouseY, setMouseY] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current || !leftColRef.current) return;

    let mm = gsap.matchMedia();

    // Desktop Interface Construct Visualizer
    mm.add("(min-width: 1025px)", () => {
      // Stable spatial logic: build in from clear, non-colliding positions
      gsap.set('.ui-layer-base', { y: 60, opacity: 0 });
      gsap.set('.ui-layer-grid', { opacity: 0 });
      gsap.set('.ui-layer-text', { x: 40, opacity: 0 });
      gsap.set('.ui-layer-graph', { y: -40, opacity: 0 });
      gsap.set('.ui-layer-btn', { scale: 0, opacity: 0 });

      const serviceRows = gsap.utils.toArray('.service-row-item');
      gsap.set(serviceRows, { opacity: 0, y: 30 });

      const constructTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%", 
          toggleActions: "play none none reverse",
        }
      });

      // Construct the interface in the left column
      constructTl.to('.ui-layer-base', { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" })
                 .to('.ui-layer-grid', { opacity: 1, duration: 0.4 }, "-=0.2")
                 .to('.ui-layer-text', { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.2")
                 .to('.ui-layer-graph', { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.3")
                 .to('.ui-layer-btn', { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.5)" }, "-=0.2")
                 // Service rows assemble as part of the digital construct
                 .to(serviceRows, {
                   opacity: 1,
                   y: 0,
                   duration: 0.6,
                   stagger: 0.08,
                   ease: "power2.out"
                 }, "-=0.4");
    });

    // Mobile/Tablet Vertical Construct Visualizer
    mm.add("(max-width: 1024px)", () => {
      const mobileLayers = gsap.utils.toArray('.mobile-ui-layer');
      gsap.set(mobileLayers, { opacity: 0, y: 20 });
      
      gsap.to(mobileLayers, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      });
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section 
      id="services" 
      ref={containerRef}
      className="relative w-full max-w-7xl mx-auto px-4 md:px-8 border-t border-white/5"
      onMouseMove={(e) => setMouseY(e.clientY)}
      onMouseLeave={() => setMouseY(null)}
    >
      <div className="py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative">
          
          {/* Left Column */}
          <div 
            ref={leftColRef}
            className="lg:col-span-5 flex flex-col justify-start pt-0 pb-8"
          >
            <div className="text-indigo-400 text-sm font-semibold uppercase tracking-widest font-mono mb-6">
              02 / Capabilities
            </div>
            <h2 className="text-5xl md:text-7xl font-display font-bold leading-[1.05] tracking-tighter mb-6">
              What we build.
            </h2>
            <p className="text-gray-400 font-light text-lg max-w-md leading-relaxed mb-12">
              Prime Digital provides professional web design and development services optimized for high conversions, technical performance, and measurable business outcomes.
            </p>

            {/* The Interface Construct Visualizer (Desktop) */}
            <div className="hidden lg:block relative w-full max-w-sm h-64">
              <div className="ui-layer-base absolute inset-0 bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl" />
              <div className="ui-layer-grid absolute inset-4 border border-white/5 rounded-xl grid grid-cols-3 grid-rows-3 gap-2 p-2">
                 <div className="col-span-3 border-b border-white/5" />
                 <div className="col-span-1 border-r border-white/5" />
              </div>
              <div className="ui-layer-text absolute top-8 left-8 space-y-3">
                 <div className="w-32 h-4 bg-white/20 rounded-full" />
                 <div className="w-24 h-3 bg-white/10 rounded-full" />
                 <div className="w-48 h-2 bg-white/5 rounded-full mt-4" />
                 <div className="w-40 h-2 bg-white/5 rounded-full" />
              </div>
              <div className="ui-layer-graph absolute bottom-8 right-8 w-32 h-24 bg-gradient-to-tr from-indigo-500/20 to-emerald-500/20 border border-white/10 rounded-lg" />
              <div className="ui-layer-btn absolute bottom-8 left-8 px-6 py-2 bg-indigo-500 rounded-full text-[10px] font-bold tracking-widest text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                DEPLOY
              </div>
            </div>

            {/* Mobile Vertical Construct (Visible only on mobile/tablet) */}
            <div className="flex lg:hidden flex-col gap-3 w-full max-w-sm">
              <div className="mobile-ui-layer w-full h-12 bg-white/5 rounded-lg border border-white/10 flex items-center px-4">
                <div className="w-20 h-2 bg-white/20 rounded-full" />
              </div>
              <div className="mobile-ui-layer w-full h-24 bg-gradient-to-tr from-indigo-500/10 to-emerald-500/10 rounded-lg border border-white/10" />
              <div className="mobile-ui-layer w-32 h-10 bg-indigo-500 rounded-lg flex items-center justify-center text-[10px] font-bold tracking-widest text-white shadow-lg shadow-indigo-500/20">
                DEPLOY
              </div>
            </div>
            
            {!expanded && (
              <div className="mt-auto hidden lg:block pb-12">
                <Link to="/services" className="group inline-flex items-center gap-4 py-4 border-b border-white/20 hover:border-white transition-colors duration-300">
                  <span className="text-sm font-mono tracking-widest uppercase text-white">View All Capabilities</span>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-300">
                    <ArrowUpRight size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              </div>
            )}
          </div>

          {/* Right Column (Scrolls) */}
          <div className="lg:col-span-7 flex flex-col pt-0 lg:pt-32 pb-32">
            <div className="flex flex-col border-t border-white/10">
              {displayedServices.map((svc, index) => (
                <ServiceRow key={index} service={svc} index={index} mouseY={mouseY} />
              ))}
            </div>

            {!expanded && (
              <div className="mt-16 block lg:hidden">
                <Link to="/services" className="group inline-flex items-center gap-4 py-4 border-b border-white/20 hover:border-white transition-colors duration-300">
                  <span className="text-sm font-mono tracking-widest uppercase text-white">View All Capabilities</span>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-300">
                    <ArrowUpRight size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

function ServiceRow({ service, index, mouseY }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isNear, setIsNear] = useState(false);
  const rowRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Desktop Proximity Discovery
  useEffect(() => {
    if (mouseY === null || !rowRef.current) {
      setIsNear(false);
      return;
    }
    const rect = rowRef.current.getBoundingClientRect();
    const rowCenter = rect.top + rect.height / 2;
    const distance = Math.abs(mouseY - rowCenter);
    
    // Proximity radius of ~150px
    if (distance < 150 && window.innerWidth > 1024 && !isOpen) {
      setIsNear(true);
    } else {
      setIsNear(false);
    }
  }, [mouseY, isOpen]);

  // Mobile Scroll-Driven Activation
  useEffect(() => {
    if (window.innerWidth > 1024 || !rowRef.current || prefersReducedMotion) return;
    
    let mm = gsap.matchMedia();
    mm.add("(max-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: rowRef.current,
        start: "top 60%", // Opens when it reaches the middle-ish of the screen
        end: "bottom 40%",
        onEnter: () => setIsOpen(true),
        onLeave: () => setIsOpen(false),
        onEnterBack: () => setIsOpen(true),
        onLeaveBack: () => setIsOpen(false)
      });
    });
    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <div 
      ref={rowRef}
      className={`service-row-item group border-b border-white/10 flex flex-col transition-all duration-500 ${isNear ? 'bg-white/[0.015] pl-4' : ''} hover:bg-white/[0.02] focus-within:bg-white/[0.05] outline-none`}
      onMouseEnter={() => !window.matchMedia('(max-width: 1024px)').matches && setIsOpen(true)}
      onMouseLeave={() => !window.matchMedia('(max-width: 1024px)').matches && setIsOpen(false)}
      onClick={() => window.matchMedia('(max-width: 1024px)').matches && setIsOpen(!isOpen)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsOpen(!isOpen);
        }
      }}
      tabIndex={0}
      role="button"
      aria-expanded={isOpen}
    >
      <div className="w-full flex items-center justify-between py-10 md:py-16 px-4 md:px-8 cursor-pointer">
        <h3 className={`text-3xl md:text-5xl font-display font-bold transition-all duration-500 ${isOpen ? 'text-white' : (isNear ? 'text-gray-300 translate-x-2' : 'text-gray-500 group-hover:text-gray-300')}`}>
          {service.title}
        </h3>
        <div className={`font-mono text-sm tracking-widest transition-colors duration-500 ${isNear || isOpen ? 'text-indigo-400' : 'text-gray-600'}`}>
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 md:px-8 pb-12 pt-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-2">Who It's For</h4>
                <p className="text-gray-300 font-light leading-relaxed">{service.for}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2">Outcome</h4>
                <p className="text-gray-300 font-light leading-relaxed">{service.outcome}</p>
              </div>
              <div className="md:col-span-2">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-2">How We Solve It</h4>
                <p className="text-gray-400 font-light leading-relaxed max-w-2xl">{service.benefits}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

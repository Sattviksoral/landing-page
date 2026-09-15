import React, { useRef, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function Projects({ expanded = false, limit, horizontal = false }) {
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

  const displayLimit = limit || (expanded ? allProjects.length : allProjects.length);
  const displayedProjects = allProjects.slice(0, displayLimit);

  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const introRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !wrapRef.current || !trackRef.current) return;

    let mm = gsap.matchMedia();

    // 1. HORIZONTAL SCROLL (Desktop & Tablet)
    if (horizontal) {
      mm.add("(min-width: 769px)", () => {
        const getDistance = () => trackRef.current ? (trackRef.current.scrollWidth - window.innerWidth) : 0;
        
        gsap.to(trackRef.current, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const totalSlides = displayedProjects.length + 2;
              const newIndex = Math.min(
                Math.floor(self.progress * totalSlides),
                totalSlides - 1
              );
              setActiveIndex(newIndex);
            }
          },
        });

        // Entrance choreography for the horizontal view intro
        if (introRef.current) {
          gsap.fromTo(introRef.current.children, 
            { opacity: 0, y: 50 },
            { 
              opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: "power3.out",
              scrollTrigger: {
                trigger: introRef.current,
                start: "top 80%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });
    } else {
      // 2. VERTICAL (Selected Work Layout)
      // Approved entrance choreography:
      // Header: y: 50 -> 0, opacity: 0 -> 1
      // Cards: y: 80 -> 0, opacity: 0 -> 1, stagger: 0.15
      // Media wrappers: scale: 1.05 -> 1
      mm.add("all", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        });

        // Header entrance
        if (introRef.current) {
          gsap.set(introRef.current.children, { opacity: 0, y: 50 });
          tl.to(introRef.current.children, {
            opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out"
          });
        }

        // Project Cards entrance
        const projectCards = gsap.utils.toArray('.project-card-wrapper', trackRef.current);
        if (projectCards.length > 0) {
          gsap.set(projectCards, { opacity: 0, y: 80 });
          
          tl.to(projectCards, {
            opacity: 1, 
            y: 0, 
            duration: 1.0, 
            stagger: 0.15, 
            ease: "power3.out"
          }, "-=0.4");
          
          // Media wrapper scale settle: 1.05 -> 1
          const images = gsap.utils.toArray('.project-image-target', trackRef.current);
          if (images.length > 0) {
            gsap.set(images, { scale: 1.05 });
            tl.to(images, {
              scale: 1,
              duration: 1.0,
              stagger: 0.15,
              ease: "power2.out"
            }, "-=0.9");
          }
        }
      });
    }

    return () => mm.revert();
  }, [displayedProjects.length, horizontal, prefersReducedMotion]);

  return (
    <section 
      ref={wrapRef} 
      id="portfolio" 
      className={`relative bg-slate-950 ${horizontal ? 'overflow-hidden' : ''}`}
    >
      <div 
        ref={trackRef} 
        className={
          horizontal 
          ? "flex md:h-[100dvh] w-full flex-row overflow-x-auto overflow-y-hidden md:overflow-visible snap-x snap-mandatory hide-scrollbar md:snap-none" 
          : "flex flex-col w-full py-16 gap-32 md:gap-48"
        }
      >
        {/* Intro Slide */}
        <div className={horizontal ? "w-full md:w-[100vw] flex-shrink-0 flex items-center justify-center px-8 md:px-24 snap-center pt-32 pb-16 md:py-0" : "w-full max-w-7xl mx-auto px-4 md:px-8 text-center"}>
          <div ref={introRef} className="max-w-2xl w-full mx-auto md:mx-0 text-center md:text-left">
            <div className="text-indigo-400 text-sm font-semibold uppercase tracking-widest font-mono mb-4">
              03 / Selected Work
            </div>
            <h2 className="text-4xl md:text-7xl font-display font-bold text-white leading-tight tracking-tighter mb-6">
              Selected Work
            </h2>
            <p className="text-gray-400 font-light text-lg md:text-xl max-w-xl mx-auto md:mx-0 leading-relaxed">
              Explore modern digital products built for speed, conversion, and premium presentation by Prime Digital.
            </p>
          </div>
        </div>

        {/* Project Slides */}
        {displayedProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} navigate={navigate} horizontal={horizontal} />
        ))}
        
        {/* Transition Bridge Slide: Horizontal Journey Completes -> Introduces Process */}
        {horizontal && (
          <div className="portfolio-outro w-full md:w-[100vw] flex-shrink-0 flex items-center justify-center px-4 md:px-24 py-32 md:py-0 snap-center">
            <div className="text-center max-w-2xl mx-auto px-6 py-12 rounded-3xl bg-slate-900/40 border border-white/10 backdrop-blur-md">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 text-indigo-400 text-xs font-mono uppercase tracking-widest mb-6">
                <span>What We Built</span>
                <span>&rarr;</span>
                <span>How We Build It</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
                From Concept to Code.
              </h3>
              <p className="text-gray-400 font-light text-base md:text-lg mb-8 max-w-md mx-auto">
                Every exceptional project is produced through rigorous engineering and disciplined design strategy.
              </p>
              <div className="inline-flex flex-col items-center gap-2 text-xs font-mono text-gray-500 uppercase tracking-widest">
                <span>Scroll down to enter Process</span>
                <span className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
                  <span className="w-1 h-2 bg-indigo-400 rounded-full animate-bounce" />
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Progress Indicator (Desktop Only, Horizontal Only) */}
      {horizontal && (
        <div className="hidden md:flex absolute bottom-8 left-8 right-8 justify-between items-center z-50 pointer-events-none mix-blend-difference text-white">
          <div className="font-mono text-sm tracking-widest">
            {String(activeIndex + 1).padStart(2, '0')} / {String(displayedProjects.length + 2).padStart(2, '0')}
          </div>
          <div className="text-xs uppercase tracking-widest font-mono">
            Scroll to explore
          </div>
        </div>
      )}
    </section>
  );
}

// Sub-component for individual project to handle complex Spatial Assembly interaction
function ProjectCard({ project, index, navigate, horizontal }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleInteraction = () => {
    setIsClicking(true);
    // Wait for the spatial assembly "explosion" animation before navigating
    setTimeout(() => {
      navigate(`/case-study/${project.id}`);
    }, 800); 
  };

  return (
    <div className={`project-card-wrapper ${horizontal ? "w-[90vw] md:w-[85vw] lg:w-[70vw] flex-shrink-0 flex items-center justify-center px-4 md:px-12 h-full snap-center py-16 md:py-0" : "w-full max-w-7xl mx-auto px-4 md:px-8 flex flex-col justify-center"}`}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center w-full">
        
        {/* Text Side */}
        <div className="md:col-span-5 order-2 md:order-1 flex flex-col space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 text-xs font-mono tracking-wider text-gray-400 mb-6">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span className="w-1 h-1 rounded-full bg-white/50" />
              <span>{project.industry}</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 leading-tight">
              {project.title}
            </h3>
            <p className="text-gray-400 font-light leading-relaxed">
              {project.solution}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span key={tech} className="px-3 py-1 rounded-sm bg-white/5 text-xs text-gray-400 font-mono">
                {tech}
              </span>
            ))}
          </div>

          {/* Restored Project Links for Content Integrity */}
          <div className="flex items-center gap-6 pt-4">
            <a 
              href={project.url} 
              target="_blank" 
              rel="noreferrer"
              className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
            >
              Live Demo <ArrowRight size={14} />
            </a>
            {project.github && (
              <a 
                href={project.github} 
                target="_blank" 
                rel="noreferrer"
                className="text-sm font-semibold text-gray-400 hover:text-white transition-colors flex items-center gap-1"
              >
                GitHub <ArrowRight size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Visual Side (Spatial Assembly Target) */}
        <div className="md:col-span-7 order-1 md:order-2">
          <div 
            className="relative w-full aspect-[4/3] md:aspect-[16/10] cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-indigo-500 rounded-2xl"
            style={{ perspective: '1200px' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleInteraction}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleInteraction();
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`View Case Study for ${project.title}`}
          >
            {/* The spatial assembly layers. If reduced motion or mobile, just show flat. */}
            <motion.div 
              className="absolute inset-0 w-full h-full"
              style={{ transformStyle: 'preserve-3d' }}
              animate={
                prefersReducedMotion ? {} : 
                isClicking ? {
                  scale: 1.5,
                  opacity: 0,
                  transition: { duration: 0.8, ease: "easeInOut" }
                } : {}
              }
            >
              
              {/* Layer 1: Base Shadow/Glow */}
              <motion.div
                className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-2xl"
                animate={!prefersReducedMotion && (isHovered || isClicking) ? { translateZ: -100, opacity: 0.5 } : { translateZ: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              />

              {/* Layer 2: Wireframe/Border */}
              <motion.div
                className="absolute inset-0 border border-white/20 rounded-2xl bg-black/40"
                animate={!prefersReducedMotion && (isHovered || isClicking) ? { translateZ: -50, scale: 0.95 } : { translateZ: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              />

              {/* Layer 3: The Image */}
              <motion.div
                className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
                animate={!prefersReducedMotion && (isHovered || isClicking) ? { translateZ: 50, scale: 1.05 } : { translateZ: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 150, damping: 20 }}
              >
                <img 
                  src={`/screenshots/${project.id}.jpg`} 
                  alt={project.title}
                  className="project-image-target w-full h-full object-cover object-top"
                  loading="lazy"
                />
                
                {/* Overlay text on hover */}
                <motion.div 
                  className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered && !isClicking ? 1 : 0 }}
                >
                  <span className="px-6 py-3 bg-white text-black font-semibold rounded-full tracking-wide">
                    {isClicking ? 'Opening...' : 'View Case Study'}
                  </span>
                </motion.div>
              </motion.div>

            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
}

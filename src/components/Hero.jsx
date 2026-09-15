import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const editorialRef = useRef(null);
  const backgroundRef = useRef(null);
  const layersRef = useRef([]);
  const emblemWrapperRef = useRef(null);
  const emblemRef = useRef(null);
  const idleRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!containerRef.current || !textRef.current) return;

    if (prefersReducedMotion) {
      gsap.set(layersRef.current, { opacity: 1, scale: 1, y: 0 });
      gsap.set(editorialRef.current, { opacity: 1, y: 0 });
      if (emblemRef.current) {
        gsap.set(emblemRef.current, { opacity: 0.95, scale: 1, z: 0 });
      }
      if (idleRef.current) {
        gsap.set(idleRef.current, { 
          rotationX: 4, 
          rotationY: -6, 
          rotationZ: 0,
          x: 0,
          y: 0
        });
      }
      return;
    }

    // =============================================
    // AUTONOMOUS IDLE ANIMATION
    // Operates on inner idleRef so it NEVER conflicts
    // with scroll-driven choreography on emblemRef.
    // Noticeably fluid, organic floating and tilt (±3-5 deg),
    // and micro Z-depth breathing.
    // =============================================
    const idleTl = gsap.timeline({ repeat: -1, yoyo: true });

    idleTl
      .to(idleRef.current, {
        y: -9,
        x: 3,
        rotationY: 5,
        rotationX: -3.5,
        rotationZ: -1,
        scale: 1.025,
        duration: 3.4,
        ease: 'sine.inOut',
      })
      .to(idleRef.current, {
        y: 8,
        x: -3,
        rotationY: -4.5,
        rotationX: 4,
        rotationZ: 0.8,
        scale: 0.975,
        duration: 3.9,
        ease: 'sine.inOut',
      })
      .to(idleRef.current, {
        y: -3,
        x: 1.5,
        rotationY: 2,
        rotationX: -1.5,
        rotationZ: -0.3,
        scale: 1.005,
        duration: 3.0,
        ease: 'sine.inOut',
      });

    // =============================================
    // ENTRANCE ANIMATION
    // Codex is immediately visible from load (opacity: 0.9)
    // and gently settles into position.
    // =============================================
    const tlEntrance = gsap.timeline();
    
    gsap.set(layersRef.current, { opacity: 0, scale: 0.92, y: 25 });
    gsap.set(editorialRef.current, { opacity: 0, y: 20 });
    gsap.set(emblemRef.current, { 
      opacity: 0.9,
      scale: 0.96,
      rotationX: 6,
      rotationY: -8,
      rotationZ: 0,
    });

    tlEntrance
      .to(layersRef.current, {
        opacity: (i) => i === 0 ? 1 : (i === 1 ? 0.3 : 0.2),
        scale: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
      })
      .to(emblemRef.current, {
        opacity: 0.95,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.9')
      .to(editorialRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.6');

    // =============================================
    // SCROLL ANIMATION
    // Operates on emblemRef (outer container).
    // Idle motion continues uninterrupted on idleRef.
    // =============================================
    let mm = gsap.matchMedia();

    // Desktop: Generous Cinematic Scroll Sequence (+=250%)
    mm.add('(min-width: 1025px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=250%',
          scrub: 1,
          pin: true,
          pinSpacing: true,
        },
      });

      // 1. Editorial copy fades out (0% -> 20%) and cleanly returns when scrolling back to top
      tl.fromTo(editorialRef.current,
        { opacity: 1, scale: 1, y: 0 },
        {
          opacity: 0,
          scale: 0.95,
          y: -60,
          duration: 0.2,
          ease: 'power2.in',
        },
        0
      );

      // 2. Blurred/filtered text layers fade early
      tl.to([layersRef.current[1], layersRef.current[2]], {
        opacity: 0,
        duration: 0.15,
        ease: 'none',
      }, 0.05);

      // 3. PRIME DIGITAL scales forward (0% -> 65%)
      tl.to(textRef.current, {
        scale: 15,
        duration: 0.65,
        ease: 'power2.in',
        transformOrigin: '60% 50%',
      }, 0);

      // 4. PRIME DIGITAL progressive transparency
      tl.to(textRef.current, { opacity: 0.4, duration: 0.3, ease: 'none' }, 0)
        .to(textRef.current, { opacity: 0.1, duration: 0.2, ease: 'none' }, 0.3)
        .to(textRef.current, { opacity: 0, duration: 0.15, ease: 'none' }, 0.5);

      // 5. Codex steps forward to focal dominance (10% -> 45%)
      tl.to(emblemRef.current, {
        opacity: 1.0,
        scale: 1.1,
        duration: 0.35,
        ease: 'power2.out',
      }, 0.1);

      // 6. Codex scroll-influenced rotation (30% -> 80%)
      tl.to(emblemRef.current, {
        rotationY: '+=35',
        rotationX: '-=10',
        duration: 0.5,
        ease: 'power1.inOut',
      }, 0.3);

      // 7. Codex handoff to Why Choose Us (80% -> 100%)
      tl.to(emblemRef.current, {
        opacity: 0,
        scale: 0.85,
        duration: 0.2,
        ease: 'power2.in',
      }, 0.8)
      .to(backgroundRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      }, 0.8);
    });

    // Tablet: 768px to 1024px
    mm.add('(min-width: 768px) and (max-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=200%',
          scrub: 1,
          pin: true,
          pinSpacing: true,
        },
      });

      tl.fromTo(editorialRef.current,
        { opacity: 1, scale: 1, y: 0 },
        { opacity: 0, scale: 0.95, y: -45, duration: 0.2, ease: 'power2.in' },
        0
      )
        .to([layersRef.current[1], layersRef.current[2]], { opacity: 0, duration: 0.15 }, 0.05)
        .to(textRef.current, { scale: 10, duration: 0.65, transformOrigin: '60% 50%' }, 0)
        .to(textRef.current, { opacity: 0.4, duration: 0.3 }, 0)
        .to(textRef.current, { opacity: 0.1, duration: 0.2 }, 0.3)
        .to(textRef.current, { opacity: 0, duration: 0.15 }, 0.5)
        .to(emblemRef.current, { opacity: 1.0, scale: 1.05, duration: 0.35, ease: 'power2.out' }, 0.1)
        .to(emblemRef.current, { rotationY: '+=28', rotationX: '-=8', duration: 0.5, ease: 'power1.inOut' }, 0.3)
        .to(emblemRef.current, { opacity: 0, scale: 0.8, duration: 0.2 }, 0.8)
        .to(backgroundRef.current, { opacity: 0, duration: 0.2 }, 0.8);
    });

    // Mobile: max-width: 767px
    mm.add('(max-width: 767px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=180%',
          scrub: 1,
          pin: true,
          pinSpacing: true,
        },
      });

      tl.fromTo(editorialRef.current,
        { opacity: 1, scale: 1, y: 0 },
        { opacity: 0, scale: 0.95, y: -35, duration: 0.2, ease: 'power2.in' },
        0
      )
        .to([layersRef.current[1], layersRef.current[2]], { opacity: 0, duration: 0.15 }, 0.05)
        .to(textRef.current, { scale: 10, duration: 0.65, transformOrigin: '50% 60%' }, 0)
        .to(textRef.current, { opacity: 0.4, duration: 0.3 }, 0)
        .to(textRef.current, { opacity: 0.1, duration: 0.2 }, 0.3)
        .to(textRef.current, { opacity: 0, duration: 0.15 }, 0.5)
        .to(emblemRef.current, { opacity: 1.0, scale: 1.0, duration: 0.35, ease: 'power2.out' }, 0.1)
        .to(emblemRef.current, { rotationY: '+=20', rotationX: '-=5', duration: 0.5, ease: 'power1.inOut' }, 0.3)
        .to(emblemRef.current, { opacity: 0, scale: 0.75, duration: 0.2 }, 0.8)
        .to(backgroundRef.current, { opacity: 0, duration: 0.2 }, 0.8);
    });

    return () => {
      idleTl.kill();
      mm.revert();
    };
  }, []);

  return (
    <section 
      ref={containerRef}
      id="hero" 
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden px-4 md:px-8"
      style={{ perspective: '1200px' }}
    >
      <div ref={backgroundRef} className="absolute inset-0 bg-[#05070a] -z-10" />
      
      {/* Background ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <div className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-gradient-to-tr from-indigo-500/30 to-emerald-500/30 blur-[120px] rounded-full" />
      </div>

      <div className="flex-1 w-full max-w-7xl mx-auto flex flex-col items-center justify-center pt-24 pb-12 z-10 relative">
        
        {/* Spatial Assembly Text */}
        <div 
          ref={textRef}
          className="relative w-full flex items-center justify-center text-center mb-16 md:mb-24 h-32 md:h-64 z-10 select-none"
        >
          {/* Layer 3: Back (Blurred, Outline) */}
          <div
            ref={el => layersRef.current[2] = el}
            className="absolute text-[13vw] md:text-[10vw] font-display font-extrabold tracking-tighter leading-[0.9] text-transparent blur-[6px] md:blur-[8px]"
            style={{ WebkitTextStroke: '2px rgba(255,255,255,0.5)' }}
          >
            PRIME<br className="block md:hidden"/> DIGITAL
          </div>
          
          {/* Layer 2: Middle (Translucent) */}
          <div
            ref={el => layersRef.current[1] = el}
            className="absolute text-[13vw] md:text-[10vw] font-display font-extrabold tracking-tighter leading-[0.9] text-indigo-500/30 mix-blend-screen"
          >
            PRIME<br className="block md:hidden"/> DIGITAL
          </div>

          {/* Layer 1: Front (Solid) */}
          <div
            ref={el => layersRef.current[0] = el}
            className="absolute text-[13vw] md:text-[10vw] font-display font-extrabold tracking-tighter leading-[0.9] text-white"
          >
            PRIME<br className="block md:hidden"/> DIGITAL
          </div>
        </div>

        {/* ============================================= */}
        {/* CODEX MARK — The OpenAI Codex >_ coding mark  */}
        {/* Grey, minimal, monochrome, immediately visible */}
        {/* Layered in 3D with autonomous idle breathing  */}
        {/* ============================================= */}
        <div 
          ref={emblemWrapperRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          style={{ perspective: '1200px' }}
        >
          {/* Outer scroll-driven 3D anchor */}
          <div
            ref={emblemRef}
            className="relative w-56 h-56 md:w-72 md:h-72 flex items-center justify-center select-none"
            style={{ 
              transformStyle: 'preserve-3d',
              transform: 'rotateX(6deg) rotateY(-8deg)',
            }}
          >
            {/* Inner autonomous idle motion wrapper */}
            <div
              ref={idleRef}
              className="relative w-full h-full flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Layer 1: Soft ambient back glow / occlusion shadow */}
              <div 
                className="absolute inset-0 rounded-3xl bg-slate-400/[0.04] blur-2xl pointer-events-none" 
                style={{ transform: 'translateZ(-20px)' }}
              />

              {/* Layer 2: Precision glassmorphic backing plate */}
              <div 
                className="absolute inset-0 rounded-2xl bg-[#0c1017]/90 backdrop-blur-xl border border-white/[0.08] shadow-[0_25px_60px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)] overflow-hidden"
                style={{ transform: 'translateZ(-10px)' }}
              >
                {/* Subtle technical grid texture */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:16px_16px]" />
                {/* Micro corner screws */}
                <div className="absolute top-2.5 left-2.5 w-1 h-1 rounded-full bg-white/20" />
                <div className="absolute top-2.5 right-2.5 w-1 h-1 rounded-full bg-white/20" />
                <div className="absolute bottom-2.5 left-2.5 w-1 h-1 rounded-full bg-white/20" />
                <div className="absolute bottom-2.5 right-2.5 w-1 h-1 rounded-full bg-white/20" />
              </div>

              {/* Layer 3: Architectural frame with minimal registration marks */}
              <div 
                className="absolute inset-3 rounded-xl border border-white/[0.1] pointer-events-none flex flex-col justify-between p-3"
                style={{ transform: 'translateZ(0px)' }}
              >
                {/* Top registration */}
                <div className="flex justify-between items-center text-[7px] font-mono text-white/30 tracking-wider">
                  <span>+ [00]</span>
                  <span className="tracking-widest uppercase text-white/20">CODEX</span>
                  <span>[01] +</span>
                </div>
                {/* Bottom registration */}
                <div className="flex justify-between items-center text-[7px] font-mono text-white/30 tracking-wider">
                  <span>+ SYS</span>
                  <span className="tracking-widest uppercase text-white/20">V.01</span>
                  <span>REF +</span>
                </div>
              </div>

              {/* Layer 4: THE ACTUAL CODEX MARK (>_) */}
              {/* Recognizable grey OpenAI Codex terminal/code symbol */}
              <div 
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{ transform: 'translateZ(18px)' }}
              >
                <svg 
                  viewBox="0 0 160 160" 
                  className="w-32 h-32 md:w-44 md:h-44 drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="codex-grey-stroke" x1="30" y1="40" x2="130" y2="120" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#e2e8f0" />
                      <stop offset="100%" stopColor="#94a3b8" />
                    </linearGradient>
                  </defs>

                  {/* The > chevron */}
                  <path 
                    d="M 36 46 L 74 80 L 36 114" 
                    fill="none" 
                    stroke="url(#codex-grey-stroke)"
                    strokeWidth="15" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                  
                  {/* The _ underscore/cursor */}
                  <path 
                    d="M 88 114 L 124 114" 
                    fill="none"
                    stroke="url(#codex-grey-stroke)"
                    strokeWidth="15" 
                    strokeLinecap="round" 
                  />
                </svg>
              </div>

              {/* Layer 5: Precision floating crosshairs */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{ transform: 'translateZ(30px)' }}
              >
                <svg 
                  viewBox="0 0 240 240" 
                  className="w-full h-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Center reticle */}
                  <line x1="120" y1="108" x2="120" y2="115" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                  <line x1="120" y1="125" x2="120" y2="132" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                  <line x1="108" y1="120" x2="115" y2="120" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                  <line x1="125" y1="120" x2="132" y2="120" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

                  {/* Corner ticks */}
                  <path d="M 40 40 L 40 48 M 40 40 L 48 40" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <path d="M 200 40 L 200 48 M 200 40 L 192 40" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <path d="M 40 200 L 40 192 M 40 200 L 48 200" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <path d="M 200 200 L 200 192 M 200 200 L 192 200" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Content Below */}
        <div ref={editorialRef} className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-end z-30 relative">
          <div className="md:col-span-8 flex flex-col items-start gap-8">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-200 tracking-tight leading-[1.1] max-w-2xl">
              We design and develop fast, responsive, high-converting websites that help businesses grow.
            </h2>
            
            <Link 
              to="/about"
              className="group flex items-center gap-4 p-2 pr-6 rounded-full glass-panel border-white/5 hover:bg-white/[0.05] hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-300 pointer-events-auto"
              aria-label="Read Founder's Vision"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 relative group-hover:scale-105 transition-transform duration-300">
                <img 
                  src="/sattvik.jpg" 
                  alt="Sattvik Soral" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors duration-300">Sattvik Soral</span>
                <span className="text-xs font-light text-gray-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Founder, Prime Digital
                </span>
              </div>
            </Link>
          </div>

          <div className="md:col-span-4 flex md:justify-end">
            <div className="flex flex-col gap-6">
              <Link
                to="/portfolio"
                className="group relative inline-flex items-center gap-4 py-4 border-b border-white/20 hover:border-white transition-colors duration-300 pointer-events-auto"
              >
                <span className="text-sm font-mono tracking-widest uppercase text-white">View Selected Work</span>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <ArrowUpRight size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

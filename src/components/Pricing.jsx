import React, { useRef, useEffect } from 'react';
import { Check, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

export default function Pricing({ expanded = false }) {
  const containerRef = useRef(null);
  const cardsRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current || !cardsRef.current) return;
    
    let mm = gsap.matchMedia();

    mm.add("all", () => {
      const cards = gsap.utils.toArray('.pricing-card', cardsRef.current);
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      });

      // Structural reveal of the cards
      tl.fromTo(cards, 
        { y: 30, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );

      // Animate contents within each card progressively
      cards.forEach((card) => {
        const price = card.querySelector('.pricing-price');
        const features = card.querySelectorAll('.pricing-feat');
        
        tl.fromTo(price,
          { opacity: 0, x: -10 },
          { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" },
          `-=${0.7}`
        );

        if (features.length > 0) {
          tl.fromTo(features,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" },
            `-=${0.5}`
          );
        }
      });
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  const plans = [
    {
      name: "Starter Package",
      price: "Starting from ₹5,000",
      desc: "Perfect for local businesses wanting to establish their first professional online footprint.",
      features: [
        "Up to 3 Responsive Pages",
        "Modern Clean UI/UX Design",
        "Lead Capture / Contact Form",
        "Basic SEO Meta Setup",
        "Mobile-First Architecture",
        "Standard Vercel Deployment",
        "1 Revision Round"
      ],
      cta: "Inquire Now",
      highlight: false
    },
    {
      name: "Growth Package",
      price: "Starting from ₹15,000",
      desc: "Recommended for clinics, agencies, and growing startups looking to scale their digital presence.",
      features: [
        "Up to 8 Custom Pages",
        "Premium Agency UI Architecture",
        "Advanced Micro-Animations",
        "High Conversion Call-To-Actions",
        "Advanced Speed & Performance Tuning",
        "Custom Forms & Basic API Hooks",
        "2 Revision Rounds"
      ],
      cta: "Start Your Project",
      highlight: true
    },
    {
      name: "Enterprise Custom",
      price: "Custom Quote",
      desc: "Best for complex requirements, web applications, and extensive custom functionalities.",
      features: [
        "Unlimited Custom Pages",
        "Tailored Feature Architectures",
        "Appointment & Booking Systems",
        "Content Management Systems",
        "Complex Third-Party Integrations",
        "Dedicated Support SLAs",
        "Unlimited Revisions During Design"
      ],
      cta: "Schedule Consultation",
      highlight: false
    }
  ];

  const faqs = [
    {
      q: "What does 'Starting from' mean?",
      a: "Every business is unique. Our base packages cover the standard requirements, but final pricing depends on the exact scope, number of pages, and specific functionalities your project requires. We provide a transparent fixed-price quote after our discovery call."
    },
    {
      q: "Do you offer ongoing maintenance?",
      a: "Yes. While our websites are built on modern, stable architectures, we offer optional monthly retainers starting at ₹2,500/mo. This covers uptime monitoring, content updates, minor design tweaks, and regular performance audits."
    },
    {
      q: "Who handles the hosting and domain?",
      a: "We deploy our websites on reliable edge networks like Vercel or Netlify for maximum speed and security. We can set this up under your own accounts so you retain full ownership. Domain registration costs are billed separately directly to the registrar."
    },
    {
      q: "What happens during the revision rounds?",
      a: "A revision round is your opportunity to request changes to the design or layout before we finalize the code. We ensure you are completely satisfied with the direction before advancing to the next phase."
    }
  ];

  return (
    <section 
      id="pricing" 
      ref={containerRef}
      className={`py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto ${expanded ? '' : 'border-t border-white/5'} relative`}
    >
      <div className="text-center max-w-2xl mx-auto mb-24 space-y-4">
        {!expanded && (
          <div className="text-indigo-400 text-sm font-semibold uppercase tracking-widest font-mono">
            05 / Pricing
          </div>
        )}
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
          Transparent Investment
        </h2>
        <p className="text-gray-400 font-light text-base md:text-lg">
          No hidden fees. We build scalable, high-performance digital assets designed to generate a return on your investment. Fast turnaround powered by AI-assisted development workflows.
        </p>
      </div>

      <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto mb-24">
        {plans.map((plan, idx) => (
          <div 
            key={idx} 
            className={`pricing-card glass-panel rounded-3xl p-8 flex flex-col justify-between transition-all duration-500 glow-card text-left relative ${
              plan.highlight 
                ? 'border-indigo-500/30 bg-[#0E1325]/80 scale-102 lg:-translate-y-2 shadow-[0_15px_40px_rgba(99,102,241,0.15)]' 
                : 'border-white/5 hover:border-white/10'
            }`}
          >
            {plan.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 shadow-md">
                Most Popular
              </span>
            )}

            <div>
              <h3 className="font-display font-bold text-xl text-white mb-2">
                {plan.name}
              </h3>
              <p className="text-xs text-gray-400 font-light mb-6">
                {plan.desc}
              </p>
              
              <div className="flex items-baseline mb-8">
                <span className="pricing-price text-2xl md:text-3xl font-display font-bold text-white">
                  {plan.price}
                </span>
              </div>

              <div className="space-y-4 border-t border-white/5 pt-6">
                {plan.features.map((feat, fidx) => (
                  <div key={fidx} className="pricing-feat flex items-start gap-3">
                    <Check size={16} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="text-xs md:text-sm text-gray-300 font-light leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
              <Link
                to="/contact"
                className={`w-full py-3 rounded-full font-semibold text-center text-sm tracking-wide transition-all duration-300 flex justify-center items-center shadow-md ${
                  plan.highlight
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white hover:from-indigo-500 hover:to-emerald-500 shadow-indigo-500/20'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {expanded && (
        <div className="max-w-4xl mx-auto mt-32">
          <h3 className="text-2xl md:text-3xl font-display font-bold text-white text-center mb-12">
            Frequently Asked Questions
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-panel p-6 border-white/5 rounded-2xl hover:bg-slate-900/40 transition-colors">
                <h4 className="text-white font-semibold mb-3 flex items-start gap-2 text-lg">
                  <span className="text-indigo-400 mt-1"><Plus size={16} /></span>
                  {faq.q}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed font-light pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {!expanded && (
        <div className="mt-16 text-center">
          <Link to="/pricing" className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold tracking-wide text-white rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
            View Pricing Details & FAQ
          </Link>
        </div>
      )}
    </section>
  );
}

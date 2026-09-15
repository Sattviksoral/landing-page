import React, { useState, useEffect, useRef } from 'react';
import { Mail, Send, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact({ expanded = false }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [validationError, setValidationError] = useState('');
  const [sent, setSent] = useState(false);
  
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) return;

    let mm = gsap.matchMedia();

    mm.add("all", () => {
      const leftContent = containerRef.current.querySelector('.contact-left-content');
      const rightForm = containerRef.current.querySelector('.contact-right-form');

      if (!leftContent || !rightForm) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      gsap.set(leftContent.children, { opacity: 0, y: 20 });
      gsap.set(rightForm, { opacity: 0, y: 20 });

      tl.to(leftContent.children, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out"
      })
      .to(rightForm, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out"
      }, "-=0.5");
    });

    return () => mm.revert();
  }, []);

  const validateForm = () => {
    if (!formData.name.trim()) return "Please enter your name or company.";
    if (!formData.email.trim()) return "Please enter your business email.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) return "Please enter a valid email address.";
    if (!formData.message.trim()) return "Please enter your project details.";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const errorMsg = validateForm();
    if (errorMsg) {
      setValidationError(errorMsg);
      return;
    }

    setValidationError('');
    
    const subject = encodeURIComponent('Prime Digital Project Inquiry');
    const body = encodeURIComponent(`Hello Sattvik,\n\nI would like to discuss a project.\n\nName:\n${formData.name}\n\nEmail:\n${formData.email}\n\nProject Details:\n${formData.message}\n\nSent from:\nPrime Digital Website`);
    
    window.location.href = `mailto:sattvik.soral@gmail.com?subject=${subject}&body=${body}`;
    
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const socialLinks = [
    {
      name: "Email",
      val: "sattvik.soral@gmail.com",
      link: "mailto:sattvik.soral@gmail.com",
      icon: <Mail className="text-indigo-400" size={20} />
    },
    {
      name: "GitHub",
      val: "SattvikSoral",
      link: "https://github.com/SattvikSoral", 
      icon: (
        <svg className="text-indigo-400" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      )
    },
    {
      name: "WhatsApp Business",
      val: "+91 9315261163",
      link: "https://wa.me/919315261163?text=Hi%20Prime%20Digital,%20I%20have%20a%20project%20inquiry.", 
      icon: (
        <svg className="text-emerald-400" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      )
    }
  ];

  return (
    <section 
      id="contact" 
      ref={containerRef}
      className={`py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto ${expanded ? '' : 'border-t border-white/5'} relative`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Side Info */}
        <div className="contact-left-content lg:col-span-5 text-left space-y-8">
          {!expanded && (
            <div className="text-indigo-400 text-sm font-semibold uppercase tracking-widest font-mono">
              06 / Contact
            </div>
          )}
          
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
            Let's build <br />
            something great.
          </h2>
          
          <p className="text-gray-400 font-light text-base md:text-lg leading-relaxed">
            Have a project in mind? Looking for an agency partner? Reach out to Prime Digital and let's discuss your requirements.
          </p>

          <div className="space-y-4 pt-4">
            {socialLinks.map((sc, idx) => (
              <a 
                key={idx}
                href={sc.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl glass-panel border-white/5 hover:border-indigo-500/20 hover:bg-slate-900/30 transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-lg bg-white/5 group-hover:bg-indigo-600/10 transition-colors">
                  {sc.icon}
                </div>
                <div className="text-left">
                  <div className="text-xs text-gray-500 font-medium tracking-wide font-mono uppercase">{sc.name}</div>
                  <div className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">{sc.val}</div>
                </div>
              </a>
            ))}
          </div>
          
          <div className="pt-4">
            <a 
              href="https://wa.me/919315261163?text=Hi%20Prime%20Digital,%20I%20have%20a%20project%20inquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 rounded-xl font-semibold tracking-wide text-white bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 transition-all duration-500 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 group"
            >
              <svg className="text-white" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              Message on WhatsApp Business
            </a>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="contact-right-form lg:col-span-7 w-full z-10">
          <div className="glass-panel border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl" />
            
            <form onSubmit={handleSubmit} className="space-y-6 text-left relative" noValidate>
              <h3 className="text-xl font-display font-bold text-white flex items-center gap-2 mb-8">
                <Sparkles size={18} className="text-indigo-400 animate-pulse" />
                Project Inquiry
              </h3>

              {sent && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <CheckCircle2 size={20} className="shrink-0 mt-0.5" />
                  <p className="text-sm font-medium leading-relaxed">
                    Opening your email app... Your message is ready to send!
                  </p>
                </div>
              )}

              {validationError && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <AlertCircle size={20} className="shrink-0 mt-0.5" />
                  <p className="text-sm font-medium leading-relaxed">
                    {validationError}
                  </p>
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 font-mono">
                  Full Name / Company
                </label>
                <input 
                  type="text" 
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Acme Corp" 
                  className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-light"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 font-mono">
                  Business Email
                </label>
                <input 
                  type="email" 
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (validationError) setValidationError('');
                  }}
                  placeholder="hello@acmecorp.com" 
                  className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-light"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 font-mono">
                  Project Details
                </label>
                <textarea 
                  id="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Describe your business goals, required timelines, or estimated budget..." 
                  className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-light resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sent}
                className="w-full py-4 rounded-xl font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-emerald-500 transition-all duration-500 shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2 group hover:scale-101 active:scale-99 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                {sent ? (
                  <>Opening Email App...</>
                ) : (
                  <>
                    Send via Email
                    <Send size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}

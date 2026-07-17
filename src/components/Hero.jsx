import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="relative min-h-[95svh] flex items-center justify-center pt-32 pb-24 overflow-hidden px-4 md:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        {/* Left Side Content */}
        <div className="lg:col-span-7 text-left flex flex-col items-start space-y-8 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-white/5 text-xs md:text-sm font-medium tracking-wide text-indigo-400">
            <Sparkles size={16} className="animate-pulse" />
            <span>Premium Digital Agency</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[1.1] md:leading-[1.05]">
            Building modern <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">
              websites
            </span> that help <br />
            businesses grow.
          </h1>

          <p className="max-w-xl text-lg md:text-xl text-gray-400 leading-relaxed font-light">
            We design and develop fast, responsive, high-converting websites for clinics, businesses, and forward-thinking startups.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
            <Link
              to="/portfolio"
              className="relative inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-emerald-500 transition-all duration-500 shadow-[0_8px_30px_rgba(99,102,241,0.3)] hover:shadow-[0_8px_35px_rgba(16,185,129,0.4)] group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                View Our Work
                <ArrowUpRight size={18} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold tracking-wide text-white glass-panel border-white/10 hover:bg-white/10 transition-all duration-300 shadow-lg"
            >
              Let's Work Together
            </Link>
          </div>
        </div>

        {/* Right Side Photo / Abstract Code Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end items-center z-10">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 group">
            {/* Ambient Back Glows */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-emerald-500 rounded-2xl opacity-20 blur-2xl group-hover:opacity-35 transition-opacity duration-700" />
            
            {/* The Picture Frame */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden glass-panel border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center p-8 text-center group-hover:border-white/20 transition-all duration-500">
              
              {/* Photo Area Container */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#181d2a] to-[#0d111d] flex flex-col items-center justify-center p-6">
                
                {/* User Portrait Placement Area */}
                <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-white/10 flex items-center justify-center bg-white/5 relative overflow-hidden group-hover:scale-102 transition-transform duration-500 shadow-inner">
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 to-emerald-600/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                  
                  {/* Real Portrait Image */}
                  <img 
                    src="/sattvik.jpg" 
                    alt="Sattvik Soral" 
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  
                  {/* Info Badge */}
                  <div className="absolute bottom-2 bg-slate-950/80 backdrop-blur-md border border-white/5 rounded-full px-3 py-1 text-[10px] text-gray-400 font-mono z-20">
                    Sattvik Soral
                  </div>
                </div>

                <div className="mt-6 text-sm text-gray-400 font-light flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Founder, Prime Digital
                </div>
              </div>

              {/* Floating Technology Badges */}
              <div className="absolute -top-4 -right-4 glass-panel border-white/10 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide text-white shadow-lg animate-float-slow">
                React
              </div>
              <div className="absolute -bottom-3 -left-4 glass-panel border-white/10 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide text-white shadow-lg animate-float-medium">
                Tailwind CSS
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

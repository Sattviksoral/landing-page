import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-indigo-500 font-mono text-sm font-semibold tracking-widest uppercase mb-4">
        Error 404
      </div>
      <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
        Page Not Found
      </h1>
      <p className="text-gray-400 max-w-md mx-auto mb-10 text-lg font-light leading-relaxed">
        The page you are looking for doesn't exist or has been moved.
      </p>
      
      <Link 
        to="/"
        className="px-8 py-4 rounded-full font-semibold tracking-wide text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-indigo-500/50 transition-all duration-300"
      >
        Return to Homepage
      </Link>
    </div>
  );
}

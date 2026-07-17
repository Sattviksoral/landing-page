import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 md:px-8 border-t border-white/5 bg-[#080B12] relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Section */}
        <div className="md:col-span-2 space-y-4">
          <Link to="/" className="inline-block text-white hover:text-indigo-400 transition-colors">
            <Logo variant="lockup" />
          </Link>
          <p className="text-sm text-gray-400 font-mono tracking-wide max-w-sm mt-2">
            We build premium, high-converting digital experiences for forward-thinking businesses.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-white font-semibold font-display tracking-wide">Quick Links</h4>
          <nav className="flex flex-col gap-2">
            <Link to="/services" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Services</Link>
            <Link to="/portfolio" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Portfolio</Link>
            <Link to="/process" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Process</Link>
            <Link to="/pricing" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Pricing</Link>
            <Link to="/about" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">About Us</Link>
          </nav>
        </div>

        {/* Contact Links */}
        <div className="space-y-4">
          <h4 className="text-white font-semibold font-display tracking-wide">Contact</h4>
          <nav className="flex flex-col gap-2">
            <a href="mailto:sattvik.soral@gmail.com" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">Email Us</a>
            <a href="https://wa.me/919315261163" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">WhatsApp</a>
            <a href="https://github.com/SattvikSoral" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-indigo-400 transition-colors">GitHub</a>
          </nav>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-500 font-mono">
          &copy; {currentYear} Prime Digital. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

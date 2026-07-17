import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

import Logo from './Logo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Process', path: '/process' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-6 px-4 md:px-8">
      <div 
        className={`mx-auto max-w-7xl rounded-full transition-all duration-500 glass-navbar px-6 md:px-8 py-3 flex items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.3)] ${
          scrolled ? 'scale-98 py-2 md:py-3 border-white/10 bg-slate-950/80 shadow-[0_12px_40px_rgba(0,0,0,0.5)]' : ''
        }`}
      >
        {/* Logo */}
        <Link 
          to="/" 
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2 group text-white group-hover:text-indigo-400 transition-colors"
        >
          <Logo variant="lockup" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:text-white ${
                  isActive ? 'text-white' : 'text-gray-400'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* CTA Let's Talk Button */}
        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold tracking-wide text-white rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-emerald-500 transition-all duration-500 ease-out shadow-[0_4px_20px_rgba(99,102,241,0.3)] hover:shadow-[0_4px_25px_rgba(16,185,129,0.4)] hover:scale-105 active:scale-95"
          >
            Let's Talk
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-gray-400 hover:text-white transition-colors p-1"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`lg:hidden fixed inset-x-4 top-24 rounded-2xl glass-panel p-6 shadow-2xl transition-all duration-300 transform origin-top ${
          mobileMenuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `py-2 text-base font-semibold tracking-wide border-b border-white/5 transition-colors ${
                  isActive ? 'text-indigo-400' : 'text-gray-300'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center py-3 mt-2 rounded-full font-semibold tracking-wide bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-emerald-500 text-white shadow-lg transition-all"
          >
            Let's Talk
          </Link>
        </nav>
      </div>
    </header>
  );
}

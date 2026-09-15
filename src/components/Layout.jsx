import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Background from './Background';
import ScrollToTop from './ScrollToTop';

export default function Layout() {
  return (
    <div className="relative min-h-screen text-gray-300 antialiased selection:bg-indigo-500/30 selection:text-white flex flex-col">
      <ScrollToTop />
      {/* Persisting Ambient Animated Canvas / Background */}
      <Background />
      
      {/* Navigation Bar */}
      <Navbar />
      
      {/* Page Content */}
      <main className="w-full flex-grow relative z-10">
        <Outlet />
      </main>
      
      {/* Footer Section */}
      <Footer />
    </div>
  );
}

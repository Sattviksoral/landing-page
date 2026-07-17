import React, { useEffect } from 'react';
import Projects from '../components/Projects';

export default function PortfolioPage() {
  useEffect(() => {
    document.title = 'Portfolio - Prime Digital';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Explore our premium portfolio of high-converting websites and digital experiences built by Prime Digital.');
    }
  }, []);

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <Projects expanded={true} />
    </div>
  );
}

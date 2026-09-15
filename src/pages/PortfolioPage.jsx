import React, { useEffect } from 'react';
import Projects from '../components/Projects';
import Process from '../components/Process';

export default function PortfolioPage() {
  useEffect(() => {
    document.title = 'Portfolio & Process - Prime Digital';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Explore our premium portfolio of high-converting websites and see how Prime Digital builds scalable digital experiences.');
    }
  }, []);

  return (
    <div className="w-full">
      <div className="pt-32 pb-0 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <h1 className="sr-only">Portfolio & Process</h1>
      </div>
      <Projects expanded={true} horizontal={true} />
      <Process expanded={true} />
    </div>
  );
}

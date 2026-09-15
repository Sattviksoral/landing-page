import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import WhyMe from '../components/WhyMe';
import Projects from '../components/Projects';

export default function Home() {
  useEffect(() => {
    document.title = 'Prime Digital - Premium Digital Agency';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Prime Digital builds high-converting, premium websites for modern businesses. Elevate your brand with our expert web development and design services.');
    }
  }, []);

  return (
    <div className="flex flex-col w-full">
      <Hero />
      <WhyMe />
      <Projects limit={2} />
    </div>
  );
}

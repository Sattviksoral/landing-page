import React, { useEffect } from 'react';
import Services from '../components/Services';

export default function ServicesPage() {
  useEffect(() => {
    document.title = 'Services - Prime Digital';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Discover our premium web development services tailored for businesses, clinics, and startups. We deliver outcomes, not just websites.');
    }
  }, []);

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <Services expanded={true} />
    </div>
  );
}

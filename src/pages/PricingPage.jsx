import React, { useEffect } from 'react';
import Pricing from '../components/Pricing';

export default function PricingPage() {
  useEffect(() => {
    document.title = 'Pricing - Prime Digital';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Transparent pricing for premium web development services. Find a package that scales with your business needs at Prime Digital.');
    }
  }, []);

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <Pricing expanded={true} />
    </div>
  );
}

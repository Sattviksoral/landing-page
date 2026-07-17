import React, { useEffect } from 'react';
import Process from '../components/Process';

export default function ProcessPage() {
  useEffect(() => {
    document.title = 'Our Process - Prime Digital';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Learn how Prime Digital works. From discovery and strategy to design and deployment, our process ensures a premium outcome for your business.');
    }
  }, []);

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <Process expanded={true} />
    </div>
  );
}

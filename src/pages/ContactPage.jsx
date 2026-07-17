import React, { useEffect } from 'react';
import Contact from '../components/Contact';

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact - Prime Digital';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Get in touch with Prime Digital to discuss your next web project. Let\'s build something extraordinary together.');
    }
  }, []);

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <Contact expanded={true} />
    </div>
  );
}

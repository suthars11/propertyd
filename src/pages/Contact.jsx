import React from 'react';
import ContactHeroSection from '../components/contacts/ContactHeroSection';
import ContactFAQSection from '../components/contacts/ContactFAQSection';
import ContactFormSection from '../components/contacts/ContactFormSection';
// import GoogleMap from '../components/contact/GoogleMap'; 
import GoogleMap from "../components/contacts/GoogleMap"; // Adjust the path as necessary

const Contact = () => {
  return (
    <>
        <ContactHeroSection />
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2">
            <ContactFAQSection />
          </div>
          <div className="lg:w-1/2">
            <ContactFormSection />
          </div>
        </div>
      </div>
      <GoogleMap />

    </>
  );
};

export default Contact;
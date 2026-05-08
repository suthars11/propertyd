import React from 'react';

const GoogleMap = () => {
  const mapSrc = "https://maps.google.com/maps?q=PROPESSENCE%20REALTY%20PVT.%20LTD.,%20Noida&t=m&z=13&output=embed";
  
  return (
    <section className="w-full py-8 md:py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <p className="text-[#cda136] font-semibold text-sm uppercase tracking-wide mb-2">
            OUR LOCATION
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Find Us Here
          </h2>
        </div>
        <div className="rounded-xl overflow-hidden shadow-lg h-[400px] md:h-[450px] w-full">
          <iframe 
            title="Propessence Office Location"
            src={mapSrc}
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default GoogleMap;
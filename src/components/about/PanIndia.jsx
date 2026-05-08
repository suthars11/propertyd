import React from "react";

const PanIndia = () => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-[40px]">
      <div className="w-full md:w-1/2">
        <div className="text-left">
          <img
            loading="lazy"
            width={450}
            height={400}
            src="https://propessence.in/wp-content/uploads/2026/02/loan-mortgage-payment-property-concept-scaled-450x400.jpg"
            className="attachment-450x400 size-450x400 w-full h-auto object-cover"
            alt="Network"
          />
        </div>
      </div>
      <div className="w-full md:w-1/2">
        <div className="mb-2.5">
          <div className="border-b-2 border-gray-200">
            <h4 className="text-2xl md:text-4xl font-bold text-gray-900 pb-2.5 mb-0 border-b-2 border-gray-900 inline-block">
              Pan India Network &amp; Strategic Associations
            </h4>
          </div>
        </div>
        <div className="text-left space-y-4 text-base mt-4">
          <p>
            Propessence Realty Pvt. Ltd. operates across India — North to
            South, East to West — collaborating with reputed developers
            nationwide.
            <br />
            Our strong developer relationships ensure:
            <br />• Early access to premium projects
            <br />• Competitive pricing advantages
            <br />• Verified documentation
            <br />• Transparent processes <br />
            We are also closely associated with{" "}
            <strong>Atulyam Infratech Pvt. Ltd.</strong>
            , strengthening our advisory ecosystem and expanding access to
            strategic markets. These partnerships allow us to deliver wider
            project access, stronger negotiation power, and complete
            end-to-end support for our clients.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PanIndia;
import React from "react";

const OurPhilosophy = () => {
  return (
    <>
     <div className="flex flex-col md:flex-row items-center gap-5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-[40px]">
        <div className="w-full md:w-1/2">
          <div className="text-left">
           <img
  loading="lazy"
  src="https://propessence.in/wp-content/uploads/2026/02/iStock-899471458-e1770889793155-450x400.jpg"
  className="w-[300px] md:w-[450px] h-auto object-cover mx-auto"
  alt="Philosophy"
/>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <div className="mb-2.5">
            <div className="border-b-2 border-gray-200">
                <h4 className="text-2xl md:text-[36px] font-medium text-[#242424] pb-2.5 mb-0 border-b-2 border-gold inline-block">
              Our Philosophy
              </h4>
            </div>
          </div>
          <div className="text-left space-y-4 text-base mt-4">
            <p>
              <em>At Propessence, real estate is not just about transactions.</em>
            </p>
            <p>It is about:</p>
            <p>
              • Building appreciating assets
              <br />
              • Securing financial futures
              <br />
              • Creating generational wealth
              <br />
              • Making informed and confident decisions
            </p>
            <p>
              We believe the right property, at the right time, at the right
              entry point — makes all the difference.
            </p>
            <p>
              That is why we follow a strategic investment-first approach rather
              than a sales-driven model.
            </p>
          </div>
        </div>
      </div>
      <Divider />
    </>
  );
};

// Internal Divider component
const Divider = () => {
  return (
    <div className="flex flex-col max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-[30px]">
      <hr className="w-full border-t border-black my-[15px]" />
    </div>
  );
};

export default OurPhilosophy;
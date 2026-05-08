import React from "react";

const Ourtrength = () => {
  return (
    <>
      <div className="hidden md:flex flex-row-reverse items-center gap-5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-[40px]">
        <div className="w-full md:w-1/2">
          <div className="text-right">
            <img
              loading="lazy"
              width={300}
              height={300}
              src="https://propessence.in/wp-content/uploads/2026/02/istockphoto-1409298953-612x612-1-450x400.jpg"
              className="attachment-450x400 size-450x400 w-full h-auto object-cover"
              alt="Core Strength"
            />
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <div className="mb-2.5 text-right">
            <div className="border-b-2 border-gray-200">
                 <h4 className="text-2xl md:text-[36px] font-medium text-[#242424] pb-2.5 mb-0 border-b-2 border-gold inline-block">
                Our Core Strength – Pre-Launch Investment Expertise
              </h4>

            </div>
          </div>
          <div className="text-right space-y-4 text-base mt-4">
            <p>
              True wealth in real estate is created at the entry stage. <br />
              We specialize in identifying high-potential pre-launch
              opportunities across India, offering our clients:
            </p>
            <p>
              ✔ Lowest entry pricing
              <br />
              ✔ Maximum appreciation potential
              <br />
              ✔ Priority unit selection
              <br />
              ✔ Smart exit strategy planning
            </p>
            <p>
              Our investment philosophy is simple:
              <strong> Enter Early. Grow Smartly. Exit Profitably.</strong>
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

export default Ourtrength;
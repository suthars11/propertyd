import React from "react";
import { FaPhone } from "react-icons/fa6";
const Propessence = () => {
  return (
    <section className=" py-2 px-6 lg:px-10">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT IMAGE */}
        <div className="relative w-full">

          {/* Yellow Background Card */}
          <div className="absolute left-0 bottom-0 w-[92%] h-[470px] bg-yellow-600 rounded-2xl"></div>

          {/* Image Container */}
          <div className="relative  mb-6 border-2 border-yellow-600 rounded-2xl overflow-hidden">
            <img
              src="https://propessence.in/wp-content/uploads/2026/02/istockphoto-1409298953-612x612-1.jpg"
              alt="property"
              className="w-full h-[420px] object-cover"
            />
          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col gap-3">

          <span className="bg-gray-200 text-gray-700 text-sm px-4 py-1 rounded-md w-fit">
            Where Luxury Meets Investment
          </span>

          <h2 className="text-[54px] leading-[64px] font-serif text-gray-800">
            PROPESSENCE <br />
            REALTY PVT. LTD.
          </h2>

          <h3 className="text-2xl text-gray-700">
            Build Assets. Create Wealth. Secure Generations.
          </h3>

          <p className="text-gray-500 text-lg leading-relaxed">
            Propessence Realty Pvt. Ltd. is a Pan-India real estate investment
            advisory firm specializing in premium residential, commercial,
            plotted developments, and high-potential pre-launch opportunities.
            <br />
            We don’t just sell property — we build wealth.
          </p>

          {/* Buttons */}
          <div className="flex gap-5 pt-2">

            <button className="bg-yellow-600 text-white px-8 py-3 rounded-lg font-medium">
              » READ MORE
            </button>

            <button className="border border-yellow-600 text-yellow-600 px-8 py-3 rounded-lg font-medium flex items-center gap-2">
          <span><FaPhone /></span>
          CONTACT US
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Propessence;
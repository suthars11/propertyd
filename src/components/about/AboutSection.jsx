import React from "react";

const AboutSection = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row items-center gap-5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-[40px]">
        <div className="mb-0 w-full">
          <div className="mb-2.5">
            <div className="border-b-2 border-gray-200">
              <h4 className="text-2xl md:text-[36px] font-medium text-[#242424] pb-2.5 mb-0 border-b-2 border-gold inline-block">
                About Us - Propessence Realty Pvt. Ltd.
              </h4>
            </div>
          </div>
        </div>
        <div className="w-full">
          <div className="text-left space-y-4 text-base">
            <h4 className="text-lg font-medium text-[#242424] mb-5">
              Building Assets. Creating Legacy.
            </h4>
            <p>
              Propessence Realty Pvt. Ltd. was founded with a clear and powerful
              purpose — to guide investors toward smarter real estate decisions
              that create long-term wealth.
            </p>
            <p>
              Our journey began in 2015 as a dedicated real estate advisory
              initiative driven by research, integrity, and strategic thinking.
              In 2023, this growing vision evolved into a brand — Propessence
              Realty Pvt. Ltd. And in 2024, the company was officially
              registered, marking a new chapter of structured growth,
              professionalism, and transparency.
            </p>
            <p>
              From humble beginnings to a strong Pan-India presence, we have
              built our foundation on trust, intelligence, and results.
            </p>
          </div>
        </div>
      </div>
      <Divider />
    </>
  );
};


const Divider = () => {
  return (
    <div className="flex flex-col max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-[30px]">
      <hr className="w-full border-t border-black my-[15px]" />
    </div>
  );
};

export default AboutSection;
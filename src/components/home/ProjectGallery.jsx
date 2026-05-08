import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";

const services = [
  {
    url: "https://propessence.in/wp-content/uploads/2026/02/istockphoto-1409298953-612x612-1.jpg",
  },
  {
    url: "https://propessence.in/wp-content/uploads/2026/02/istockphoto-1409298953-612x612-1.jpg",
  },
  {
    url: "https://propessence.in/wp-content/uploads/2026/02/istockphoto-1409298953-612x612-1.jpg",
  },
  {
    url: "https://propessence.in/wp-content/uploads/2026/02/StockImage_Aerial_view_of_a_residential_real_estate_beside_a_green_field.jpg",
  },
  {
    url: "https://propessence.in/wp-content/uploads/2026/02/iStock-899471458-e1770889793155.jpg",
  },
  {
    url: "https://propessence.in/wp-content/uploads/2026/02/istockphoto-1409298953-612x612-1.jpg",
  },
];

const Projectgallery = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col items-center gap-10 py-7">

      {/* heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center capitalize">
        project <span className="text-yellow-600">gallery</span>
      </h2>

      {/* slider */}
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        loop={true}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        className="w-full custom-swiper"
      >
        {services.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="h-[250px] w-full rounded-lg overflow-hidden shadow-lg">
              <img
                src={item.url}
                alt={`Project ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* button */}

      <Link to ="/our-projects" >
        <div className="text-base font-semibold text-white bg-yellow-600 cursor-pointer py-3 px-7 rounded-md">
        View more Projects
      </div>
      </Link>
    

    </section>
  );
};

export default Projectgallery;
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";


const StarRating = () => (
  <div className="flex justify-center text-amber-400">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ))}
  </div>
);


const TestimonialCard = ({ name, role, text, avatar }) => (
  <div className="bg-white rounded-xl p-6 shadow text-center">
    <img
      src={avatar}
      alt={name}
      className="w-20 h-20 mx-auto rounded-full mb-4"
    />

    <StarRating />

    <p className="text-gray-600 mt-3 text-sm">{text}</p>

    <h4 className="mt-4 font-semibold">{name}</h4>
    <span className="text-sm text-gray-500">{role}</span>
  </div>
);

const TestimonialsCarousel = () => {
  const testimonials = [
    {
      name: "Rajesh Mehra",
      role: "Real Estate Investor",
      text: "Propessence helped me invest at right time...",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Neha Sharma",
      role: "First-Time Homebuyer",
      text: "Very smooth and transparent process...",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      name: "Amit Verma",
      role: "Commercial Investor",
      text: "Great ROI insights and support...",
      avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    },
  ];

  return (
    <div className="max-w-[800px] mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">
        Recent Reviews
      </h2>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <TestimonialCard {...item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialsCarousel;
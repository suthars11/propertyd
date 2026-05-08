import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import {
  FiRepeat,
  FiEye,
  FiHeart
} from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const PropertyCard = () => {
  const property = [
    {
      id: 1,
      title: "Ghaziabad – Vijay Nagar 1",
      category: "Property",
      price: "₹180,000.00",
      originalPrice: "₹250,000.00",
      discount: 28,
      image:
        "https://propessence.in/wp-content/uploads/2026/02/StockImage_Aerial_view_of_a_residential_real_estate_beside_a_green_field-400x400.jpg",
      link: "#",
      buttonText: "Enquire Now",
    },
    {
      id: 2,
      title: "Greater Noida – Haibatpur",
      category: "Property",
      price: "₹180,000.00",
      originalPrice: "₹250,000.00",
      discount: 28,
      image:
        "https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-scaled-400x400.jpg",
      link: "#",
      buttonText: "Enquire Now",
    },
    {
      id: 3,
      title: "Greater Noida – Haibatpur 2",
      category: "Property",
      price: "₹180,000.00",
      originalPrice: "₹250,000.00",
      discount: 28,
      image:
        "https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-scaled-400x400.jpg",
      link: "#",
      buttonText: "Enquire Now",
    },
    {
      id: 4,
      title: "IRISH PLATINUM",
      category: "Property",
      price: "On Request",
      image:
        "https://propessence.in/wp-content/uploads/2026/02/5-3-400x400.png",
      link: "#",
      buttonText: "Read more",
    },
     {
      id: 5,
      title: "IRISH PLATINUM",
      category: "Property",
      price: "On Request",
      image:
        "https://propessence.in/wp-content/uploads/2026/02/5-3-400x400.png",
      link: "#",
      buttonText: "Read more",
    },
     {
      id: 6,
      title: "IRISH PLATINUM",
      category: "Property",
      price: "On Request",
      image:
        "https://propessence.in/wp-content/uploads/2026/02/5-3-400x400.png",
      link: "#",
      buttonText: "Read more",
    },
  ];

  return (
    <div className="px-4 py-10 mb-10">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {property.map((item) => (
          <SwiperSlide key={item.id}>
            <Card item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

const Card = ({ item }) => {
  return (
    <div className="wd-product group relative mb-10  rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
      
      {/* IMAGE */}
      <div className="product-element-top relative overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Discount */}
        {item.discount && (
          <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10">
            -{item.discount}%
          </span>
        )}

        
        <div className="wd-buttons wd-pos-r-t absolute top-3 right-3 flex flex-col bg-white shadow-md rounded-full overflow-hidden opacity-0 translate-x-5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          
          <a className="group/icon relative w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-yellow-500 hover:text-white">
            <FiRepeat size={16} />
            <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/icon:opacity-100">
              Compare
            </span>
          </a>

          <a className="group/icon relative w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-yellow-500 hover:text-white">
            <FiEye size={16} />
            <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/icon:opacity-100">
              Quick View
            </span>
          </a>

          <a className="group/icon relative w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-yellow-500 hover:text-white">
            <FiHeart size={16} />
            <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/icon:opacity-100">
              Wishlist
            </span>
          </a>

        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition"></div>
      </div>

      {/* CONTENT */}
      <div className="p-5 text-center">
        <span className="text-yellow-600 text-xs font-semibold uppercase">
          {item.category}
        </span>

        <h3 className="text-lg font-bold mt-1 mb-2 hover:text-yellow-600 transition">
          {item.title}
        </h3>

        <div>
          {item.originalPrice && (
            <span className="text-gray-400 line-through text-sm mr-2">
              {item.originalPrice}
            </span>
          )}
          <span className="text-yellow-600 font-bold text-lg">
            {item.price}
          </span>
        </div>

        <button className="mt-4 w-full border border-yellow-600 text-yellow-600 py-2 rounded hover:bg-yellow-600 hover:text-white">
          {item.buttonText}
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;
import React, { useState, useEffect } from "react";

const HeroCarousel = ({ banners }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transition, setTransition] = useState(true);

  const slides = [...banners, banners[0]];


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    if (currentIndex === banners.length) {
      setTimeout(() => {
        setTransition(false);
        setCurrentIndex(0);


        setTimeout(() => {
          setTransition(true);
        }, 50);

      }, 700);
    }
  }, [currentIndex, banners.length]);

  return (
    <div className="relative w-full overflow-hidden cursor-pointer">
      <div className="relative w-full h-[94vh] md:h-[94vh] mb-10 overflow-hidden">

        {/* Slider */}
        <div
          className="flex h-full"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            transition: transition ? "transform 0.7s ease-in-out" : "none",
          }}
        >
          {slides.map((slide, idx) => (
            <div key={idx} className="w-full h-full flex-shrink-0 relative group">

              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-4 max-w-3xl">

                  <span className="inline-block px-4 py-1 bg-[#f1f1f1] text-[#333] text-sm font-medium mb-4">
                    {slide.subtitle}
                  </span>

                  <h1 className="text-4xl md:text-2xl lg:text-4xl font-bold mb-4">
                    {slide.title}
                  </h1>

                  <p className="text-base md:text-lg text-gray-100 mb-8">
                    {slide.description}
                  </p>

                  <a
                    href="tel:+919625968399"
                    className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 px-8 py-2 rounded-md transition-all duration-300 hover:scale-105 text-white"
                  >
                    {slide.button}

                    <svg
                      viewBox="0 0 448 512"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 fill-current"
                    >
                      <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34zm192-34l-136-136c-9.4-9.4-24.6-9.4-33.9 0l-22.6 22.6c-9.4 9.4-9.4 24.6 0 33.9l96.4 96.4-96.4 96.4c-9.4 9.4-9.4 24.6 0 33.9l22.6 22.6c9.4 9.4 24.6 9.4 33.9 0l136-136c9.4-9.2 9.4-24.4 0-33.8z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-20">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              // Only forward (no reverse slide)
              if (idx <= currentIndex % banners.length) {
                setCurrentIndex((prev) => prev + 1);
              } else {
                setCurrentIndex(idx);
              }
            }}
            className={`transition-all duration-300 rounded-full ${idx === currentIndex % banners.length
                ? "bg-gold w-8 h-3"
                : "bg-white/60 w-3 h-3"
              }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
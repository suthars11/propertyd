import React from "react";
import { Share2, MessageCircle } from "lucide-react";

const Latestblog = () => {
  const blogs = [
    {
      url: "https://propessence.in/wp-content/uploads/2026/02/5-scaled.png",
      date: "Blog / 13 Feb 2026",
      title: "5 Mistakes First-Time Property Investors Must Avoid",
      para: "Entering real estate without proper guidance can lead to costly errors.",
    },
    {
      url: "https://propessence.in/wp-content/uploads/2026/02/5-scaled.png",
      date: "Blog / 13 Feb 2026",
      title: "The Importance of Exit Strategy in Real Estate Investment",
      para: "Most investors focus only on buying. Smart investors plan their exit at the time of entry.",
    },
    {
      url: "https://propessence.in/wp-content/uploads/2026/02/5-scaled.png",
      date: "Blog / 13 Feb 2026",
      title: "Why Luxury Real Estate Is a Strong Long-Term Asset",
      para: "Luxury real estate is not just about lifestyle — it is about asset positioning.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-7">

      {/* heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          Our Latest <span className="text-yellow-600">Blogs</span>
        </h2>

        <div className="w-16 h-1 bg-yellow-600 mx-auto mt-4"></div>
      </div>

      {/* blog cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {blogs.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >

            {/* image */}
            <div className="relative">
              <img
                src={item.url}
                alt=""
                className="h-[240px] w-full object-cover"
              />

              {/* overlay */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-sm">

                <div className="flex items-center gap-2">
                  <img
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt=""
                    className="w-7 h-7 rounded-full"
                  />
                  <span>Debox12345</span>
                </div>

                <div className="flex items-center gap-3">
                  <Share2 size={18} />

                  <div className="flex  relative items-center gap-1">
                    <MessageCircle size={18} />
                    <span className="bg-yellow-600 absolute  -mt-4 left-2 text-white text-xs px-1 rounded">
                      0
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* content */}
            <div className="p-6 space-y-4">

              <p className="text-sm text-gray-500">{item.date}</p>

              <h3 className="text-xl font-semibold leading-snug">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm">
                {item.para}
              </p>

              <button className="text-yellow-600 font-semibold uppercase text-sm hover:underline">
                Continue Reading
              </button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Latestblog;
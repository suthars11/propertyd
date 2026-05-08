import React from 'react'

const services = [
    {
        url: "https://propessence.in/wp-content/uploads/2026/02/iStock-899471458-e1770889793155-400x250.jpg",
        title: "Residential advisory",
       description: `We guide clients in acquiring premium residential properties, including luxury apartments, villas, gated communities, integrated townships, and ready-to-move homes.

Our expert advisory covers detailed location analysis, developer background verification, pricing comparison, and personalized inventory selection.

From booking to possession, we ensure a seamless and transparent experience, making your home-buying journey structured, secure, and truly rewarding.`,
        btn: "enquiry now"
    },


    {
        url: "https://propessence.in/wp-content/uploads/2026/02/loan-mortgage-payment-property-concept-scaled-400x250.jpg",
        title: "commercial investment solutions",
       description: `We guide clients in acquiring premium residential properties, including luxury apartments, villas, gated communities, integrated townships, and ready-to-move homes.

Our expert advisory covers detailed location analysis, developer background verification, pricing comparison, and personalized inventory selection.

From booking to possession, we ensure a seamless and transparent experience, making your home-buying journey structured, secure, and truly rewarding.`,
        btn: "enquiry now"
 
    },
    {
        url: "https://propessence.in/wp-content/uploads/2026/02/benefits-of-investing-in-a-pre-launch-residential-project-1025-s1-400x250.jpg",
        title: "pre launch investment opportunity",
      description: `We guide clients in acquiring premium residential properties, including luxury apartments, villas, gated communities, integrated townships, and ready-to-move homes.,
      

Our expert advisory covers detailed location analysis, developer background verification, pricing comparison, and personalized inventory selection.

From booking to possession, we ensure a seamless and transparent experience, making your home-buying journey structured, secure, and truly rewarding.`,
        btn: "enquiry now"
    },
    {
        url: "https://propessence.in/wp-content/uploads/2026/02/StockImage_Aerial_view_of_a_residential_real_estate_beside_a_green_field-400x250.jpg",
        title: "plotted development advisory",
        description: `We guide clients in acquiring premium residential properties, including luxury apartments, villas, gated communities, integrated townships, and ready-to-move homes.

Our expert advisory covers detailed location analysis, developer background verification, pricing comparison, and personalized inventory selection.

From booking to possession, we ensure a seamless and transparent experience, making your home-buying journey structured, secure, and truly rewarding.`,
        btn: "enquiry now"
    },
    {
        url: "https://propessence.in/wp-content/uploads/2026/02/Second-home-min-400x250.png",
        title: "second home & holiday investment",
      description: `We guide clients in acquiring premium residential properties, including luxury apartments, villas, gated communities, integrated townships, and ready-to-move homes.

Our expert advisory covers detailed location analysis, developer background verification, pricing comparison, and personalized inventory selection.

From booking to possession, we ensure a seamless and transparent experience, making your home-buying journey structured, secure, and truly rewarding.`,
        btn: "enquiry now"
    },
    {
        url: "https://propessence.in/wp-content/uploads/2026/02/close-up-earth-globe-scaled-400x250.jpg",
        title: "pan-india developer network access",
       description: `We guide clients in acquiring premium residential properties, including luxury apartments, villas, gated communities, integrated townships, and ready-to-move homes.

Our expert advisory covers detailed location analysis, developer background verification, pricing comparison, and personalized inventory selection.

From booking to possession, we ensure a seamless and transparent experience, making your home-buying journey structured, secure, and truly rewarding.`,
        btn: "enquiry now"
    }
];

const ServiceSection = () => {
    return (

        <section className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col items-center justify-center gap-10 py-7'>

            {/* heading */}
            <div className='flex flex-col gap-5 items-center text-center'>
                <h2 className='bg-yellow-600 text-[15px] text-white px-2 py-1 rounded-md'>
                    PROPESSENCE REALTY PVT. LTD.
                </h2>

                <h3 className='font-bold text-3xl md:text-5xl capitalize'>
                    our services
                </h3>

                <p className='text-gray-500 max-w-3xl'>
                    At Propessence Realty Pvt. Ltd., we provide research-driven, investment-focused real estate advisory designed to help clients build long-term wealth through smart property decisions. Our approach is not transactional — it is strategic, transparent, and result-oriented.
                </p>
            </div>


            {/* cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">

                {services.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-start p-4 bg-white rounded-lg shadow-xl"
                    >

                        {/* image padding wrapper */}
                        <div className="p-2 w-full">
                            <img
                                src={item.url}
                                alt={item.title}
                                className="h-[240px] w-full object-cover rounded-lg"
                            />
                        </div>

                        <h4 className="font-semibold mt-3 capitalize text-lg">
                            {item.title}
                        </h4>

                        <p className="text-gray-500 mt-2 text-start">
                            {item.description}
                        </p>

                        <button className="mt-3 bg-yellow-600 text-white w-full py-2 rounded-md capitalize font-semibold hover:bg-yellow-700 transition">
                            {item.btn}
                        </button>

                    </div>
                ))}

            </div>

            {/* bottom button */}
            <div>
                <button className='bg-yellow-600 text-white px-10 py-2 rounded-md capitalize'>
                    view all services
                </button>
            </div>

        </section>

    )
}

export default ServiceSection;
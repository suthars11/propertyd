import React from 'react'

const services = [
{
url:"https://propessence.in/wp-content/uploads/2026/02/iStock-899471458-e1770889793155-400x250.jpg",
title:"Residential advisory",
description:"Our advisory includes detailed location analysis, developer background verification, pricing comparison, and inventory selection guidance.",
btn:"enquiry now"
},
{
url:"https://propessence.in/wp-content/uploads/2026/02/loan-mortgage-payment-property-concept-scaled-400x250.jpg",
title:"commercial investment solutions",
description:"We assist investors in acquiring office spaces, high-street retail units, SCO plots, and income-generating commercial assets across high-demand locations.",
btn:"enquiry now"
},
{
url:"https://propessence.in/wp-content/uploads/2026/02/benefits-of-investing-in-a-pre-launch-residential-project-1025-s1-400x250.jpg",
title:"pre launch investment opportunity",
description:"We assist investors in acquiring office spaces, high-street retail units, SCO plots, and income-generating commercial assets across high-demand locations",
btn:"enquiry now"
},
{
url:"https://propessence.in/wp-content/uploads/2026/02/StockImage_Aerial_view_of_a_residential_real_estate_beside_a_green_field-400x250.jpg",
title:"plotted development advisory",
description:"We assist investors in acquiring office spaces, high-street retail units, SCO plots, and income-generating commercial assets across high-demand locations",
btn:"enquiry now"
},
{
url:"https://propessence.in/wp-content/uploads/2026/02/Second-home-min-400x250.png",
title:"second home & holiday investment",
description:"We assist investors in acquiring office spaces, high-street retail units, SCO plots, and income-generating commercial assets across high-demand locations",
btn:"enquiry now"
},
{
url:"https://propessence.in/wp-content/uploads/2026/02/close-up-earth-globe-scaled-400x250.jpg",
title:"pan-india developer network access",
description:"We assist investors in acquiring office spaces, high-street retail units, SCO plots, and income-generating commercial assets across high-demand locations",
btn:"enquiry now"
}
];

const ServiceCard = () => {
return (

<section className='max-w-7xl mx-auto px-6 md:px-8 flex flex-col items-center justify-center gap-10 py-7'>

{/* heading */}
<div className='flex flex-col gap-5 items-center text-center'>
<h2 className='bg-yellow-600 text-[15px] text-white px-2 py-1 rounded-md'>
Strategic Real Estate Solutions Across India
</h2>

<h3 className='font-bold text-3xl md:text-5xl capitalize'>
our <span className='text-yellow-600 underline underline-offset-8'>services</span>
</h3>

<p className='text-gray-500 max-w-3xl'>
At Propessence Realty Pvt. Ltd., we provide research-driven, investment-focused real estate advisory designed to help clients build long-term wealth through smart property decisions.
</p>
</div>


{/* cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">

{services.map((item,index)=>(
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

export default ServiceCard
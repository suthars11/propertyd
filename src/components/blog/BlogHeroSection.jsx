import React from 'react'

const BlogHeroSection = () => {
  return (
    <div>
      <section className="relative w-full overflow-hidden">
       
        <div className="relative h-[50vh] md:h-[58vh] w-full">
                <img 
            src="https://propessence.in/wp-content/uploads/2026/02/1_0002_Residential-A-1.jpg"
            alt="Luxury real estate" 
            className="absolute inset-0 w-full h-full object-cover"
          />

       
               <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-white text-3xl md:text-5xl font-bold">
              Blog
            </h1>
          </div>

        </div>

      </section>
    </div>
  )
}

export default BlogHeroSection
import React from 'react'
import Home from '../../pages/Home'

const JourneySection = () => {
    return (
        <section className="relative w-full bg-gold">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap -mx-4">


                    <div className="w-full lg:w-1/2 px-4">
                        <div className="p-4">

                            <div className="text-center lg:text-center py-10">
                                <h2 className="text-3xl md:text-3xl lg:text-3xl font-normal text-white mb-4">
                                    Start Your Wealth Creation Journey Today
                                </h2>


                                <div className="text-white text-lg md:text-lg mb-8  max-w-2xl mx-auto lg:mx-0">
                                    <p>
                                        The right investment at the right time can transform your financial future.
                                        Let our experts help you identify high-potential real estate opportunities
                                        tailored to your goals.
                                    </p>
                                </div>


                                <div className="text-center lg:text-center left-8">
                                    <a
                                        href="tel:+919625968399"
                                        className="inline-flex  items-center justify-center gap-3 bg-white text-gray-800 font-semibold py-3 px-4 rounded-md transition-all duration-300 shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)] hover:opacity-80 hover:shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)] active:translate-y-px active:shadow-none"
                                    >
                                        <span className="">Contact Us</span>
                                        <span className="wd-btn-icon">
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="w-full lg:w-1/2 px-4 mt-8 lg:mt-0">
                        <div className="p-4">
                            <div className="text-center">
                                <img
                                    loading="lazy"
                                    width="384"
                                    height="254"
                                    src="https://propessence.in/wp-content/uploads/2026/02/If_You_Are_Enroll.webp"
                                    className="inline-block max-w-full h-auto"
                                    alt="Enroll Now"
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default JourneySection
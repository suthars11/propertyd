import React, { useState } from 'react';

const ContactMapSection = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: '', message: '' });

    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setStatus({ type: 'success', message: 'Thank you! Your message has been sent.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsLoading(false);

      // Clear success message after 5 seconds
      setTimeout(() => {
        setStatus({ type: '', message: '' });
      }, 5000);
    }, 1000);
  };

  return (
    <div className="relative w-full  overflow-hidden py-10 px-4 md:px-6 lg:px-8">
      {/* Shape Divider Top - Tilt Effect */}
    {/* Shape Divider Top - Elementor Style */}
<div className="absolute top-0 left-0  bg-[#f9f9f9] w-full overflow-hidden leading-[0] pointer-events-none z-0 h-[180px]">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1000 100"
    preserveAspectRatio="none"
    className="block relative w-[calc(100%+1.3px)] h-full left-1/2"
    style={{ transform: "translateX(-50%) rotateY(180deg)" }}
  >
    <path
      d="M0,6V0h1000v100L0,6z"
      className="fill-white"
    />
  </svg>
</div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Flex Container: Column-reverse on mobile, row on large screens */}
        <div className="flex flex-col-reverse lg:flex-row lg:items-center gap-8 lg:gap-10">
          
          {/* Left Column - Contact Form */}
          <div className="w-full lg:w-1/2 mt-8 lg:mt-9">
            {/* Title Section */}
            <div className="mb-6 text-left">
              <div className="font-['Great_Vibes',cursive] text-2xl md:text-3xl lg:text-[30px] text-amber-600 mb-2">
                Contact Us
              </div>
              <h4 className="text-2xl md:text-3xl lg:text-[35px] font-bold text-gray-800">
                How Find Us
              </h4>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Your name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full h-11 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Your email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full h-11 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                  placeholder="Your email"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full h-11 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                  placeholder="Subject"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Your message (optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition resize-vertical"
                  placeholder="Your message"
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="relative inline-flex items-center justify-center min-h-[42px] px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold uppercase text-sm rounded-md transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
              </div>

              {/* Status Message */}
              {status.message && (
                <div className={`mt-4 p-3 rounded-md text-sm ${
                  status.type === 'success' 
                    ? 'bg-green-100 text-green-700 border border-green-200' 
                    : 'bg-red-100 text-red-700 border border-red-200'
                }`}>
                  {status.message}
                </div>
              )}
            </form>
          </div>

          {/* Right Column - Google Maps */}
          <div className="w-full lg:w-1/2">
            <div className="relative w-full overflow-hidden rounded-lg shadow-md">
              <iframe
                title="PROPESSENCE REALTY PVT. LTD."
                src="https://maps.google.com/maps?q=PROPESSENCE%20REALTY%20PVT.%20LTD.&t=m&z=12&output=embed&iwloc=near"
                className="w-full h-[400px] md:h-[500px] lg:h-[780px] border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactMapSection;
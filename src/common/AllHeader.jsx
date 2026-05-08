import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';

const AllHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/', key: 'home' },
    { name: 'About us', path: '/about-us-3', key: 'about' },
    { name: 'Our Services', path: '/services', key: 'services' },
    { name: 'Our Projects', path: '/our-projects', key: 'projects' },
    { name: 'Blog', path: '/blog', key: 'blog' },
    { name: 'Contact us', path: '/contact-us', key: 'contact' }
  ];

  const SocialIcons = ({ colorScheme = 'light' }) => {
    const iconColor = colorScheme === 'light' ? 'text-white' : 'text-gray-700';
    const hoverColors = {
      facebook: 'hover:text-[#1877f2]',
      instagram: 'hover:text-[#e4405f]',
      youtube: 'hover:text-[#ff0000]',
      whatsapp: 'hover:text-[#25d366]'
    };

    return (
      <div className="flex items-center gap-3">
        <a
          href="https://facebook.com/propessence"
          target="_blank"
          rel="noopener noreferrer"
          className={`${iconColor} ${hoverColors.facebook} transition-all duration-300 hover:scale-110`}
          aria-label="Facebook"
        >
          <FaFacebook size={20} />
        </a>
        <a
          href="https://instagram.com/propessence"
          target="_blank"
          rel="noopener noreferrer"
          className={`${iconColor} ${hoverColors.instagram} transition-all duration-300 hover:scale-110`}
          aria-label="Instagram"
        >
          <FaInstagram size={20} />
        </a>
        <a
          href="https://youtube.com/propessence"
          target="_blank"
          rel="noopener noreferrer"
          className={`${iconColor} ${hoverColors.youtube} transition-all duration-300 hover:scale-110`}
          aria-label="YouTube"
        >
          <FaYoutube size={20} />
        </a>
        <a
          href="https://wa.me/919625968399"
          target="_blank"
          rel="noopener noreferrer"
          className={`${iconColor} ${hoverColors.whatsapp} transition-all duration-300 hover:scale-110`}
          aria-label="WhatsApp"
        >
          <FaWhatsapp size={20} />
        </a>
      </div>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-md">

        <div className="bg-[#cda136] py-2 lg:hidden">
          <div className="max-w-[1222px] mx-auto px-5 flex justify-center">
            <SocialIcons colorScheme="light" />
          </div>
        </div>


        <div className="max-w-[1222px] mx-auto px-5 py-6 md:py-5 flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <img 
                src="https://propessence.in/wp-content/uploads/2026/02/logo-white-e1770965548465.png" 
                alt="Propessence Logo" 
                className="h-12 md:h-16 w-auto object-contain" 
              />
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex gap-8 font-['Mulish'] font-bold text-sm uppercase text-gray-800">
              {navLinks.map(link => (
                <li key={link.key}>
                  <Link 
                    to={link.path}
                    className={`hover:text-[#cda136] transition duration-300 ${
                      location.pathname === link.path ? 'text-[#cda136] border-b-2 border-[#cda136] pb-1' : ''
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className="h-8 w-px bg-gray-300"></div>
            

            <SocialIcons colorScheme="dark" />
          </nav>


          <button 
            className="lg:hidden text-gray-800 focus:outline-none text-3xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>


      <div 
        className={`fixed top-0 left-0 h-full w-[85%] max-w-[320px] bg-white z-[9999] shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        
        <div className="flex items-center justify-between p-5 border-b border-gray-200">
          <img 
            src="https://propessence.in/wp-content/uploads/2026/02/logo-white-e1770965548465.png" 
            alt="Logo" 
            className="h-10 w-auto" 
          />
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl text-gray-600 hover:text-[#cda136]"
          >
            ✕
          </button>
        </div>


        <ul className="flex flex-col p-5 gap-3">
          {navLinks.map(link => (
            <li key={link.key}>
              <Link 
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 px-4 font-medium rounded-lg transition duration-300 ${
                  location.pathname === link.path 
                    ? 'bg-[#cda136] text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>


        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-gray-200 bg-white">
          <div className="text-center mb-3">
            <p className="text-sm text-gray-500 mb-3">Follow Us</p>
            <div className="flex justify-center gap-4">
              <SocialIcons colorScheme="dark" />
            </div>
          </div>
        </div>
      </div>


      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-[9998] lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default AllHeader;
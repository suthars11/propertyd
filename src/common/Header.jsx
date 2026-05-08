import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0); 
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'auto';
  }, [isMobileMenuOpen]);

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

    return (
      <div className="flex items-center gap-3">
        <a href="https://facebook.com/propessence" target="_blank" rel="noreferrer"
          className={`${iconColor} hover:text-[#1877f2] transition`}>
          <FaFacebook size={18} />
        </a>

        <a href="https://instagram.com/propessence" target="_blank" rel="noreferrer"
          className={`${iconColor} hover:text-[#e4405f] transition`}>
          <FaInstagram size={18} />
        </a>

        <a href="https://youtube.com/propessence" target="_blank" rel="noreferrer"
          className={`${iconColor} hover:text-[#ff0000] transition`}>
          <FaYoutube size={18} />
        </a>

        <a href="https://wa.me/919625968399" target="_blank" rel="noreferrer"
          className={`${iconColor} hover:text-[#25d366] transition`}>
          <FaWhatsapp size={18} />
        </a>
      </div>
    );
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-[#212121] shadow-lg py-2' : 'bg-transparent py-4'
      }`}>
        <div className={`bg-[#cda136] lg:hidden transition-all duration-300 ${
          isScrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-[40px] opacity-100'
        }`}>
          <div className="flex justify-center items-center h-full -mt-4">
            <SocialIcons colorScheme="light" />
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="hidden lg:flex items-center justify-between">
            {/* Logo */}
            <Link to="/">
              <img
                src="https://propessence.in/wp-content/uploads/2026/02/logo-white-e1770965548465.png"
                alt="logo"
                className={`${isScrolled ? 'h-12' : 'h-14'} transition`}
              />
            </Link>
            <div className="flex items-center gap-8">
              <ul className="flex gap-8">
                {navLinks.map(link => (
                  <li key={link.key}>
                    <Link
                      to={link.path}
                      className={`font-medium transition ${
                        location.pathname === link.path
                          ? 'text-[#cda136]'
                          : 'text-white hover:text-[#cda136]'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="h-6 w-px bg-white/30"></div>
              <SocialIcons />
            </div>
          </div>
          
          <div className="lg:hidden flex items-center justify-between">
            <Link to="/">
              <img
                src="https://propessence.in/wp-content/uploads/2026/02/logo-white-e1770965548465.png"
                alt="logo"
                className={`${isScrolled ? 'h-9' : 'h-11'} transition`}
              />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white text-2xl"
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed top-0 right-0 h-full w-[85%] max-w-[320px] bg-white z-[9999] transform transition ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-5 flex justify-between items-center border-b">
          <img src="https://propessence.in/wp-content/uploads/2026/02/logo-white-e1770965548465.png" className="h-10" />
          <button onClick={() => setIsMobileMenuOpen(false)}>✕</button>
        </div>
        <ul className="p-5 flex flex-col gap-3">
          {navLinks.map(link => (
            <li key={link.key}>
              <Link
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block p-3 rounded-lg transition ${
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
        <div className="absolute bottom-0 w-full p-5 border-t text-center">
          <p className="text-sm text-gray-500 mb-3">Follow Us</p>
          <div className="flex justify-center">
            <SocialIcons colorScheme="dark" />
          </div>
        </div>
      </div>
      
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[9998]"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Header;


import React from 'react';
import { FaPhone } from "react-icons/fa6";


const Footer = () => {

  const recentPosts = [
    {
      id: 1,
      title: "5 Mistakes First-Time Property Investors Must Avoid",
      link: "https://propessence.in/5-mistakes-first-time-property-investors-must-avoid/",
      image: "https://propessence.in/wp-content/uploads/2026/02/5-scaled-75x60.png",
      date: "February 13, 2026",
      dateTime: "2026-02-13T08:00:35+00:00",
      commentLink: "https://propessence.in/5-mistakes-first-time-property-investors-must-avoid/#respond",
      commentText: "No Comments"
    }
  ];

  return (
    <footer className="bg-black text-white/80 pt-12 pb-6">
      <div className="max-w-[1222px] mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-white/20">
          
          {/* Column 1 */}
          <div className="lg:col-span-1">
            <img 
              src="https://propessence.in/wp-content/uploads/2026/02/logo-white-e1770965548465.png" 
              alt="logo" 
              className="h-16 w-auto mb-4" 
            />
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <span>📍</span> 
                <span>PROPESSENCE REALTY PVT. LTD., Noida, 201301</span>
              </div>
              <div className="flex items-center gap-2">
                <span className='text-red-600'><FaPhone /></span> 
                <span>+919625968399</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✉️</span> 
                <span>propessencereality@gmail.com</span>
              </div>
            </div>
          </div>
          
          {/* Column 2 - Recent Posts with proper structure */}
          <div>
            <h5 className="text-white font-bold text-lg mb-4 font-alt">Recent Posts</h5>
            <ul className="space-y-4">
              {recentPosts.map((post) => (
                <li key={post.id} className="flex gap-3">
                  <a
                    className="flex-shrink-0"
                    href={post.link}
                    rel="bookmark"
                  >
                    <img
                      width={75}
                      height={60}
                      src={post.image}
                      className="w-[75px] h-[60px] object-cover rounded-md"
                      alt=""
                      decoding="async"
                    />
                  </a>
                  <div className="recent-posts-info flex-1">
                    <div className="wd-entities-title title mb-1">
                      <a
                        href={post.link}
                        title={`Permalink to ${post.title}`}
                        rel="bookmark"
                        className="text-white hover:text-[#cda136] transition text-sm font-medium line-clamp-2"
                      >
                        {post.title}
                      </a>
                    </div>
                    <time 
                      className="recent-posts-time text-white/50 text-xs block mb-1"
                      dateTime={post.dateTime}
                    >
                      {post.date}
                    </time>
                    <a
                      className="recent-posts-comment text-white/50 text-xs hover:text-[#cda136] transition"
                      href={post.commentLink}
                    >
                      {post.commentText}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 3 - Quick Links */}
          <div>
            <h5 className="text-white font-bold text-lg mb-4 font-alt">QUICK LINKS</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#cda136] transition">Home</a></li>
              <li><a href="#" className="hover:text-[#cda136] transition">Services</a></li>
              <li><a href="#" className="hover:text-[#cda136] transition">About us</a></li>
            </ul>
          </div>
          
          {/* Column 4 - Useful Links */}
          <div>
            <h5 className="text-white font-bold text-lg mb-4 font-alt">USEFUL LINKS</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#cda136] transition">Our Projects</a></li>
              <li><a href="#" className="hover:text-[#cda136] transition">Blog</a></li>
              <li><a href="#" className="hover:text-[#cda136] transition">Contact us</a></li>
            </ul>
          </div>
          
          {/* Column 5 - Social Links */}
            <div>
            <h5 className="text-white font-bold text-lg mb-4 font-alt">FOLLOW US</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#cda136] transition">Instagram</a></li>
              <li><a href="#" className="hover:text-[#cda136] transition">Facebook</a></li>
              <li><a href="#" className="hover:text-[#cda136] transition">Youtube</a></li>
            </ul>
          </div>
        </div>
        
        <div className="text-center text-white/50 text-sm pt-6">
          Copyright © 2026 PROPESSENCE REALTY PVT. LTD.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
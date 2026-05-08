
import React, { useState } from 'react';
import { MdKeyboardArrowDown } from "react-icons/md";
const faqs = [
  {
    q: "What does Propessence Realty Pvt. Ltd. specialize in?",
    a: "Propessence Realty Pvt. Ltd. is a Pan-India real estate investment advisory firm specializing in residential, commercial, plotted developments, second homes, and most importantly — high-potential pre-launch investment opportunities. Our focus is on strategic entry, appreciation planning, and profitable exit."
  },
  {
    q: "What are Pre-Launch properties and why should I invest in them?",
    a: "Pre-launch properties are projects offered at the earliest stage before official market launch. Benefits include: ✔ Lowest entry pricing ✔ Higher appreciation potential ✔ Priority unit selection ✔ Better negotiation flexibility. At Propessence, we help you identify high-potential pre-launch opportunities backed by research and developer credibility."
  },
  {
    q: "How do you verify developers and projects?",
    a: "We conduct thorough due diligence including: • Developer track record analysis • Project approvals and documentation checks • Market demand study • Location growth potential review. We only work with reputed and verified developers across India."
  },
  {
    q: "Do you charge brokerage or advisory fees?",
    a: "Our compensation structure depends on the project and engagement model. In most cases, we are compensated through developer partnerships, ensuring clients receive professional advisory without additional burden."
  },
  {
    q: "Do you assist with home loans and documentation?",
    a: "Yes. We provide end-to-end investment support including: • Home loan coordination • Documentation assistance • Agreement review support • Booking to possession guidance. Our goal is to make the process smooth and stress-free."
  },
  {
    q: "Can NRIs invest through Propessence?",
    a: "Absolutely. We regularly assist NRI clients with: ✔ Investment advisory ✔ Documentation guidance ✔ Digital transactions ✔ Rental yield analysis ✔ Exit strategy planning. We ensure complete transparency and remote support."
  },
  {
    q: "How do you help with exit or resale?",
    a: "Unlike traditional brokers, we plan your exit strategy at the time of entry. We assist with: • Market timing analysis • Resale support • Rental positioning • Appreciation tracking. Our strategy is simple — enter early and exit wisely."
  }
];

const ContactFAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div>
      <div className="mb-6">
              <p className="text-[#a5a5a5] font-semibold text-[14px] uppercase tracking-wide mb-2">
          INFORMATION QUESTIONS
        </p>
        <h2 className="text-[22px] md:text-[22px] font-bold" style={{ 
          color: 'var(--wd-title-color)', 
          fontFamily: 'var(--wd-title-font)',
          fontWeight: 'var(--wd-title-font-weight)',
          lineHeight: '1.4',
          marginBottom: 'var(--wd-tags-mb)'
        }}>
          FREQUENTLY ASKED QUESTIONS
        </h2>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div 
            key={idx} 
            className="overflow-hidden" 
            style={{ 
              border: '1px solid var(--brdcolor-gray-300)',
              borderRadius: 'var(--wd-brd-radius)'
            }}
          >
            <button
              className={`w-full text-left px-5 py-4 flex justify-between items-center font-semibold transition-colors`}
              style={{
                color: 'var(--color-gray-800)',
                backgroundColor: openIndex === idx ? 'rgba(var(--wd-primary-color-rgb, 205, 161, 54), 0.05)' : 'transparent'
              }}
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              onMouseEnter={(e) => {
                if (openIndex !== idx) {
                  e.currentTarget.style.backgroundColor = 'var(--bgcolor-gray-100)';
                }
              }}
              onMouseLeave={(e) => {
                if (openIndex !== idx) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <span className="pr-6" style={{ fontSize: 'var(--wd-text-font-size)' }}>
                {faq.q}
              </span>
              <MdKeyboardArrowDown 
                className={`flex-shrink-0 transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`}
                size={20}
                style={{ color: openIndex === idx ? 'var(--wd-primary-color)' : 'var(--color-gray-500)' }}
              />
            </button>
            <div 
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-5 pb-5 pt-2">
                <p 
                  className="leading-relaxed text-sm mt-2"
                  style={{
                    color: 'var(--wd-text-color)',
                    fontSize: 'var(--wd-text-font-size)',
                    lineHeight: 'var(--wd-text-line-height)',
                    marginBottom: 'var(--wd-tags-mb)'
                  }}
                >
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactFAQSection;
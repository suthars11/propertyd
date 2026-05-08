import React, { useState } from 'react';
const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      <div className="mb-6">
        <p className="text-[#a5a5a5] font-semibold text-[14px] uppercase tracking-wide mb-2">INFORMATION ABOUT US</p>
      <h2 className="text-[22px] md:text-[22px] font-bold" style={{ 
          color: 'var(--wd-title-color)', 
          fontFamily: 'var(--wd-title-font)',
          fontWeight: 'var(--wd-title-font-weight)',
          lineHeight: '1.4',
          marginBottom: 'var(--wd-tags-mb)'
        }}>CONTACT US FOR ANY QUESTIONS</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Your name *</label>
          <input 
            type="text" name="name" required
            value={formData.name} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Your email *</label>
          <input 
            type="email" name="email" required
            value={formData.email} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Subject *</label>
          <input 
            type="text" name="subject" required
            value={formData.subject} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
            placeholder="Investment Inquiry"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Your message (optional)</label>
          <textarea 
            name="message" rows="5"
            value={formData.message} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
            placeholder="Tell us about your real estate goals..."
          ></textarea>
        </div>
        <button type="submit" className="btn-[#e0e0e0] text-[#3E3E3E] flex items-center justify-center gap-2">
          Submit 
        </button>
        {submitted && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg text-center text-sm animate-pulse">
            Thank you! We'll get back to you shortly.
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactFormSection;
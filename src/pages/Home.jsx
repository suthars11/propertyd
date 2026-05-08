import React from 'react'
import HeroCarousel from '../components/home/HeroCarousel'
import PropertyCard from '../components/home/PropertyCard'
import ServiceCard from '../components/home/ServiceCard'
import BlogCard from '../components/home/BlogCard'
import ContactSection from '../components/home/ContactSection'
import WhyChooseUs from '../components/home/WhyChooseUs'
import FilterBar from '../components/home/FilterBar'
import TestimonialsSection from '../components/home/TestimonialsSection'
import AboutCard from '../components/home/AboutCard'
import Projectgallery from '../components/home/ProjectGallery'
import JourneySection from '../components/about/JourneySection'

const Home = () => {
    const banners = [
    {
      image: "https://propessence.in/wp-content/uploads/2026/02/1-2.png",
      subtitle: "Your Spiritual Address of Luxury",
      title: "SHRI DIVINE VASUNDHARA",
      description:
        "Premium 2 & 3 BHK Villas in Barsana | 36 Acres | 341 Exclusive Villas",
      button: "Book Your Villa Today",
    },
    {
      image: "https://propessence.in/wp-content/uploads/2026/02/5-2-2048x1440.png",
      subtitle: "Ultra Luxury Living, Greater Noida West",
      title: "IRISH PLATINUM",
      description:
        "Only 4 Iconic Towers | 29 Floors | 11 Ft Ceiling Height | Mivan Construction | No EMI ",
      button: "Book Your Dream Home",
    },
    {
      image: "https://propessence.in/wp-content/uploads/2026/02/4-2-2048x1440.png",
      subtitle: "Live Where Devotion Meets Comfort",
      title: "SHRI DIVINE VASUNDHARA",
      description:
        "Direct View of Shri Radha Rani Mandir | Starting ₹1.30 Cr*",
      button: "Enquire Now",
    },
    {
      image: "https://propessence.in/wp-content/uploads/2026/02/3-2-2048x1440.png",
      subtitle: "Never Seen Luxury Before",
      title: "IRISH PLATINUM",
      description:
        "3 & 4 BHK Premium Residences | 11 Ft Ceiling | 8 Ft Balcony | All-Weather Pool & Sports Arena",
      button: "Schedule a Site Visit",
    },
    {
      image: "https://propessence.in/wp-content/uploads/2026/02/2-2-2048x1440.png",
      subtitle: "Invest in Peace & Prosperity",
      title: "SHRI DIVINE VASUNDHARA",
      description:
        "Gated Community | 70% Green Area | High Growth Location | No EMI",
      button: "Schedule a Site Visit",
    },
  ];

  return (
    <>
      <HeroCarousel banners={banners} />
      <FilterBar />
      <PropertyCard />
      <AboutCard />
      <ServiceCard />
      <WhyChooseUs />
    <Projectgallery />
     <JourneySection />
      <BlogCard />

      <TestimonialsSection />
      <div>
        <ContactSection />
      </div>
    </>
  )
}

export default Home
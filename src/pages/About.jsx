import React from 'react'
import AboutHeroSection from '../components/about/AboutHeroSection'
import AboutSection from '../components/about/AboutSection'
import OurPhilosophy from '../components/about/OurPhilosophy'
import OurStrength from '../components/about/OurStrength'
import PanIndia from '../components/about/PanIndia'
import { Home } from 'lucide-react'
import JourneySection from '../components/about/JourneySection'
import VideoSection from '../components/about/VideoSection'

const About = () => {
  return (
    <>
    <AboutHeroSection/>
    <AboutSection/>
    <OurPhilosophy/>
    <OurStrength/>
    <PanIndia/>
    <JourneySection/>
    <VideoSection/>
    </>
  )
}

export default About
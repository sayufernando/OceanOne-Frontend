import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSection from '../components/about/HeroSection';
import Timeline from '../components/about/Timeline';
import MissionValues from '../components/about/MissionValues';
import SustainabilitySection from '../components/about/SustainabilitySection';
const About = () => {
  return <div className="min-h-screen bg-gray-50">
      <Navbar />
      <HeroSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-['Playfair_Display',_serif] font-bold text-center text-[#0077be] mb-16">
          Our Journey Through Time
        </h2>
        <Timeline />
      </div>
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-['Playfair_Display',_serif] font-bold text-center text-[#0077be] mb-16">
            Our Mission & Values
          </h2>
          <MissionValues />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-['Playfair_Display',_serif] font-bold text-center text-[#0077be] mb-16">
          Our Commitment to Sustainability
        </h2>
        <SustainabilitySection />
      </div>
      <Footer />
    </div>;
};
export default About;
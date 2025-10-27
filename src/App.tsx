import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/home/HeroSection';
import IntroSection from './components/home/IntroSection';
import FeaturesSection from './components/home/FeaturesSection';
import TestimonialsSection from './components/home/TestimonialsSection';
export function App() {
  return <div className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSection />
      <main className="flex-grow">
        <IntroSection />
        <FeaturesSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>;
}
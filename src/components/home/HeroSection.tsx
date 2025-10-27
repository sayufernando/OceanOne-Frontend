import React, { useEffect, useState, memo } from 'react';
import { Link } from 'react-router-dom';
const slides = [{
  id: 1,
  image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
  heading: "Experience Luxury on Sri Lanka's Pristine Coast",
  subheading: 'Where the ocean meets unparalleled hospitality'
}, {
  id: 2,
  image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
  heading: 'Your Sanctuary by the Sea',
  subheading: 'Indulge in moments of serenity and natural beauty'
}, {
  id: 3,
  image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  heading: 'Unforgettable Beachfront Escapes',
  subheading: 'Create memories that last a lifetime'
}];
const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);
  // Manual navigation
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };
  return <div className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => <div key={slide.id} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`} style={{
      backgroundImage: `url(${slide.image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
          {/* Overlay */}
          <div className="absolute inset-0 bg-black opacity-40"></div>
          {/* Content */}
          <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-['Playfair_Display',_serif] font-bold text-white mb-4 max-w-4xl">
              {slide.heading}
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
              {slide.subheading}
            </p>
            <Link to="/packages" className="bg-[#ff7e5f] hover:bg-[#ff6a4a] text-white px-8 py-4 rounded-full font-medium transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Explore Our Paradise
            </Link>
          </div>
        </div>)}
      {/* Slide indicators */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center space-x-3">
        {slides.map((_, index) => <button key={index} onClick={() => goToSlide(index)} className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-white w-10' : 'bg-white/50 hover:bg-white/70'}`} aria-label={`Go to slide ${index + 1}`} />)}
      </div>
     
    </div>;
};
export default HeroSection;
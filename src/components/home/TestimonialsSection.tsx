import React, { useEffect, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from 'lucide-react';
import { testimonials } from '../../data/testimonialsData';
const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 8000);
    return () => clearInterval(interval);
  }, [currentIndex]);
  const nextTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex(prevIndex => (prevIndex + 1) % testimonials.length);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };
  const prevTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex(prevIndex => prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };
  return <section className="py-20 bg-cover bg-center bg-fixed" style={{
    backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80")'
  }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-['Playfair_Display',_serif] font-bold text-white">
            Guest Experiences
          </h2>
          <div className="w-24 h-1 bg-[#ff7e5f] mx-auto mt-4 mb-6"></div>
          <p className="max-w-2xl mx-auto text-white/80">
            Hear what our guests have to say about their stay at OceanOne Resort
          </p>
        </div>
        <div className="relative">
          {/* Navigation buttons */}
          <button onClick={prevTestimonial} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 rounded-full p-2 text-white transition-colors duration-300 hidden md:block" aria-label="Previous testimonial">
            <ChevronLeftIcon size={24} />
          </button>
          <button onClick={nextTestimonial} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 rounded-full p-2 text-white transition-colors duration-300 hidden md:block" aria-label="Next testimonial">
            <ChevronRightIcon size={24} />
          </button>
          {/* Testimonial card */}
          <div className="bg-white rounded-xl shadow-xl overflow-hidden max-w-4xl mx-auto">
            <div className="md:flex">
              <div className="md:w-2/5">
                <img src={testimonials[currentIndex].image} alt={testimonials[currentIndex].name} className="w-full h-64 md:h-full object-cover transition-opacity duration-500" />
              </div>
              <div className="md:w-3/5 p-8 md:p-10">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => <StarIcon key={i} size={20} className={i < testimonials[currentIndex].rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} />)}
                </div>
                <blockquote className="italic text-gray-700 text-lg mb-6">
                  "{testimonials[currentIndex].text}"
                </blockquote>
                <div className="flex items-center">
                  <div>
                    <p className="font-bold text-[#0077be]">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {testimonials[currentIndex].location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-white w-6' : 'bg-white/50'}`} aria-label={`Go to testimonial ${index + 1}`} />)}
          </div>
        </div>
        <div className="text-center mt-16">
          <a href="/packages" className="bg-[#ff7e5f] hover:bg-[#ff6a4a] text-white px-8 py-4 rounded-full font-medium transition-colors duration-300 shadow-lg hover:shadow-xl inline-block">
            Book Your Stay
          </a>
        </div>
      </div>
    </section>;
};
export default TestimonialsSection;
import React, { memo } from 'react';
const IntroSection = () => {
  return <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 lg:pr-12 mb-10 lg:mb-0">
            <h2 className="text-3xl md:text-4xl font-['Playfair_Display',_serif] font-bold text-[#0077be] mb-6">
              Welcome to Ocean<span className="text-[#ff7e5f]">One</span> Resort
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Nestled on the pristine shores of Sri Lanka's southern coast,
              OceanOne Resort is a sanctuary of luxury and tranquility. Our
              beachfront paradise offers an unparalleled escape where the azure
              waters of the Indian Ocean meet golden sands and lush tropical
              gardens.
            </p>
            <p className="text-gray-700 mb-8 leading-relaxed">
              Since 1985, we have been dedicated to providing our guests with
              authentic Sri Lankan hospitality, combining traditional warmth
              with modern luxury. Whether you're seeking a romantic getaway, a
              family adventure, or a wellness retreat, OceanOne promises an
              experience that will rejuvenate your spirit and create memories to
              last a lifetime.
            </p>
            <div className="flex space-x-4">
              <a href="/about" className="px-6 py-3 border-2 border-[#0077be] text-[#0077be] rounded-full hover:bg-[#0077be]/10 transition-colors duration-300 font-medium">
                Our Story
              </a>
              <a href="/packages" className="px-6 py-3 bg-[#0077be] text-white rounded-full hover:bg-[#006ba9] transition-colors duration-300 font-medium shadow-md hover:shadow-lg">
                View Packages
              </a>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1506059612708-99d6c258160e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1169" alt="OceanOne Resort" className="rounded-lg shadow-xl w-full h-auto object-cover" />
              <div className="absolute -bottom-6 -right-6 bg-[#f4e9d7] rounded-lg p-4 shadow-lg max-w-xs hidden md:block">
                <p className="italic text-[#0077be] font-medium">
                  "Where every moment becomes a treasured memory on the shores
                  of paradise."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default IntroSection;
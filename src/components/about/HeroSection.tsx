import React from 'react';
const HeroSection = () => {
  return <div className="relative pt-32 pb-32 flex content-center items-center justify-center" style={{
    minHeight: '70vh',
    backgroundImage: 'url("/images/about_hero_cover.png")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    filter: 'grayscale(100%)'
  }}>
      <div className="absolute top-0 w-full h-full bg-black opacity-40"></div>
      <div className="container relative mx-auto">
        <div className="items-center flex flex-wrap">
          <div className="w-full lg:w-8/12 px-4 ml-auto mr-auto text-center">
            <div>
              <h1 className="text-white font-['Playfair_Display',_serif] font-bold text-4xl md:text-5xl mb-6">
                A Legacy of Hospitality Since 1985
              </h1>
              <p className="text-white text-lg md:text-xl opacity-80 mb-8">
                Three generations of serving guests with genuine Sri Lankan
                warmth
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default HeroSection;
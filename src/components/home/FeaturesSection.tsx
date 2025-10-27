import React from 'react';
import { UmbrellaIcon, UtensilsIcon, HeartPulseIcon, BedDoubleIcon, GlassWaterIcon, TreePalmIcon } from 'lucide-react';
const features = [{
  icon: <UmbrellaIcon size={32} className="text-[#0077be]" />,
  title: 'Private Beach',
  description: 'Exclusive access to pristine white sand beaches with crystal clear waters'
}, {
  icon: <HeartPulseIcon size={32} className="text-[#0077be]" />,
  title: 'Serenity Spa',
  description: 'Award-winning wellness treatments inspired by ancient Sri Lankan traditions'
}, {
  icon: <UtensilsIcon size={32} className="text-[#0077be]" />,
  title: 'Fine Dining',
  description: 'Exquisite culinary experiences featuring local and international cuisine'
}, {
  icon: <BedDoubleIcon size={32} className="text-[#0077be]" />,
  title: 'Luxury Accommodations',
  description: 'Elegantly appointed rooms and villas with breathtaking ocean views'
}, {
  icon: <GlassWaterIcon size={32} className="text-[#0077be]" />,
  title: 'Infinity Pool',
  description: 'Stunning oceanfront pool that seems to merge with the horizon'
}, {
  icon: <TreePalmIcon size={32} className="text-[#0077be]" />,
  title: 'Tropical Gardens',
  description: 'Lush landscaped grounds featuring native Sri Lankan flora'
}];
const FeaturesSection = () => {
  return <section className="py-20 bg-[#f4e9d7]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-['Playfair_Display',_serif] font-bold text-[#0077be]">
            Experience the OceanOne Difference
          </h2>
          <div className="w-24 h-1 bg-[#ff7e5f] mx-auto mt-4 mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-700">
            Discover the exceptional amenities and experiences that make
            OceanOne Resort a paradise destination for discerning travelers.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => <div key={index} className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#f4e9d7] rounded-full flex items-center justify-center mb-6 mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-xl font-['Playfair_Display',_serif] font-bold text-center text-[#0077be] mb-3">
                {feature.title}
              </h3>
              <p className="text-center text-gray-600">{feature.description}</p>
            </div>)}
        </div>
        <div className="mt-16 text-center">
          <a href="/packages" className="inline-flex items-center text-[#0077be] font-medium hover:text-[#ff7e5f] transition-colors duration-300">
            Explore All Amenities
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </section>;
};
export default FeaturesSection;
import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { timelineData } from '../../data/aboutData';
const Timeline = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const toggleExpand = (index: number) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };
  return <div className="relative">
      {/* Vertical line */}
      <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-200"></div>
      {timelineData.map((item, index) => <div key={item.year} className={`relative flex flex-col md:flex-row items-center mb-20 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
          {/* Year badge */}
          <div className="absolute top-0 md:static z-10 flex items-center justify-center w-16 h-16 rounded-full bg-[#0077be] text-white font-bold shadow-lg md:mx-8">
            {item.year}
          </div>
          {/* Content */}
          <div className={`w-full md:w-5/12 mt-10 md:mt-0 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              {/* Image */}
              <img src={item.image} alt={`OceanOne Resort in ${item.year}`} className="w-full h-48 object-cover" />
              {/* Text content */}
              <div className="p-6">
                <h3 className="text-xl font-['Playfair_Display',_serif] font-bold text-[#0077be] mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                {/* Learn more section */}
                <button className="flex items-center text-[#ff7e5f] hover:text-[#ff6a4a] transition-colors duration-300" onClick={() => toggleExpand(index)}>
                  <span className="mr-1">
                    {expandedIndex === index ? 'Show less' : 'Learn more'}
                  </span>
                  {expandedIndex === index ? <ChevronUpIcon size={16} /> : <ChevronDownIcon size={16} />}
                </button>
                {expandedIndex === index && <div className="mt-4 pt-4 border-t border-gray-200 text-gray-700">
                    {item.learnMore}
                  </div>}
              </div>
            </div>
          </div>
        </div>)}
    </div>;
};
export default Timeline;
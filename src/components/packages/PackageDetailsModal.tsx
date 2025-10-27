import React, { useState } from 'react';
import { Package } from '../../data/packagesData';
import { XIcon, ChevronLeftIcon, ChevronRightIcon, StarIcon } from 'lucide-react';
interface PackageDetailsModalProps {
  packageData: Package;
  onClose: () => void;
}
const PackageDetailsModal: React.FC<PackageDetailsModalProps> = ({
  packageData,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'inclusions' | 'reviews'>('itinerary');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const allImages = [packageData.image, ...packageData.gallery];
  const nextImage = () => {
    setCurrentImageIndex(prev => (prev + 1) % allImages.length);
  };
  const prevImage = () => {
    setCurrentImageIndex(prev => (prev - 1 + allImages.length) % allImages.length);
  };
  return <div className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 z-10 bg-white p-4 border-b flex justify-between items-center">
          <h2 className="text-2xl font-['Playfair_Display',_serif] font-bold text-[#0077be]">
            {packageData.title}
          </h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
            <XIcon size={24} />
          </button>
        </div>
        {/* Image Gallery */}
        <div className="relative h-80">
          <img src={allImages[currentImageIndex]} alt={`${packageData.title} - Image ${currentImageIndex + 1}`} className="w-full h-full object-cover" />
          <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full">
            <ChevronLeftIcon size={24} />
          </button>
          <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full">
            <ChevronRightIcon size={24} />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
            {currentImageIndex + 1} / {allImages.length}
          </div>
        </div>
        {/* Package Info */}
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-gray-600">{packageData.duration}</span>
              <div className="mt-2">
                {packageData.salePrice ? <div className="flex items-center">
                    <span className="text-gray-400 line-through mr-2">
                      ${packageData.originalPrice}
                    </span>
                    <span className="text-3xl font-bold text-[#0077be]">
                      ${packageData.salePrice}
                    </span>
                  </div> : <span className="text-3xl font-bold text-[#0077be]">
                    ${packageData.originalPrice}
                  </span>}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Best for:</div>
              <div className="bg-[#f4e9d7] text-[#0077be] px-3 py-1 rounded-full font-medium">
                {packageData.bestFor}
              </div>
            </div>
          </div>
          {/* Tabs */}
          <div className="border-b mb-6">
            <div className="flex space-x-6">
              <button onClick={() => setActiveTab('itinerary')} className={`pb-2 px-1 ${activeTab === 'itinerary' ? 'border-b-2 border-[#0077be] text-[#0077be] font-medium' : 'text-gray-500'}`}>
                Itinerary
              </button>
              <button onClick={() => setActiveTab('inclusions')} className={`pb-2 px-1 ${activeTab === 'inclusions' ? 'border-b-2 border-[#0077be] text-[#0077be] font-medium' : 'text-gray-500'}`}>
                Inclusions & Exclusions
              </button>
              <button onClick={() => setActiveTab('reviews')} className={`pb-2 px-1 ${activeTab === 'reviews' ? 'border-b-2 border-[#0077be] text-[#0077be] font-medium' : 'text-gray-500'}`}>
                Reviews
              </button>
            </div>
          </div>
          {/* Tab Content */}
          <div className="mb-8">
            {activeTab === 'itinerary' && <div className="space-y-6">
                {packageData.itinerary.map(day => <div key={day.day} className="border-l-2 border-[#0077be] pl-4">
                    <h4 className="text-lg font-medium text-[#0077be]">
                      Day {day.day}: {day.title}
                    </h4>
                    <p className="text-gray-600 mt-1">{day.description}</p>
                  </div>)}
              </div>}
            {activeTab === 'inclusions' && <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-medium text-[#0077be] mb-3">
                    Inclusions
                  </h4>
                  <ul className="space-y-2">
                    {packageData.inclusions.map((item, index) => <li key={index} className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>{item}</span>
                      </li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-medium text-[#0077be] mb-3">
                    Exclusions
                  </h4>
                  <ul className="space-y-2">
                    {packageData.exclusions.map((item, index) => <li key={index} className="flex items-start">
                        <span className="text-red-500 mr-2">✕</span>
                        <span>{item}</span>
                      </li>)}
                  </ul>
                </div>
              </div>}
            {activeTab === 'reviews' && <div className="space-y-6">
                {packageData.reviews.map((review, index) => <div key={index} className="border-b pb-4 last:border-b-0">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium">{review.author}</h4>
                      <span className="text-sm text-gray-500">
                        {review.date}
                      </span>
                    </div>
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => <StarIcon key={i} size={16} className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'} fill={i < review.rating ? 'currentColor' : 'none'} />)}
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>)}
              </div>}
          </div>
        </div>
        {/* Sticky CTA */}
        <div className="sticky bottom-0 bg-white p-4 border-t flex justify-between items-center shadow-lg">
          <div>
            <div className="text-sm text-gray-600">From</div>
            <div className="text-xl font-bold text-[#0077be]">
              ${packageData.salePrice || packageData.originalPrice}
            </div>
          </div>
          <a href="/booking" className="bg-[#ff7e5f] hover:bg-[#ff6a4a] text-white px-8 py-3 rounded-full font-medium transition-colors duration-300 shadow-md hover:shadow-lg">
            Reserve This Package
          </a>
        </div>
      </div>
    </div>;
};
export default PackageDetailsModal;
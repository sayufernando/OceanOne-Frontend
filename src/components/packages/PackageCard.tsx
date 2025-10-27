import React, { useState } from 'react';
import { StarIcon, CheckIcon, InfoIcon, TagIcon, CalendarIcon, UsersIcon } from 'lucide-react';
import { Package } from '../../data/packagesData';
import PackageDetailsModal from './PackageDetailsModal';
interface PackageCardProps {
  packageData: Package;
  isSelected?: boolean;
  onSelect?: (pkg: Package) => void;
}
const PackageCard: React.FC<PackageCardProps> = ({
  packageData,
  isSelected = false,
  onSelect
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  // Calculate savings percentage if there's a sale price
  const savingsPercentage = packageData.salePrice ? Math.round((packageData.originalPrice - packageData.salePrice) / packageData.originalPrice * 100) : 0;
  // Get category icon and color
  const getCategoryInfo = () => {
    switch (packageData.category) {
      case 'romantic':
        return {
          icon: <UsersIcon size={14} />,
          color: 'bg-pink-100 text-pink-600'
        };
      case 'family':
        return {
          icon: <UsersIcon size={14} />,
          color: 'bg-blue-100 text-blue-600'
        };
      case 'adventure':
        return {
          icon: <UsersIcon size={14} />,
          color: 'bg-amber-100 text-amber-600'
        };
      case 'wellness':
        return {
          icon: <UsersIcon size={14} />,
          color: 'bg-green-100 text-green-600'
        };
      default:
        return {
          icon: <TagIcon size={14} />,
          color: 'bg-gray-100 text-gray-600'
        };
    }
  };
  const categoryInfo = getCategoryInfo();
  return <>
      <div className={`bg-white rounded-xl overflow-hidden shadow-md transition-all duration-300 ${isHovered ? 'shadow-xl translate-y-[-4px]' : ''} ${isSelected ? 'ring-2 ring-[#0077be]' : ''}`} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        {/* Selection checkbox */}
        {onSelect && <div onClick={() => onSelect(packageData)} className="absolute top-4 left-4 z-10 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-110">
            {isSelected ? <div className="w-4 h-4 bg-[#0077be] rounded-full flex items-center justify-center">
                <CheckIcon size={12} className="text-white" />
              </div> : null}
          </div>}
        {/* Image section with badges */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <img src={packageData.image} alt={packageData.title} className="w-full h-56 object-cover transition-transform duration-700 hover:scale-105" />
          <div className="absolute top-0 right-0 p-4 flex flex-col gap-2 items-end">
            {packageData.isPopular && <div className="bg-[#ff7e5f] text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                Most Popular
              </div>}
            {savingsPercentage > 0 && <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                Save {savingsPercentage}%
              </div>}
          </div>
          <div className="absolute bottom-0 left-0 p-4 flex gap-2">
            <div className={`${categoryInfo.color} flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium capitalize`}>
              {categoryInfo.icon}
              {packageData.category}
            </div>
          </div>
        </div>
        {/* Content section */}
        <div className="p-6">
          {/* Title and duration */}
          <div className="mb-4">
            <h3 className="text-xl font-['Playfair_Display',_serif] font-bold text-[#0077be] mb-2">
              {packageData.title}
            </h3>
            <div className="flex items-center text-gray-600 text-sm">
              <CalendarIcon size={14} className="mr-1" />
              <span>{packageData.duration}</span>
            </div>
          </div>
          {/* Features section */}
          <div className="mb-4 space-y-2">
            {packageData.features.slice(0, 3).map((feature, index) => <div key={index} className="flex items-start text-sm">
                <CheckIcon size={14} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>)}
            {packageData.features.length > 3 && <div className="text-[#0077be] text-xs font-medium">
                +{packageData.features.length - 3} more features
              </div>}
          </div>
          {/* Price section */}
          <div className="flex justify-between items-end mb-4">
            <div>
              {packageData.salePrice ? <div className="flex flex-col">
                  <span className="text-gray-400 line-through text-sm">
                    ${packageData.originalPrice}
                  </span>
                  <span className="text-2xl font-bold text-[#0077be]">
                    ${packageData.salePrice}
                  </span>
                </div> : <span className="text-2xl font-bold text-[#0077be]">
                  ${packageData.originalPrice}
                </span>}
            </div>
            {/* Ratings */}
            <div className="flex items-center bg-yellow-50 px-2 py-1 rounded">
              <StarIcon size={14} fill="currentColor" className="text-yellow-400 mr-1" />
              <span className="font-medium text-sm">
                {packageData.rating.toFixed(1)}
              </span>
              <span className="text-gray-500 text-xs ml-1">
                ({packageData.reviewCount})
              </span>
            </div>
          </div>
          {/* Popularity indicator */}
          {packageData.reviewCount > 0 && <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Popularity</span>
                <span>
                  {Math.min(Math.round(packageData.reviewCount / 100 * 100), 100)}
                  %
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className="bg-[#0077be] h-1.5 rounded-full" style={{
              width: `${Math.min(Math.round(packageData.reviewCount / 100 * 100), 100)}%`
            }}></div>
              </div>
            </div>}
          {/* Action buttons */}
          <div className="flex space-x-3">
            <button onClick={() => setShowDetails(true)} className="flex-1 px-4 py-2 border-2 border-[#0077be] text-[#0077be] rounded-full hover:bg-[#0077be]/10 transition-colors duration-300 flex items-center justify-center">
              <InfoIcon size={16} className="mr-1" />
              Details
            </button>
            <a href="/booking" className="flex-1 px-4 py-2 bg-[#ff7e5f] text-white rounded-full hover:bg-[#ff6a4a] transition-colors duration-300 text-center font-medium shadow-sm hover:shadow">
              Book Now
            </a>
          </div>
        </div>
      </div>
      {showDetails && <PackageDetailsModal packageData={packageData} onClose={() => setShowDetails(false)} />}
    </>;
};
export default PackageCard;
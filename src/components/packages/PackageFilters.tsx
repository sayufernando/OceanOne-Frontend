import React, { useState } from 'react';
interface PackageFiltersProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  activeDuration: string;
  setActiveDuration: (duration: string) => void;
  activePriceRange: string;
  setActivePriceRange: (range: string) => void;
  sortOption: string;
  setSortOption: (option: string) => void;
}
const PackageFilters: React.FC<PackageFiltersProps> = ({
  activeCategory,
  setActiveCategory,
  activeDuration,
  setActiveDuration,
  activePriceRange,
  setActivePriceRange,
  sortOption,
  setSortOption
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const categories = [{
    id: 'all',
    label: 'All'
  }, {
    id: 'romantic',
    label: 'Romantic'
  }, {
    id: 'family',
    label: 'Family'
  }, {
    id: 'adventure',
    label: 'Adventure'
  }, {
    id: 'wellness',
    label: 'Wellness'
  }];
  const durations = [{
    id: 'all',
    label: 'Duration: All'
  }, {
    id: 'short',
    label: 'Short (1-3 days)'
  }, {
    id: 'medium',
    label: 'Medium (4-6 days)'
  }, {
    id: 'long',
    label: 'Long (7+ days)'
  }];
  const priceRanges = [{
    id: 'all',
    label: 'Price: All'
  }, {
    id: 'budget',
    label: 'Budget ($0-$1000)'
  }, {
    id: 'standard',
    label: 'Standard ($1001-$2000)'
  }, {
    id: 'premium',
    label: 'Premium ($2001+)'
  }];
  const sortOptions = [{
    id: 'popularity',
    label: 'Popularity'
  }, {
    id: 'price-low',
    label: 'Price: Low to High'
  }, {
    id: 'price-high',
    label: 'Price: High to Low'
  }];
  return <div className="sticky top-0 z-30 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Mobile Filters Toggle */}
        <div className="md:hidden mb-4">
          <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center px-4 py-2 border rounded-lg bg-white">
            <span>Filters & Sorting</span>
            <span>{isOpen ? '−' : '+'}</span>
          </button>
        </div>
        <div className={`${isOpen ? 'block' : 'hidden'} md:block`}>
          {/* Category Filters */}
          <div className="mb-4 md:mb-0 flex flex-wrap items-center gap-2 md:gap-4">
            <div className="md:mr-2 font-medium text-[#0077be]">Category:</div>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`px-3 py-1 rounded-full text-sm ${activeCategory === category.id ? 'bg-[#0077be] text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}>
                  {category.label}
                </button>)}
            </div>
          </div>
          {/* Duration and Price Filters */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="mr-2 font-medium text-[#0077be]">Duration:</div>
              <select value={activeDuration} onChange={e => setActiveDuration(e.target.value)} className="border rounded-md px-3 py-1 bg-white">
                {durations.map(duration => <option key={duration.id} value={duration.id}>
                    {duration.label}
                  </option>)}
              </select>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="mr-2 font-medium text-[#0077be]">Price:</div>
              <select value={activePriceRange} onChange={e => setActivePriceRange(e.target.value)} className="border rounded-md px-3 py-1 bg-white">
                {priceRanges.map(range => <option key={range.id} value={range.id}>
                    {range.label}
                  </option>)}
              </select>
            </div>
          </div>
          {/* Sort Options */}
          <div className="mt-4 border-t pt-4 flex items-center">
            <div className="mr-3 font-medium text-[#0077be]">Sort by:</div>
            <div className="flex gap-4">
              {sortOptions.map(option => <button key={option.id} onClick={() => setSortOption(option.id)} className={`text-sm ${sortOption === option.id ? 'text-[#0077be] font-medium' : 'text-gray-600 hover:text-[#0077be]'}`}>
                  {option.label}
                </button>)}
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default PackageFilters;
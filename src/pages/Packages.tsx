import React, { useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PackageCard from '../components/packages/PackageCard';
import PackageFilters from '../components/packages/PackageFilters';
import PackageComparison from '../components/packages/PackageComparison';
import { packages, Package } from '../data/packagesData';
const Packages = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeDuration, setActiveDuration] = useState('all');
  const [activePriceRange, setActivePriceRange] = useState('all');
  const [sortOption, setSortOption] = useState('popularity');
  const [showComparison, setShowComparison] = useState(false);
  const [selectedPackages, setSelectedPackages] = useState<Package[]>([]);
  const togglePackageSelection = (pkg: Package) => {
    if (selectedPackages.some(p => p.id === pkg.id)) {
      setSelectedPackages(selectedPackages.filter(p => p.id !== pkg.id));
    } else {
      if (selectedPackages.length < 3) {
        setSelectedPackages([...selectedPackages, pkg]);
      } else {
        alert('You can compare up to 3 packages at once');
      }
    }
  };
  const filteredAndSortedPackages = useMemo(() => {
    // Filter by category
    let result = activeCategory === 'all' ? packages : packages.filter(pkg => pkg.category === activeCategory);
    // Filter by duration
    if (activeDuration !== 'all') {
      const durationDays = (pkg: Package) => {
        const days = parseInt(pkg.duration.split(' ')[2]);
        return days;
      };
      result = result.filter(pkg => {
        const days = durationDays(pkg);
        if (activeDuration === 'short') return days <= 3;
        if (activeDuration === 'medium') return days > 3 && days <= 6;
        if (activeDuration === 'long') return days > 6;
        return true;
      });
    }
    // Filter by price range
    if (activePriceRange !== 'all') {
      const getPrice = (pkg: Package) => pkg.salePrice || pkg.originalPrice;
      result = result.filter(pkg => {
        const price = getPrice(pkg);
        if (activePriceRange === 'budget') return price <= 1000;
        if (activePriceRange === 'standard') return price > 1000 && price <= 2000;
        if (activePriceRange === 'premium') return price > 2000;
        return true;
      });
    }
    // Sort packages
    return result.sort((a, b) => {
      const aPrice = a.salePrice || a.originalPrice;
      const bPrice = b.salePrice || b.originalPrice;
      if (sortOption === 'popularity') {
        return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0) || b.rating - a.rating;
      } else if (sortOption === 'price-low') {
        return aPrice - bPrice;
      } else if (sortOption === 'price-high') {
        return bPrice - aPrice;
      }
      return 0;
    });
  }, [activeCategory, activeDuration, activePriceRange, sortOption]);
  return <div className="min-h-screen bg-gray-50">
      <Navbar />
      {/* Hero Section */}
      <div className="relative pt-16 pb-32 flex content-center items-center justify-center" style={{
      minHeight: '50vh',
      backgroundImage: 'url("https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
        <div className="absolute top-0 w-full h-full bg-black opacity-40"></div>
        <div className="container relative mx-auto">
          <div className="items-center flex flex-wrap">
            <div className="w-full lg:w-8/12 px-4 ml-auto mr-auto text-center">
              <div>
                <h1 className="text-white font-['Playfair_Display',_serif] font-bold text-4xl md:text-5xl mb-6">
                  Discover Our Exclusive Packages
                </h1>
                <p className="text-white text-lg md:text-xl opacity-80 mb-8">
                  Immerse yourself in the perfect blend of luxury, adventure,
                  and relaxation with our carefully curated vacation packages.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Filters */}
      <PackageFilters activeCategory={activeCategory} setActiveCategory={setActiveCategory} activeDuration={activeDuration} setActiveDuration={setActiveDuration} activePriceRange={activePriceRange} setActivePriceRange={setActivePriceRange} sortOption={sortOption} setSortOption={setSortOption} />
      {/* Compare Bar */}
      {selectedPackages.length > 0 && <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t z-40 p-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center">
              <span className="font-medium mr-2">
                Compare ({selectedPackages.length}/3):
              </span>
              <div className="flex gap-2">
                {selectedPackages.map(pkg => <div key={pkg.id} className="bg-gray-100 rounded-full px-3 py-1 text-sm flex items-center">
                    <span className="truncate max-w-[120px]">{pkg.title}</span>
                    <button onClick={() => togglePackageSelection(pkg)} className="ml-2 text-gray-500 hover:text-gray-700">
                      ✕
                    </button>
                  </div>)}
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setSelectedPackages([])} className="text-gray-600 underline text-sm">
                Clear all
              </button>
              <button onClick={() => setShowComparison(true)} disabled={selectedPackages.length < 2} className={`px-4 py-2 rounded-full ${selectedPackages.length < 2 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-[#0077be] text-white hover:bg-[#006ba9]'}`}>
                Compare Now
              </button>
            </div>
          </div>
        </div>}
      {/* Package Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredAndSortedPackages.length > 0 ? <>
            <div className="mb-8 flex justify-between items-center">
              <h2 className="text-2xl font-['Playfair_Display',_serif] font-bold text-[#0077be]">
                {filteredAndSortedPackages.length} Packages Available
              </h2>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">
                  Select to compare:
                </span>
                <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center">
                  <span className="text-xs">+</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {filteredAndSortedPackages.map(pkg => <div key={pkg.id} className="relative">
                  <PackageCard packageData={pkg} isSelected={selectedPackages.some(p => p.id === pkg.id)} onSelect={togglePackageSelection} />
                </div>)}
            </div>
          </> : <div className="text-center py-16">
            <h3 className="text-xl font-medium text-gray-600 mb-2">
              No packages found
            </h3>
            <p className="text-gray-500">
              Try adjusting your filters to see more results.
            </p>
            <button onClick={() => {
          setActiveCategory('all');
          setActiveDuration('all');
          setActivePriceRange('all');
        }} className="mt-4 text-[#0077be] underline">
              Clear all filters
            </button>
          </div>}
      </div>
      {showComparison && <PackageComparison packages={selectedPackages} onClose={() => setShowComparison(false)} />}
      <Footer />
    </div>;
};
export default Packages;
import React from 'react';
import { Package } from '../../data/packagesData';
interface PackageComparisonProps {
  packages: Package[];
  onClose: () => void;
}
const PackageComparison: React.FC<PackageComparisonProps> = ({
  packages,
  onClose
}) => {
  // Get all unique features across all packages
  const allFeatures = Array.from(new Set(packages.flatMap(pkg => pkg.features)));
  return <div className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center">
          <h2 className="text-2xl font-['Playfair_Display',_serif] font-bold text-[#0077be]">
            Package Comparison
          </h2>
          <button onClick={onClose} className="bg-gray-100 hover:bg-gray-200 rounded-full p-2">
            Close
          </button>
        </div>
        <div className="p-4 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="p-4 text-left bg-gray-50 sticky left-0 z-10">
                  Package Details
                </th>
                {packages.map(pkg => <th key={pkg.id} className="p-4 text-center min-w-[200px]">
                    <div className="font-['Playfair_Display',_serif] text-lg text-[#0077be]">
                      {pkg.title}
                    </div>
                  </th>)}
              </tr>
            </thead>
            <tbody>
              {/* Price */}
              <tr className="border-b">
                <td className="p-4 font-medium bg-gray-50 sticky left-0 z-10">
                  Price
                </td>
                {packages.map(pkg => <td key={pkg.id} className="p-4 text-center">
                    {pkg.salePrice ? <div>
                        <div className="text-gray-400 line-through">
                          ${pkg.originalPrice}
                        </div>
                        <div className="font-bold text-[#0077be]">
                          ${pkg.salePrice}
                        </div>
                      </div> : <div className="font-bold text-[#0077be]">
                        ${pkg.originalPrice}
                      </div>}
                  </td>)}
              </tr>
              {/* Duration */}
              <tr className="border-b">
                <td className="p-4 font-medium bg-gray-50 sticky left-0 z-10">
                  Duration
                </td>
                {packages.map(pkg => <td key={pkg.id} className="p-4 text-center">
                    {pkg.duration}
                  </td>)}
              </tr>
              {/* Best For */}
              <tr className="border-b">
                <td className="p-4 font-medium bg-gray-50 sticky left-0 z-10">
                  Best For
                </td>
                {packages.map(pkg => <td key={pkg.id} className="p-4 text-center">
                    <div className="bg-[#f4e9d7] text-[#0077be] px-2 py-1 rounded-full inline-block text-sm">
                      {pkg.bestFor}
                    </div>
                  </td>)}
              </tr>
              {/* Features */}
              <tr className="border-b bg-gray-50">
                <td colSpan={packages.length + 1} className="p-4 font-medium sticky left-0 z-10">
                  Features
                </td>
              </tr>
              {allFeatures.map((feature, index) => <tr key={index} className={index < allFeatures.length - 1 ? 'border-b' : ''}>
                  <td className="p-4 bg-gray-50 sticky left-0 z-10">
                    {feature}
                  </td>
                  {packages.map(pkg => <td key={pkg.id} className="p-4 text-center">
                      {pkg.features.includes(feature) ? <span className="text-green-500 text-xl">✓</span> : <span className="text-red-500 text-xl">✕</span>}
                    </td>)}
                </tr>)}
              {/* Action Row */}
              <tr>
                <td className="p-4 bg-gray-50 sticky left-0 z-10"></td>
                {packages.map(pkg => <td key={pkg.id} className="p-4 text-center">
                    <a href="/booking" className="inline-block bg-[#ff7e5f] hover:bg-[#ff6a4a] text-white px-6 py-2 rounded-full transition-colors duration-300">
                      Select
                    </a>
                  </td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};
export default PackageComparison;
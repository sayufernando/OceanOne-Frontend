import React, { useState } from 'react';
import { DropletIcon, HeartIcon, LeafIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { sustainabilityData } from '../../data/aboutData';
const SustainabilitySection = () => {
  const [expandedMetric, setExpandedMetric] = useState<string | null>(null);
  const toggleMetric = (id: string) => {
    if (expandedMetric === id) {
      setExpandedMetric(null);
    } else {
      setExpandedMetric(id);
    }
  };
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'droplet':
        return <DropletIcon size={24} className="text-blue-500" />;
      case 'heart':
        return <HeartIcon size={24} className="text-red-500" />;
      case 'leaf':
        return <LeafIcon size={24} className="text-green-500" />;
      default:
        return null;
    }
  };
  return <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {sustainabilityData.map(metric => <div key={metric.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
          {/* Header */}
          <div className="p-6 flex items-center">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mr-4">
              {getIcon(metric.icon)}
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">
                {metric.title}
              </h3>
              <p className="text-sm text-gray-600">{metric.description}</p>
            </div>
          </div>
          {/* Metric value */}
          <div className="px-6 pb-6 pt-0">
            <div className="text-5xl font-bold text-[#0077be] mb-4">
              {metric.value}
            </div>
            {/* Toggle button */}
            <button className="flex items-center text-[#ff7e5f] hover:text-[#ff6a4a] transition-colors duration-300" onClick={() => toggleMetric(metric.id)}>
              <span className="mr-1">
                {expandedMetric === metric.id ? 'Show less' : 'View details'}
              </span>
              {expandedMetric === metric.id ? <ChevronUpIcon size={16} /> : <ChevronDownIcon size={16} />}
            </button>
          </div>
          {/* Expanded details */}
          {expandedMetric === metric.id && <div className="px-6 pb-6 pt-0 border-t border-gray-100">
              <ul className="space-y-2 text-sm text-gray-700">
                {metric.details.map((detail, index) => <li key={index} className="flex items-start">
                    <div className="w-4 h-4 rounded-full bg-[#ff7e5f] flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                      <CheckIcon size={10} className="text-white" />
                    </div>
                    {detail}
                  </li>)}
              </ul>
            </div>}
        </div>)}
    </div>;
};
export default SustainabilitySection;
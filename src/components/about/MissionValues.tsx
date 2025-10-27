import React, { useState } from 'react';
import { CompassIcon, CheckIcon } from 'lucide-react';
import { teamData } from '../../data/aboutData';
import TeamModal from './TeamModal';
const MissionValues = () => {
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<number | null>(null);
  const handleOpenModal = (id: number) => {
    setSelectedMember(id);
    setShowTeamModal(true);
  };
  const values = [{
    name: 'Sustainability',
    description: 'Protecting our environment and preserving natural resources for future generations'
  }, {
    name: 'Community',
    description: 'Supporting and uplifting our local communities through meaningful partnerships'
  }, {
    name: 'Excellence',
    description: 'Delivering exceptional experiences through meticulous attention to detail'
  }, {
    name: 'Authenticity',
    description: 'Celebrating and sharing the rich cultural heritage of Sri Lanka'
  }];
  return <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {/* Our Mission */}
      <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow duration-300">
        <div className="w-16 h-16 bg-[#0077be]/10 rounded-full flex items-center justify-center mb-6 mx-auto">
          <CompassIcon size={32} className="text-[#0077be]" />
        </div>
        <h3 className="text-xl font-['Playfair_Display',_serif] font-bold text-center text-[#0077be] mb-4">
          Our Mission
        </h3>
        <p className="text-center text-gray-600">
          "To provide authentic Sri Lankan hospitality in an eco-conscious
          luxury environment"
        </p>
      </div>
      {/* Our Values */}
      <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow duration-300">
        <h3 className="text-xl font-['Playfair_Display',_serif] font-bold text-center text-[#0077be] mb-6">
          Our Values
        </h3>
        <div className="space-y-4">
          {values.map((value, index) => <div key={index} className="flex items-start">
              <div className="mt-1 mr-3 w-5 h-5 bg-[#ff7e5f] rounded-full flex items-center justify-center flex-shrink-0">
                <CheckIcon size={12} className="text-white" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">{value.name}</h4>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            </div>)}
        </div>
      </div>
      {/* Our Team */}
      <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow duration-300">
        <h3 className="text-xl font-['Playfair_Display',_serif] font-bold text-center text-[#0077be] mb-6">
          Our Team
        </h3>
        {/* Founder */}
        <div className="text-center mb-6">
          <div className="w-24 h-24 mx-auto mb-4">
            <img src={teamData.founder.image} alt={teamData.founder.name} className="w-full h-full object-cover rounded-full border-4 border-[#0077be]" />
          </div>
          <h4 className="font-medium text-gray-800">{teamData.founder.name}</h4>
          <p className="text-sm text-gray-600">{teamData.founder.position}</p>
        </div>
        {/* Management team preview */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {teamData.management.slice(0, 6).map(member => <div key={member.id} className="cursor-pointer" onClick={() => handleOpenModal(member.id)}>
              <img src={member.image} alt={member.name} className="w-full h-16 object-cover rounded-md hover:opacity-80 transition-opacity duration-300" />
            </div>)}
        </div>
        <button onClick={() => setShowTeamModal(true)} className="w-full bg-[#0077be] hover:bg-[#006ba9] text-white py-2 rounded-md font-medium transition-colors duration-300">
          Meet the Team
        </button>
      </div>
      {showTeamModal && <TeamModal onClose={() => setShowTeamModal(false)} selectedMemberId={selectedMember} />}
    </div>;
};
export default MissionValues;
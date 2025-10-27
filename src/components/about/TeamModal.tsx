import React, { useEffect, useState } from 'react';
import { XIcon } from 'lucide-react';
import { teamData } from '../../data/aboutData';
interface TeamModalProps {
  onClose: () => void;
  selectedMemberId: number | null;
}
const TeamModal: React.FC<TeamModalProps> = ({
  onClose,
  selectedMemberId
}) => {
  const [activeTab, setActiveTab] = useState<'founder' | 'management'>('management');
  const [selectedMember, setSelectedMember] = useState(selectedMemberId || teamData.management[0].id);
  useEffect(() => {
    // Prevent body scrolling when modal is open
    document.body.style.overflow = 'hidden';
    // If a specific member is selected, ensure we're on the management tab
    if (selectedMemberId) {
      setActiveTab('management');
      setSelectedMember(selectedMemberId);
    }
    return () => {
      // Re-enable body scrolling when modal is closed
      document.body.style.overflow = 'auto';
    };
  }, [selectedMemberId]);
  const activeMember = teamData.management.find(member => member.id === selectedMember);
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h3 className="text-2xl font-['Playfair_Display',_serif] font-bold text-[#0077be]">
            Meet Our Team
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <XIcon size={24} />
          </button>
        </div>
        {/* Tab navigation */}
        <div className="flex border-b">
          <button className={`py-3 px-6 font-medium ${activeTab === 'founder' ? 'text-[#0077be] border-b-2 border-[#0077be]' : 'text-gray-500'}`} onClick={() => setActiveTab('founder')}>
            Founder
          </button>
          <button className={`py-3 px-6 font-medium ${activeTab === 'management' ? 'text-[#0077be] border-b-2 border-[#0077be]' : 'text-gray-500'}`} onClick={() => setActiveTab('management')}>
            Management Team
          </button>
        </div>
        {/* Content area */}
        <div className="overflow-y-auto" style={{
        maxHeight: 'calc(90vh - 140px)'
      }}>
          {activeTab === 'founder' ? <div className="p-6 flex flex-col md:flex-row gap-8">
              <div className="md:w-1/3">
                <img src={teamData.founder.image} alt={teamData.founder.name} className="w-full h-80 object-cover rounded-lg shadow-md" />
              </div>
              <div className="md:w-2/3">
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  {teamData.founder.name}
                </h4>
                <p className="text-[#ff7e5f] font-medium mb-4">
                  {teamData.founder.position}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {teamData.founder.bio}
                </p>
              </div>
            </div> : <div className="p-6">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Team member thumbnails */}
                <div className="md:w-1/4">
                  <div className="grid grid-cols-2 gap-3">
                    {teamData.management.map(member => <div key={member.id} className={`cursor-pointer p-1 rounded-md ${selectedMember === member.id ? 'ring-2 ring-[#0077be]' : ''}`} onClick={() => setSelectedMember(member.id)}>
                        <img src={member.image} alt={member.name} className="w-full h-24 object-cover rounded-md" />
                        <p className="text-xs text-center mt-1 font-medium truncate">
                          {member.name}
                        </p>
                      </div>)}
                  </div>
                </div>
                {/* Selected member details */}
                {activeMember && <div className="md:w-3/4">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-1/3">
                        <img src={activeMember.image} alt={activeMember.name} className="w-full h-64 object-cover rounded-lg shadow-md" />
                      </div>
                      <div className="md:w-2/3">
                        <h4 className="text-xl font-bold text-gray-800 mb-2">
                          {activeMember.name}
                        </h4>
                        <p className="text-[#ff7e5f] font-medium mb-4">
                          {activeMember.position}
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                          {activeMember.bio}
                        </p>
                      </div>
                    </div>
                  </div>}
              </div>
            </div>}
        </div>
      </div>
    </div>;
};
export default TeamModal;
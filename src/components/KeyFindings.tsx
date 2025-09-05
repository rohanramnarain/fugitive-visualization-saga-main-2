
import { useAnimation } from '@/hooks/useAnimation';
import CheatsByBuilding from './charts/CheatsByBuilding';
import ParticipantsByYear from './charts/ParticipantsByYear';
import CheatingBySubject from './charts/CheatingBySubject';
import SectionTitle from './charts/SectionTitle';
import { cheatingByBuilding, participantsByYear } from '@/data/researchData';

const KeyFindings = () => {
  const { elementRef } = useAnimation({
    threshold: 0.1,
    staggerChildren: true
  });
  
  return (
    <div 
      ref={elementRef}
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="reveal">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold section-heading-center">Key Findings</h2>
          </div>
          <p className="text-sm sm:text-base text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Our research uncovered patterns in how AirDrop is used for academic cheating,
            including locations, participant demographics, and subject distribution.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16">
          <CheatsByBuilding data={cheatingByBuilding} />
          <ParticipantsByYear data={participantsByYear} />
        </div>
        
        <div className="mb-8 sm:mb-12 md:mb-16">
          <SectionTitle 
            title="Cheating Incidents by Subject" 
            description="The distribution of reported AirDrop cheating incidents across academic subjects"
          />
          <div className="max-w-4xl mx-auto">
            <CheatingBySubject />
          </div>
        </div>
      </div>
    </div>
  );
};

export default KeyFindings;

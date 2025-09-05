
import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import RecipientsCountChart from './charts/RecipientsCountChart';
import SectionTitle from './charts/SectionTitle';

const RecipientsCount = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <div 
      ref={sectionRef}
      className="py-20 px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="reveal">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">Recipients Count Analysis</h2>
          </div>
          <p className="text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Analyzing how many recipients are typically involved in each AirDrop transmission, providing insights into the scope of cheating networks.
          </p>
        </div>
        
        <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
          <h3 className="text-xl font-semibold mb-6 text-blue-dark">Recipients Count Distribution</h3>
          <div className="w-full">
            <RecipientsCountChart />
          </div>
          <p className="text-sm mt-6 text-gray-dark">This chart shows how many recipients typically receive each AirDrop transmission, revealing the scope of sharing networks.</p>
        </div>
        
        <div className="mt-12 reveal reveal-delay-200">
          <SectionTitle 
            title="Understanding Recipient Patterns" 
            description="How the number of recipients per transmission affects academic integrity"
          />
          <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl shadow-md border border-blue-light/20 mt-6">
            <p className="text-gray-dark text-sm sm:text-base">
              The majority of transmissions are sent to just one recipient, which suggests that targeted sharing is more common than broadcast cheating. Transmissions to two or three recipients indicate the existence of small, trusted cheating circles among students. Few transmissions reach four or more recipients, demonstrating that most students prefer to limit exposure when sharing academic materials improperly. Because one-to-one sharing is so prevalent, interventions should focus on breaking individual cheating relationships instead of targeting large networks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipientsCount;


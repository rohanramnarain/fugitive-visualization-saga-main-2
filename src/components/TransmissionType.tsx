
import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import TransmissionTypeChart from './charts/TransmissionTypeChart';
import SectionTitle from './charts/SectionTitle';

const TransmissionType = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <div 
      ref={sectionRef}
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="reveal">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">Transmission Type Analysis</h2>
          </div>
          <p className="text-sm sm:text-base text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Understanding how students exchange information through AirDrop reveals patterns in academic dishonesty and collaboration networks.
          </p>
        </div>
        
        <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-4 sm:p-6 md:p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-blue-dark">Transmission Type Distribution</h3>
          <div className="w-full h-[240px] sm:h-[280px]">
            <TransmissionTypeChart />
          </div>
          <p className="text-xs sm:text-sm mt-4 sm:mt-6 text-gray-dark">Analysis of AirDrop transmissions, categorized as 'OneWay' (unidirectional) or 'TwoWay' (bidirectional) exchanges between students.</p>
        </div>
        
        <div className="mt-8 sm:mt-10 md:mt-12 reveal reveal-delay-200">
          <SectionTitle 
            title="Understanding Transmission Types" 
            description="How transmission types impact academic integrity and collaboration"
          />
          <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-4 sm:p-6 md:p-8 rounded-2xl shadow-md border border-blue-light/20 mt-4 sm:mt-6">
            <p className="text-sm sm:text-base text-gray-dark">
              The analysis identifies two key forms of transmissions within the AirDrop cheating network. OneWay transmissions are cases where a student shares answers or materials without receiving anything in return, pointing to the existence of distinct "answer provider" roles. In contrast, TwoWay transmissions reflect reciprocal exchanges in which both students share materials, suggesting more collaborative or mutually beneficial relationships. The prevalence of OneWay transmissions signals that certain students consistently supply answers rather than participate in true collaboration, highlighting the network's asymmetric nature. Recognizing these patterns enables educators to design more effective interventions for academic integrity by tailoring their strategies to the unique dynamics of each type of exchange.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransmissionType;


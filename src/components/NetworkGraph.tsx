
import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import NetworkAnalysis from './charts/NetworkAnalysis';
import SectionTitle from './charts/SectionTitle';

const NetworkGraph = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <div 
      ref={sectionRef}
      className="py-20 px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="reveal">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">Network Structure Insights</h2>
          </div>
          <p className="text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Analysis of key network features in the AirDrop cheating ecosystem, showing the distribution of different connection types. Research conducted by <span className="font-semibold">Rohan Ramnarain</span> as part of DATA 74000 at CUNY.
          </p>
        </div>
        <NetworkAnalysis />
      </div>
    </div>
  );
};

export default NetworkGraph;

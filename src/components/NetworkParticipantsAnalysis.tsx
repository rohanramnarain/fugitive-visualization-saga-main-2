
import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import NetworkParticipantsChart from './charts/NetworkParticipantsChart';
import SectionTitle from './charts/SectionTitle';
import { networkStats } from '@/data/researchData';

const NetworkParticipantsAnalysis = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <section 
      ref={sectionRef}
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="reveal">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">
              Network Participant Analysis
            </h2>
          </div>
          <p className="text-sm sm:text-base text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Understanding the demographics and behavior patterns of the {networkStats.totalParticipants} participants identified in the AirDrop cheating network.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 mb-8 sm:mb-12 md:mb-16">
          <div className="glass p-4 sm:p-6 md:p-8 rounded-2xl reveal reveal-delay-200 shadow-md border border-blue-light/20">
            <SectionTitle 
              title="Participant Activity Levels" 
              description="Analysis of how active each participant is in sharing materials within the network. The horizontal axis shows the number of materials shared."
            />
            <div className="h-[340px] sm:h-[360px] mt-4">
              <NetworkParticipantsChart />
            </div>
          </div>
          
          <div className="glass p-4 sm:p-6 md:p-8 rounded-2xl reveal reveal-delay-300 shadow-md border border-blue-light/20">
            <SectionTitle 
              title="Key Insights on Participants" 
              description="Analysis of behavior patterns among the 17 identified participants in the AirDrop network."
            />
            <div className="space-y-3 sm:space-y-4 mt-4 sm:mt-8">
              <div className="p-3 sm:p-4 bg-white/50 rounded-lg border border-blue-light/10">
                <h4 className="font-medium text-blue-dark mb-1 sm:mb-2">High Activity ({Math.round(networkStats.highActivityParticipants/networkStats.totalParticipants*100)}%)</h4>
                <p className="text-xs sm:text-sm text-gray-dark">{networkStats.highActivityParticipants} participants are highly active, sharing materials with 5+ peers and serving as central nodes in the network.</p>
              </div>
              
              <div className="p-3 sm:p-4 bg-white/50 rounded-lg border border-blue-light/10">
                <h4 className="font-medium text-blue-dark mb-1 sm:mb-2">Medium Activity ({Math.round(networkStats.mediumActivityParticipants/networkStats.totalParticipants*100)}%)</h4>
                <p className="text-xs sm:text-sm text-gray-dark">{networkStats.mediumActivityParticipants} participants show moderate activity, typically sharing with 2-4 peers and acting as bridge connectors between clusters.</p>
              </div>
              
              <div className="p-3 sm:p-4 bg-white/50 rounded-lg border border-blue-light/10">
                <h4 className="font-medium text-blue-dark mb-1 sm:mb-2">Low Activity ({Math.round(networkStats.lowActivityParticipants/networkStats.totalParticipants*100)}%)</h4>
                <p className="text-xs sm:text-sm text-gray-dark">{networkStats.lowActivityParticipants} participants demonstrate minimal sharing behavior, typically engaging with only 1 other peer in isolated exchanges.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NetworkParticipantsAnalysis;

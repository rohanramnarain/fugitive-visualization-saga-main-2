import { useAnimation } from '@/hooks/useAnimation';
import CollaborationNetworkGraph from './CollaborationNetworkGraph';
import SectionTitle from './charts/SectionTitle';

const CollaborationNetwork = () => {
  const { elementRef } = useAnimation({
    threshold: 0.1,
    staggerChildren: true,
    staggerDelay: 200
  });
  
  return (
    <div 
      ref={elementRef}
      className="py-20 px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="reveal">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">Collaboration Network Analysis</h2>
          </div>
          <p className="text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Visualization of the relationships between participants in the AirDrop cheating ecosystem,
            showing how information and test materials flow between students.
          </p>
        </div>
        
        <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
          <h3 className="text-xl font-semibold mb-6 text-blue-dark">Collaboration Network Graph</h3>
          <div className="w-full">
            <CollaborationNetworkGraph />
          </div>
          <p className="text-sm mt-6 text-gray-dark">A network visualization depicting who 'sends' answers to whom, showing the flow of shared test materials through the AirDrop ecosystem. Nodes represent individual students, and edges represent the direction of information sharing.</p>
        </div>
        
        <div className="mt-12 reveal reveal-delay-200">
          <SectionTitle 
            title="Understanding the Network" 
            description="Key patterns and structures identified in the collaboration network"
          />
          <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl shadow-md border border-blue-light/20 mt-6">
            <p className="text-gray-dark">
              The collaboration network reveals several distinct structures. Central nodes emerge as students who distribute materials to multiple peers, acting as key hubs within the network. Some students function as bridging nodes by connecting otherwise separate groups, thereby facilitating information flow across different social circles. Isolated pairs represent direct, one-to-one exchanges that operate independently of the larger network. Finally, there are dense clusters made up of tightly connected groups of students who regularly share materials among themselves.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollaborationNetwork;

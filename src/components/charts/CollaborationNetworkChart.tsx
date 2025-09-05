
import CollaborationNetworkGraph from '../CollaborationNetworkGraph';

const CollaborationNetworkChart = () => {
  return (
    <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
      <h3 className="text-xl font-semibold mb-6 text-blue-dark">Network Preview</h3>
      <div className="w-full h-[250px]">
        <CollaborationNetworkGraph />
      </div>
      <p className="text-sm mt-6 text-gray-dark">Preview of the collaboration network visualization. See the full network analysis section for more details.</p>
    </div>
  );
};

export default CollaborationNetworkChart;

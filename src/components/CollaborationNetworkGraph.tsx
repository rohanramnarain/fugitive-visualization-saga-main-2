
import { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  NodeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { initialNodes, initialEdges } from '@/data/networkGraphData';
import CollaboratorNode from './network/CollaboratorNode';

const CollaborationNetworkGraph = () => {
  // Define custom node types
  const nodeTypes: NodeTypes = useMemo(() => ({ 
    collaborator: CollaboratorNode 
  }), []);

  // Process nodes to use the custom node type
  const processedNodes = useMemo(() => 
    initialNodes.map(node => ({
      ...node,
      type: 'collaborator',
    })), 
  []);

  const [nodes, setNodes, onNodesChange] = useNodesState(processedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-[400px] w-full rounded-lg overflow-hidden border border-blue-light/20">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-right"
        proOptions={{ hideAttribution: true }}
        style={{ backgroundColor: '#f8fafc' }}
      >
        <Controls showInteractive={false} className="!bottom-2 !right-2 !top-auto" />
        <Background color="#9E9E9E" gap={16} />
      </ReactFlow>
    </div>
  );
};

export default CollaborationNetworkGraph;

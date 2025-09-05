
import { Node, Edge, MarkerType } from '@xyflow/react';

// Node styling constants
const DEFAULT_NODE_STYLE = {
  backgroundColor: '#D3E4FD',
  borderRadius: '50%',
  width: 40,
  height: 40,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
};

// Edge styling constants
const DEFAULT_EDGE_STYLE = {
  stroke: '#9E9E9E'
};

export const initialNodes: Node[] = [
  { id: '1', position: { x: 200, y: 200 }, data: { label: '1' }, style: DEFAULT_NODE_STYLE },
  { id: '2', position: { x: 100, y: 300 }, data: { label: '2' }, style: DEFAULT_NODE_STYLE },
  { id: '3', position: { x: 50, y: 350 }, data: { label: '3' }, style: DEFAULT_NODE_STYLE },
  { id: '4', position: { x: 250, y: 250 }, data: { label: '4' }, style: DEFAULT_NODE_STYLE },
  { id: '5', position: { x: 450, y: 150 }, data: { label: '5' }, style: DEFAULT_NODE_STYLE },
  { id: '6', position: { x: 150, y: 250 }, data: { label: '6' }, style: DEFAULT_NODE_STYLE },
  { id: '7', position: { x: 200, y: 400 }, data: { label: '7' }, style: DEFAULT_NODE_STYLE },
  { id: '8', position: { x: 300, y: 200 }, data: { label: '8' }, style: DEFAULT_NODE_STYLE },
  { id: '9', position: { x: 150, y: 300 }, data: { label: '9' }, style: DEFAULT_NODE_STYLE },
  { id: '10', position: { x: 350, y: 150 }, data: { label: '10' }, style: DEFAULT_NODE_STYLE },
  { id: '11', position: { x: 250, y: 450 }, data: { label: '11' }, style: DEFAULT_NODE_STYLE },
  { id: '12', position: { x: 200, y: 100 }, data: { label: '12' }, style: DEFAULT_NODE_STYLE },
  { id: '13', position: { x: 250, y: 150 }, data: { label: '13' }, style: DEFAULT_NODE_STYLE },
  { id: '14', position: { x: 300, y: 250 }, data: { label: '14' }, style: DEFAULT_NODE_STYLE },
  { id: '15', position: { x: 250, y: 300 }, data: { label: '15' }, style: DEFAULT_NODE_STYLE },
  { id: '16', position: { x: 400, y: 200 }, data: { label: '16' }, style: DEFAULT_NODE_STYLE },
  { id: '17', position: { x: 400, y: 100 }, data: { label: '17' }, style: DEFAULT_NODE_STYLE },
];

export const initialEdges: Edge[] = [
  { id: 'e1-12', source: '1', target: '12', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e2-9', source: '2', target: '9', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e2-3', source: '2', target: '3', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e4-14', source: '4', target: '14', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e5-16', source: '5', target: '16', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e6-9', source: '6', target: '9', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e7-11', source: '7', target: '11', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e8-16', source: '8', target: '16', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e9-4', source: '9', target: '4', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e10-17', source: '10', target: '17', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e10-16', source: '10', target: '16', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e12-13', source: '12', target: '13', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e13-10', source: '13', target: '10', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e1-6', source: '1', target: '6', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e13-8', source: '13', target: '8', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e15-7', source: '15', target: '7', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e1-9', source: '1', target: '9', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e4-8', source: '4', target: '8', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e15-14', source: '15', target: '14', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e14-16', source: '14', target: '16', animated: false, style: DEFAULT_EDGE_STYLE, markerEnd: { type: MarkerType.ArrowClosed } },
];

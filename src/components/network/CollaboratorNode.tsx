
import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '@/lib/utils';

interface CollaboratorNodeProps {
  data: {
    label: string;
  };
  selected?: boolean;
}

const CollaboratorNode = ({ data, selected }: CollaboratorNodeProps) => {
  return (
    <div 
      className={cn(
        "flex items-center justify-center rounded-full bg-blue-100 w-10 h-10 text-sm font-medium transition-shadow",
        selected && "ring-2 ring-blue-500"
      )}
    >
      <Handle type="target" position={Position.Top} className="!bg-blue-300 !w-2 !h-2" />
      {data.label}
      <Handle type="source" position={Position.Bottom} className="!bg-blue-300 !w-2 !h-2" />
    </div>
  );
};

export default memo(CollaboratorNode);

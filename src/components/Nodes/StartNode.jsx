import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Play } from 'lucide-react';
import './Nodes.css';

/**
 * Start Node – workflow entry point.
 * Has only a source handle (bottom).
 */
function StartNodeComponent({ data, selected }) {
  const metaCount = data.metadata?.length || 0;

  return (
    <div className={`workflow-node start-node ${selected ? 'selected' : ''}`}>
      <div className="node-header">
        <div className="node-icon">
          <Play />
        </div>
        <span className="node-title">{data.title || 'Start'}</span>
        <span className="node-type-badge">START</span>
      </div>
      {metaCount > 0 && (
        <div className="node-body">
          <div className="node-badge">
            {metaCount} metadata {metaCount === 1 ? 'entry' : 'entries'}
          </div>
        </div>
      )}
      <Handle type="source" position={Position.Bottom} id="source" />
    </div>
  );
}

export const StartNode = memo(StartNodeComponent);

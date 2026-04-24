import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Zap } from 'lucide-react';
import './Nodes.css';

/**
 * Automated Step Node – system-triggered actions.
 * Has both source (bottom) and target (top) handles.
 */
function AutomatedStepNodeComponent({ data, selected }) {
  return (
    <div className={`workflow-node automated-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} id="target" />
      <div className="node-header">
        <div className="node-icon">
          <Zap />
        </div>
        <span className="node-title">{data.title || 'Automated Step'}</span>
        <span className="node-type-badge">AUTO</span>
      </div>
      <div className="node-body">
        {data.actionId && (
          <div className="node-badge">
            <Zap style={{ width: 10, height: 10 }} /> {data.actionId.replace(/_/g, ' ')}
          </div>
        )}
        {!data.actionId && (
          <div className="node-detail" style={{ opacity: 0.5, fontStyle: 'italic' }}>
            No action configured
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} id="source" />
    </div>
  );
}

export const AutomatedStepNode = memo(AutomatedStepNodeComponent);

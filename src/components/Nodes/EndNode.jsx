import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Flag, FileText } from 'lucide-react';
import './Nodes.css';

/**
 * End Node – workflow completion.
 * Has only a target handle (top).
 */
function EndNodeComponent({ data, selected }) {
  return (
    <div className={`workflow-node end-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} id="target" />
      <div className="node-header">
        <div className="node-icon">
          <Flag />
        </div>
        <span className="node-title">{data.title || 'End'}</span>
        <span className="node-type-badge">END</span>
      </div>
      <div className="node-body">
        {data.endMessage && (
          <div className="node-detail" style={{ opacity: 0.7 }}>
            {data.endMessage.substring(0, 40)}
            {data.endMessage.length > 40 ? '…' : ''}
          </div>
        )}
        {data.showSummary && (
          <div className="node-badge">
            <FileText style={{ width: 10, height: 10 }} /> Summary enabled
          </div>
        )}
      </div>
    </div>
  );
}

export const EndNode = memo(EndNodeComponent);

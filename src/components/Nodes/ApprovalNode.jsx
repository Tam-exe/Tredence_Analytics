import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { ShieldCheck } from 'lucide-react';
import './Nodes.css';

/**
 * Approval Node – manager or HR approval step.
 * Has both source (bottom) and target (top) handles.
 */
function ApprovalNodeComponent({ data, selected }) {
  return (
    <div className={`workflow-node approval-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} id="target" />
      <div className="node-header">
        <div className="node-icon">
          <ShieldCheck />
        </div>
        <span className="node-title">{data.title || 'Approval'}</span>
        <span className="node-type-badge">APPROVAL</span>
      </div>
      <div className="node-body">
        {data.approverRole && (
          <div className="node-detail">
            <ShieldCheck /> {data.approverRole}
          </div>
        )}
        {data.autoApproveThreshold > 0 && (
          <div className="node-badge">
            Auto-approve: {data.autoApproveThreshold}%
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} id="source" />
    </div>
  );
}

export const ApprovalNode = memo(ApprovalNodeComponent);

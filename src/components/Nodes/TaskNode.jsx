import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { ClipboardList, User, Calendar } from 'lucide-react';
import './Nodes.css';

/**
 * Task Node – human task step.
 * Has both source (bottom) and target (top) handles.
 */
function TaskNodeComponent({ data, selected }) {
  return (
    <div className={`workflow-node task-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} id="target" />
      <div className="node-header">
        <div className="node-icon">
          <ClipboardList />
        </div>
        <span className="node-title">{data.title || 'Task'}</span>
        <span className="node-type-badge">TASK</span>
      </div>
      <div className="node-body">
        {data.assignee && (
          <div className="node-detail">
            <User /> {data.assignee}
          </div>
        )}
        {data.dueDate && (
          <div className="node-detail">
            <Calendar /> {data.dueDate}
          </div>
        )}
        {!data.assignee && !data.dueDate && data.description && (
          <div className="node-detail" style={{ opacity: 0.7 }}>
            {data.description.substring(0, 40)}
            {data.description.length > 40 ? '…' : ''}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} id="source" />
    </div>
  );
}

export const TaskNode = memo(TaskNodeComponent);

import { X, Trash2, Play, ClipboardList, ShieldCheck, Zap, Flag } from 'lucide-react';
import { useNodeEditor } from '../../hooks/useNodeEditor';
import { useWorkflowContext } from '../../context/WorkflowContext';
import { NODE_TYPES, NODE_LABELS } from '../../utils/constants';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';
import './NodeForms.css';

/** Map node types to their icon components */
const NODE_ICONS = {
  [NODE_TYPES.START]: Play,
  [NODE_TYPES.TASK]: ClipboardList,
  [NODE_TYPES.APPROVAL]: ShieldCheck,
  [NODE_TYPES.AUTOMATED_STEP]: Zap,
  [NODE_TYPES.END]: Flag,
};

/** Map node types to their icon background colors */
const ICON_COLORS = {
  [NODE_TYPES.START]: { bg: 'rgba(16, 185, 129, 0.2)', color: '#34d399' },
  [NODE_TYPES.TASK]: { bg: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa' },
  [NODE_TYPES.APPROVAL]: { bg: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24' },
  [NODE_TYPES.AUTOMATED_STEP]: { bg: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa' },
  [NODE_TYPES.END]: { bg: 'rgba(239, 68, 68, 0.2)', color: '#f87171' },
};

/**
 * NodeFormPanel is the right-side editing panel.
 * It routes to the correct form component based on the selected node type.
 */
export function NodeFormPanel() {
  const { selectedNode, formData, updateField, updateFields, closeEditor, isOpen } =
    useNodeEditor();
  const { deleteNode } = useWorkflowContext();

  if (!isOpen || !selectedNode) return null;

  const nodeType = selectedNode.type;
  const IconComponent = NODE_ICONS[nodeType] || Play;
  const iconColors = ICON_COLORS[nodeType] || ICON_COLORS[NODE_TYPES.START];

  const handleDelete = () => {
    deleteNode(selectedNode.id);
  };

  /** Render the appropriate form based on node type */
  const renderForm = () => {
    const commonProps = { formData, updateField, updateFields };

    switch (nodeType) {
      case NODE_TYPES.START:
        return <StartNodeForm {...commonProps} />;
      case NODE_TYPES.TASK:
        return <TaskNodeForm {...commonProps} />;
      case NODE_TYPES.APPROVAL:
        return <ApprovalNodeForm {...commonProps} />;
      case NODE_TYPES.AUTOMATED_STEP:
        return <AutomatedStepNodeForm {...commonProps} />;
      case NODE_TYPES.END:
        return <EndNodeForm {...commonProps} />;
      default:
        return <p style={{ color: '#94a3b8' }}>Unknown node type.</p>;
    }
  };

  return (
    <div className="node-form-panel" id="node-form-panel">
      <div className="form-panel-header">
        <div className="form-panel-header-left">
          <div
            className="form-panel-type-icon"
            style={{ background: iconColors.bg, color: iconColors.color }}
          >
            <IconComponent />
          </div>
          <span className="form-panel-type-label">
            {NODE_LABELS[nodeType] || 'Node'} Configuration
          </span>
        </div>
        <button className="form-panel-close" onClick={closeEditor} title="Close panel">
          <X size={16} />
        </button>
      </div>

      <div className="form-panel-body">{renderForm()}</div>

      <div className="form-panel-footer">
        <button className="form-panel-delete-btn" onClick={handleDelete}>
          <Trash2 size={14} />
          Delete Node
        </button>
      </div>
    </div>
  );
}

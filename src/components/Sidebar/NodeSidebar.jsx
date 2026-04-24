import { useRef } from 'react';
import { Play, ClipboardList, ShieldCheck, Zap, Flag, Download, Upload } from 'lucide-react';
import { SIDEBAR_NODES, NODE_TYPES } from '../../utils/constants';
import { useWorkflow } from '../../hooks/useWorkflow';
import './NodeSidebar.css';

/** Map node types to icon components */
const NODE_ICONS = {
  [NODE_TYPES.START]: Play,
  [NODE_TYPES.TASK]: ClipboardList,
  [NODE_TYPES.APPROVAL]: ShieldCheck,
  [NODE_TYPES.AUTOMATED_STEP]: Zap,
  [NODE_TYPES.END]: Flag,
};

/** Map node types to icon colors */
const ICON_STYLES = {
  [NODE_TYPES.START]: { bg: 'rgba(16, 185, 129, 0.15)', color: '#34d399' },
  [NODE_TYPES.TASK]: { bg: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' },
  [NODE_TYPES.APPROVAL]: { bg: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' },
  [NODE_TYPES.AUTOMATED_STEP]: { bg: 'rgba(139, 92, 246, 0.15)', color: '#a78bfa' },
  [NODE_TYPES.END]: { bg: 'rgba(239, 68, 68, 0.15)', color: '#f87171' },
};

/**
 * NodeSidebar – left panel with draggable node cards
 * and export/import actions.
 */
export function NodeSidebar() {
  const { exportWorkflow, importWorkflow } = useWorkflow();
  const fileInputRef = useRef(null);

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleImport = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result);
        const result = importWorkflow(json);
        if (!result.success) {
          alert('Import failed: ' + result.error);
        }
      } catch {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
    // Reset so the same file can be imported again
    event.target.value = '';
  };

  // Group sidebar nodes
  const groups = {};
  SIDEBAR_NODES.forEach((node) => {
    if (!groups[node.group]) {
      groups[node.group] = [];
    }
    groups[node.group].push(node);
  });

  return (
    <div className="node-sidebar" id="node-sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Node Palette</h2>
        <p className="sidebar-subtitle">Drag nodes to the canvas</p>
      </div>

      <div className="sidebar-body">
        {Object.entries(groups).map(([groupName, groupNodes]) => (
          <div key={groupName}>
            <div className="sidebar-group-label">{groupName}</div>
            {groupNodes.map((nodeDef) => {
              const IconComponent = NODE_ICONS[nodeDef.type];
              const iconStyle = ICON_STYLES[nodeDef.type];
              return (
                <div
                  key={nodeDef.type}
                  className="sidebar-node-card"
                  draggable
                  onDragStart={(e) => onDragStart(e, nodeDef.type)}
                >
                  <div
                    className="sidebar-node-icon"
                    style={{ background: iconStyle.bg, color: iconStyle.color }}
                  >
                    <IconComponent />
                  </div>
                  <div className="sidebar-node-info">
                    <div className="sidebar-node-label">{nodeDef.label}</div>
                    <div className="sidebar-node-desc">{nodeDef.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <button className="sidebar-action-btn" onClick={exportWorkflow} title="Export workflow as JSON">
          <Download size={14} />
          Export JSON
        </button>
        <button
          className="sidebar-action-btn"
          onClick={() => fileInputRef.current?.click()}
          title="Import workflow from JSON"
        >
          <Upload size={14} />
          Import JSON
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          style={{ display: 'none' }}
          onChange={handleImport}
        />
      </div>
    </div>
  );
}

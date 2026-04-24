import { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { nodeTypes } from '../Nodes/nodeTypes';
import { useWorkflowContext } from '../../context/WorkflowContext';
import { useWorkflow } from '../../hooks/useWorkflow';
import { NODE_TYPES } from '../../utils/constants';
import './WorkflowCanvas.css';

/** MiniMap node color mapping */
const miniMapNodeColor = (node) => {
  const colors = {
    [NODE_TYPES.START]: '#10b981',
    [NODE_TYPES.TASK]: '#3b82f6',
    [NODE_TYPES.APPROVAL]: '#f59e0b',
    [NODE_TYPES.AUTOMATED_STEP]: '#8b5cf6',
    [NODE_TYPES.END]: '#ef4444',
  };
  return colors[node.type] || '#64748b';
};

/**
 * WorkflowCanvas – the main React Flow canvas area.
 * Handles drag-and-drop, connections, selection, and node rendering.
 */
export function WorkflowCanvas() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onNodeClick,
    deselectNode,
  } = useWorkflowContext();

  const { createNode } = useWorkflow();
  const reactFlowWrapper = useRef(null);
  const reactFlowInstance = useRef(null);

  /** Handle drop from sidebar */
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const nodeType = event.dataTransfer.getData('application/reactflow');
      if (!nodeType) return;

      // Get canvas position from screen coordinates
      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.current.screenToFlowPosition({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      createNode(nodeType, position);
    },
    [createNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onInit = useCallback((instance) => {
    reactFlowInstance.current = instance;
  }, []);

  /** Click on canvas background deselects node */
  const onPaneClick = useCallback(() => {
    deselectNode();
  }, [deselectNode]);

  return (
    <div className="workflow-canvas-wrapper" ref={reactFlowWrapper} id="workflow-canvas">
      {nodes.length === 0 && (
        <div className="canvas-empty-state">
          <h3>Drop nodes here to start</h3>
          <p>Drag node types from the left sidebar onto the canvas</p>
        </div>
      )}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onInit={onInit}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        fitView
        snapToGrid
        snapGrid={[15, 15]}
        deleteKeyCode={['Backspace', 'Delete']}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: true,
          style: { stroke: '#475569', strokeWidth: 2 },
        }}
        connectionLineStyle={{ stroke: '#6366f1', strokeWidth: 2 }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#1e293b" />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={miniMapNodeColor}
          maskColor="rgba(0, 0, 0, 0.6)"
          style={{ width: 160, height: 100 }}
        />
      </ReactFlow>
    </div>
  );
}

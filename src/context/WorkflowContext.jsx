import { createContext, useContext, useCallback, useState } from 'react';
import { applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import { NODE_TYPES } from '../utils/constants';

const WorkflowContext = createContext(null);

/**
 * WorkflowProvider manages the global state for the workflow canvas:
 * nodes, edges, selected node, and all mutation functions.
 */
export function WorkflowProvider({ children }) {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);

  /** Apply React Flow node changes (drag, select, remove) */
  const onNodesChange = useCallback(
    (changes) => {
      setNodes((nds) => applyNodeChanges(changes, nds));
      // If a node is removed, deselect it
      const removeChanges = changes.filter((c) => c.type === 'remove');
      if (removeChanges.length > 0) {
        setSelectedNode((prev) => {
          if (prev && removeChanges.some((c) => c.id === prev.id)) {
            return null;
          }
          return prev;
        });
      }
    },
    []
  );

  /** Apply React Flow edge changes (select, remove) */
  const onEdgesChange = useCallback(
    (changes) => {
      setEdges((eds) => applyEdgeChanges(changes, eds));
    },
    []
  );

  /** Handle new edge connection with validation */
  const onConnect = useCallback(
    (connection) => {
      // Prevent connecting from End nodes
      const sourceNode = nodes.find((n) => n.id === connection.source);
      if (sourceNode && sourceNode.type === NODE_TYPES.END) return;

      // Prevent connecting to Start nodes
      const targetNode = nodes.find((n) => n.id === connection.target);
      if (targetNode && targetNode.type === NODE_TYPES.START) return;

      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#64748b', strokeWidth: 2 },
          },
          eds
        )
      );
    },
    [nodes]
  );

  /** Update the data payload of a specific node */
  const updateNodeData = useCallback((nodeId, newData) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          const updated = { ...node, data: { ...node.data, ...newData } };
          return updated;
        }
        return node;
      })
    );
    // Also update selectedNode if it matches
    setSelectedNode((prev) => {
      if (prev && prev.id === nodeId) {
        return { ...prev, data: { ...prev.data, ...newData } };
      }
      return prev;
    });
  }, []);

  /** Add a new node to the canvas */
  const addNode = useCallback((node) => {
    setNodes((nds) => [...nds, node]);
  }, []);

  /** Delete a node and its connected edges */
  const deleteNode = useCallback(
    (nodeId) => {
      setNodes((nds) => nds.filter((n) => n.id !== nodeId));
      setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
      setSelectedNode((prev) => (prev && prev.id === nodeId ? null : prev));
    },
    []
  );

  /** Handle node click → select for editing */
  const onNodeClick = useCallback(
    (_event, node) => {
      setSelectedNode(node);
    },
    []
  );

  /** Close the editor panel */
  const deselectNode = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const value = {
    nodes,
    edges,
    selectedNode,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onNodeClick,
    updateNodeData,
    addNode,
    deleteNode,
    setSelectedNode,
    deselectNode,
  };

  return <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>;
}

/**
 * Hook to access the workflow context.
 */
export function useWorkflowContext() {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error('useWorkflowContext must be used within a WorkflowProvider');
  }
  return context;
}

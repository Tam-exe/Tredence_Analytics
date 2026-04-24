import { useCallback } from 'react';
import { useWorkflowContext } from '../context/WorkflowContext';
import { DEFAULT_NODE_DATA } from '../utils/constants';
import { serializeWorkflow, deserializeWorkflow, downloadJSON } from '../utils/serialization';
import { validateWorkflow, getNodeValidationErrors } from '../utils/validation';

let nodeIdCounter = 0;

/**
 * Hook providing workflow-level operations:
 * - Adding nodes (from drag-and-drop)
 * - Exporting/Importing workflow JSON
 * - Validation
 */
export function useWorkflow() {
  const { nodes, edges, addNode, setNodes, setEdges } = useWorkflowContext();

  /** Generate a unique node ID */
  const generateNodeId = useCallback(() => {
    nodeIdCounter += 1;
    return `node_${Date.now()}_${nodeIdCounter}`;
  }, []);

  /** Create and add a new node of the given type at the specified position */
  const createNode = useCallback(
    (type, position) => {
      const data = { ...(DEFAULT_NODE_DATA[type] || {}) };
      const newNode = {
        id: generateNodeId(),
        type,
        position,
        data,
      };
      addNode(newNode);
      return newNode;
    },
    [addNode, generateNodeId]
  );

  /** Export current workflow as JSON file */
  const exportWorkflow = useCallback(() => {
    const data = serializeWorkflow(nodes, edges);
    downloadJSON(data, `hr-workflow-${Date.now()}.json`);
  }, [nodes, edges]);

  /** Import workflow from JSON object */
  const importWorkflow = useCallback(
    (workflowJson) => {
      try {
        const { nodes: newNodes, edges: newEdges } = deserializeWorkflow(workflowJson);
        setNodes(newNodes);
        setEdges(newEdges);
        return { success: true };
      } catch (err) {
        return { success: false, error: err.message };
      }
    },
    [setNodes, setEdges]
  );

  /** Validate the current workflow */
  const validate = useCallback(() => {
    return validateWorkflow(nodes, edges);
  }, [nodes, edges]);

  /** Get per-node validation errors */
  const getNodeErrors = useCallback(() => {
    return getNodeValidationErrors(nodes, edges);
  }, [nodes, edges]);

  return {
    createNode,
    exportWorkflow,
    importWorkflow,
    validate,
    getNodeErrors,
  };
}

import { useState, useCallback, useEffect } from 'react';
import { useWorkflowContext } from '../context/WorkflowContext';

/**
 * Hook for managing the selected node's edit form state.
 * Syncs local form state ↔ workflow context.
 */
export function useNodeEditor() {
  const { selectedNode, updateNodeData, deselectNode } = useWorkflowContext();
  const [formData, setFormData] = useState({});

  // When the selected node changes, populate form with its data
  useEffect(() => {
    if (selectedNode) {
      setFormData({ ...selectedNode.data });
    } else {
      setFormData({});
    }
  }, [selectedNode?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Update a single field in the form */
  const updateField = useCallback(
    (field, value) => {
      setFormData((prev) => {
        const next = { ...prev, [field]: value };
        // Immediately sync to workflow context
        if (selectedNode) {
          updateNodeData(selectedNode.id, { [field]: value });
        }
        return next;
      });
    },
    [selectedNode, updateNodeData]
  );

  /** Update multiple fields at once */
  const updateFields = useCallback(
    (updates) => {
      setFormData((prev) => {
        const next = { ...prev, ...updates };
        if (selectedNode) {
          updateNodeData(selectedNode.id, updates);
        }
        return next;
      });
    },
    [selectedNode, updateNodeData]
  );

  /** Close the editor panel */
  const closeEditor = useCallback(() => {
    deselectNode();
  }, [deselectNode]);

  return {
    selectedNode,
    formData,
    updateField,
    updateFields,
    closeEditor,
    isOpen: !!selectedNode,
  };
}

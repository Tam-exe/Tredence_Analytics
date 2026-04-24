/**
 * Serializes the workflow graph to a portable JSON format.
 *
 * @param {Array} nodes - React Flow nodes
 * @param {Array} edges - React Flow edges
 * @returns {Object} Serialized workflow object
 */
export function serializeWorkflow(nodes, edges) {
  return {
    version: '1.0',
    createdAt: new Date().toISOString(),
    nodes: nodes.map((node) => ({
      id: node.id,
      type: node.type,
      position: node.position,
      data: { ...node.data },
    })),
    edges: edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle || null,
      targetHandle: edge.targetHandle || null,
    })),
  };
}

/**
 * Deserializes a workflow JSON back into React Flow nodes & edges.
 *
 * @param {Object} workflow - Serialized workflow object
 * @returns {{ nodes: Array, edges: Array }}
 */
export function deserializeWorkflow(workflow) {
  if (!workflow || !workflow.nodes || !workflow.edges) {
    throw new Error('Invalid workflow JSON format');
  }

  const nodes = workflow.nodes.map((node) => ({
    id: node.id,
    type: node.type,
    position: node.position,
    data: { ...node.data },
  }));

  const edges = workflow.edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    sourceHandle: edge.sourceHandle,
    targetHandle: edge.targetHandle,
    type: 'smoothstep',
    animated: true,
  }));

  return { nodes, edges };
}

/**
 * Downloads data as a JSON file.
 *
 * @param {Object} data - Data to export
 * @param {string} filename - File name
 */
export function downloadJSON(data, filename = 'workflow.json') {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

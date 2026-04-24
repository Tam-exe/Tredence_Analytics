import { NODE_TYPES } from './constants';

/**
 * Validates the workflow graph structure.
 * Returns an object with `valid` boolean and `errors` array.
 *
 * @param {Array} nodes - React Flow nodes
 * @param {Array} edges - React Flow edges
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateWorkflow(nodes, edges) {
  const errors = [];

  // 1. Must have at least one Start node
  const startNodes = nodes.filter((n) => n.type === NODE_TYPES.START);
  if (startNodes.length === 0) {
    errors.push('Workflow must have at least one Start node.');
  }
  if (startNodes.length > 1) {
    errors.push('Workflow should have only one Start node.');
  }

  // 2. Must have at least one End node
  const endNodes = nodes.filter((n) => n.type === NODE_TYPES.END);
  if (endNodes.length === 0) {
    errors.push('Workflow must have at least one End node.');
  }

  // 3. Start node must not have incoming edges
  startNodes.forEach((sn) => {
    const incoming = edges.filter((e) => e.target === sn.id);
    if (incoming.length > 0) {
      errors.push(`Start node "${sn.data.title}" should not have incoming connections.`);
    }
  });

  // 4. End node must not have outgoing edges
  endNodes.forEach((en) => {
    const outgoing = edges.filter((e) => e.source === en.id);
    if (outgoing.length > 0) {
      errors.push(`End node "${en.data.title}" should not have outgoing connections.`);
    }
  });

  // 5. All non-start nodes should have at least one incoming edge
  nodes.forEach((node) => {
    if (node.type === NODE_TYPES.START) return;
    const incoming = edges.filter((e) => e.target === node.id);
    if (incoming.length === 0) {
      errors.push(`Node "${node.data.title}" (${node.type}) has no incoming connections.`);
    }
  });

  // 6. All non-end nodes should have at least one outgoing edge
  nodes.forEach((node) => {
    if (node.type === NODE_TYPES.END) return;
    const outgoing = edges.filter((e) => e.source === node.id);
    if (outgoing.length === 0) {
      errors.push(`Node "${node.data.title}" (${node.type}) has no outgoing connections.`);
    }
  });

  // 7. Cycle detection via DFS
  if (detectCycle(nodes, edges)) {
    errors.push('Workflow contains a cycle. Workflows must be acyclic (DAG).');
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Detects cycles in the directed graph using DFS.
 *
 * @param {Array} nodes
 * @param {Array} edges
 * @returns {boolean} true if cycle exists
 */
function detectCycle(nodes, edges) {
  const adjacency = {};
  nodes.forEach((n) => {
    adjacency[n.id] = [];
  });
  edges.forEach((e) => {
    if (adjacency[e.source]) {
      adjacency[e.source].push(e.target);
    }
  });

  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = {};
  nodes.forEach((n) => {
    color[n.id] = WHITE;
  });

  function dfs(nodeId) {
    color[nodeId] = GRAY;
    for (const neighbor of adjacency[nodeId] || []) {
      if (color[neighbor] === GRAY) return true;
      if (color[neighbor] === WHITE && dfs(neighbor)) return true;
    }
    color[nodeId] = BLACK;
    return false;
  }

  for (const node of nodes) {
    if (color[node.id] === WHITE) {
      if (dfs(node.id)) return true;
    }
  }
  return false;
}

/**
 * Returns validation errors mapped to specific node IDs.
 * Useful for showing errors visually on individual nodes.
 *
 * @param {Array} nodes
 * @param {Array} edges
 * @returns {Object} Map of nodeId → error messages
 */
export function getNodeValidationErrors(nodes, edges) {
  const nodeErrors = {};

  const startNodes = nodes.filter((n) => n.type === NODE_TYPES.START);
  const endNodes = nodes.filter((n) => n.type === NODE_TYPES.END);

  // Start nodes with incoming edges
  startNodes.forEach((sn) => {
    const incoming = edges.filter((e) => e.target === sn.id);
    if (incoming.length > 0) {
      nodeErrors[sn.id] = nodeErrors[sn.id] || [];
      nodeErrors[sn.id].push('Start nodes cannot have incoming connections');
    }
  });

  // End nodes with outgoing edges
  endNodes.forEach((en) => {
    const outgoing = edges.filter((e) => e.source === en.id);
    if (outgoing.length > 0) {
      nodeErrors[en.id] = nodeErrors[en.id] || [];
      nodeErrors[en.id].push('End nodes cannot have outgoing connections');
    }
  });

  // Disconnected nodes
  nodes.forEach((node) => {
    if (node.type !== NODE_TYPES.START) {
      const incoming = edges.filter((e) => e.target === node.id);
      if (incoming.length === 0) {
        nodeErrors[node.id] = nodeErrors[node.id] || [];
        nodeErrors[node.id].push('Missing incoming connection');
      }
    }
    if (node.type !== NODE_TYPES.END) {
      const outgoing = edges.filter((e) => e.source === node.id);
      if (outgoing.length === 0) {
        nodeErrors[node.id] = nodeErrors[node.id] || [];
        nodeErrors[node.id].push('Missing outgoing connection');
      }
    }
  });

  return nodeErrors;
}

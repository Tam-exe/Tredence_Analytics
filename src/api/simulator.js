import { NODE_TYPES } from '../utils/constants';
import { getAutomationById } from './automations';

/**
 * Simulates POST /simulate
 * Accepts a serialized workflow, validates it, and returns
 * a step-by-step execution trace using BFS traversal.
 *
 * @param {{ nodes: Array, edges: Array }} workflow
 * @returns {Promise<{ success: boolean, steps: Array, errors: string[] }>}
 */
export async function simulateWorkflow(workflow) {
  await delay(500);

  const { nodes, edges } = workflow;

  // Basic validation
  const errors = [];
  const startNodes = nodes.filter((n) => n.type === NODE_TYPES.START);
  const endNodes = nodes.filter((n) => n.type === NODE_TYPES.END);

  if (startNodes.length === 0) {
    errors.push('No Start node found. Cannot simulate.');
    return { success: false, steps: [], errors };
  }
  if (endNodes.length === 0) {
    errors.push('No End node found. Workflow is incomplete.');
  }

  // Build adjacency
  const adjacency = {};
  nodes.forEach((n) => {
    adjacency[n.id] = [];
  });
  edges.forEach((e) => {
    if (adjacency[e.source]) {
      adjacency[e.source].push(e.target);
    }
  });

  // BFS from start node
  const steps = [];
  const visited = new Set();
  const queue = [startNodes[0].id];
  let stepNumber = 0;

  while (queue.length > 0) {
    const currentId = queue.shift();
    if (visited.has(currentId)) continue;
    visited.add(currentId);

    const node = nodes.find((n) => n.id === currentId);
    if (!node) continue;

    stepNumber++;
    const step = await generateStepResult(node, stepNumber);
    steps.push(step);

    // Add children to queue
    const children = adjacency[currentId] || [];
    for (const childId of children) {
      if (!visited.has(childId)) {
        queue.push(childId);
      }
    }
  }

  // Check for unvisited nodes
  const unvisited = nodes.filter((n) => !visited.has(n.id));
  if (unvisited.length > 0) {
    errors.push(
      `${unvisited.length} node(s) are disconnected and were not reached: ${unvisited
        .map((n) => `"${n.data.title}"`)
        .join(', ')}`
    );
  }

  return {
    success: errors.length === 0,
    steps,
    errors,
  };
}

/**
 * Generates a simulated execution result for a single node.
 */
async function generateStepResult(node, stepNumber) {
  await delay(100);

  const base = {
    stepNumber,
    nodeId: node.id,
    title: node.data.title || 'Untitled',
    type: node.type,
    timestamp: new Date().toISOString(),
  };

  switch (node.type) {
    case NODE_TYPES.START:
      return {
        ...base,
        status: 'completed',
        duration: '0.1s',
        message: `Workflow initiated. ${
          node.data.metadata?.length ? `${node.data.metadata.length} metadata entries loaded.` : ''
        }`.trim(),
      };

    case NODE_TYPES.TASK: {
      const assignee = node.data.assignee || 'Unassigned';
      return {
        ...base,
        status: 'completed',
        duration: `${(Math.random() * 2 + 1).toFixed(1)}s`,
        message: `Task assigned to ${assignee}. ${
          node.data.description ? `Description: "${node.data.description}"` : ''
        }`.trim(),
      };
    }

    case NODE_TYPES.APPROVAL: {
      const role = node.data.approverRole || 'Manager';
      const threshold = node.data.autoApproveThreshold || 0;
      const autoApproved = threshold > 0 && Math.random() * 100 < threshold;
      return {
        ...base,
        status: autoApproved ? 'auto-approved' : 'approved',
        duration: autoApproved ? '0.2s' : `${(Math.random() * 3 + 2).toFixed(1)}s`,
        message: autoApproved
          ? `Auto-approved (threshold: ${threshold}%). Approver role: ${role}`
          : `Approved by ${role}. Review completed.`,
      };
    }

    case NODE_TYPES.AUTOMATED_STEP: {
      const action = node.data.actionId ? getAutomationById(node.data.actionId) : null;
      const actionLabel = action ? action.label : 'Unknown Action';
      return {
        ...base,
        status: 'completed',
        duration: `${(Math.random() * 1 + 0.5).toFixed(1)}s`,
        message: `Executed: ${actionLabel}. ${
          Object.keys(node.data.actionParams || {}).length
            ? `Parameters: ${JSON.stringify(node.data.actionParams)}`
            : ''
        }`.trim(),
      };
    }

    case NODE_TYPES.END:
      return {
        ...base,
        status: 'completed',
        duration: '0.1s',
        message: node.data.endMessage || 'Workflow completed.',
      };

    default:
      return {
        ...base,
        status: 'unknown',
        duration: '0.0s',
        message: 'Unknown node type encountered.',
      };
  }
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

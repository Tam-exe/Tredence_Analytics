/**
 * Node type identifiers used throughout the application.
 * These must match the keys in the nodeTypes registry.
 */
export const NODE_TYPES = {
  START: 'startNode',
  TASK: 'taskNode',
  APPROVAL: 'approvalNode',
  AUTOMATED_STEP: 'automatedStepNode',
  END: 'endNode',
};

/**
 * Human-readable labels for each node type.
 */
export const NODE_LABELS = {
  [NODE_TYPES.START]: 'Start',
  [NODE_TYPES.TASK]: 'Task',
  [NODE_TYPES.APPROVAL]: 'Approval',
  [NODE_TYPES.AUTOMATED_STEP]: 'Automated Step',
  [NODE_TYPES.END]: 'End',
};

/**
 * Color scheme for each node type (used in both nodes and sidebar).
 */
export const NODE_COLORS = {
  [NODE_TYPES.START]: { bg: '#0d2818', border: '#10b981', accent: '#34d399', text: '#a7f3d0' },
  [NODE_TYPES.TASK]: { bg: '#0c1d2e', border: '#3b82f6', accent: '#60a5fa', text: '#bfdbfe' },
  [NODE_TYPES.APPROVAL]: { bg: '#2a1f05', border: '#f59e0b', accent: '#fbbf24', text: '#fde68a' },
  [NODE_TYPES.AUTOMATED_STEP]: { bg: '#1e0a33', border: '#8b5cf6', accent: '#a78bfa', text: '#ddd6fe' },
  [NODE_TYPES.END]: { bg: '#2a0a0a', border: '#ef4444', accent: '#f87171', text: '#fecaca' },
};

/**
 * Default data payloads when creating new nodes.
 */
export const DEFAULT_NODE_DATA = {
  [NODE_TYPES.START]: {
    title: 'Start',
    metadata: [],
  },
  [NODE_TYPES.TASK]: {
    title: 'New Task',
    description: '',
    assignee: '',
    dueDate: '',
    customFields: [],
  },
  [NODE_TYPES.APPROVAL]: {
    title: 'Approval Step',
    approverRole: 'Manager',
    autoApproveThreshold: 0,
  },
  [NODE_TYPES.AUTOMATED_STEP]: {
    title: 'Automated Action',
    actionId: '',
    actionParams: {},
  },
  [NODE_TYPES.END]: {
    title: 'End',
    endMessage: 'Workflow completed successfully.',
    showSummary: false,
  },
};

/**
 * Approver role options for the Approval node dropdown.
 */
export const APPROVER_ROLES = ['Manager', 'HRBP', 'Director', 'VP', 'Custom'];

/**
 * Sidebar node definitions – used to render draggable cards.
 */
export const SIDEBAR_NODES = [
  {
    type: NODE_TYPES.START,
    label: 'Start Node',
    description: 'Workflow entry point',
    group: 'Entry / Exit',
  },
  {
    type: NODE_TYPES.END,
    label: 'End Node',
    description: 'Workflow completion',
    group: 'Entry / Exit',
  },
  {
    type: NODE_TYPES.TASK,
    label: 'Task Node',
    description: 'Human task step',
    group: 'Process Steps',
  },
  {
    type: NODE_TYPES.APPROVAL,
    label: 'Approval Node',
    description: 'Manager / HR approval',
    group: 'Process Steps',
  },
  {
    type: NODE_TYPES.AUTOMATED_STEP,
    label: 'Automated Step',
    description: 'System-triggered action',
    group: 'Process Steps',
  },
];

import { StartNode } from './StartNode';
import { TaskNode } from './TaskNode';
import { ApprovalNode } from './ApprovalNode';
import { AutomatedStepNode } from './AutomatedStepNode';
import { EndNode } from './EndNode';
import { NODE_TYPES } from '../../utils/constants';

/**
 * Node type registry for React Flow.
 * Maps node type identifiers to their React component implementations.
 */
export const nodeTypes = {
  [NODE_TYPES.START]: StartNode,
  [NODE_TYPES.TASK]: TaskNode,
  [NODE_TYPES.APPROVAL]: ApprovalNode,
  [NODE_TYPES.AUTOMATED_STEP]: AutomatedStepNode,
  [NODE_TYPES.END]: EndNode,
};

/**
 * Mock automation actions available for Automated Step nodes.
 * Simulates GET /automations endpoint.
 */
const MOCK_AUTOMATIONS = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject'],
    description: 'Send an automated email notification',
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient'],
    description: 'Generate a PDF or document from template',
  },
  {
    id: 'create_ticket',
    label: 'Create JIRA Ticket',
    params: ['project', 'summary', 'priority'],
    description: 'Create a tracking ticket in JIRA',
  },
  {
    id: 'slack_notify',
    label: 'Send Slack Notification',
    params: ['channel', 'message'],
    description: 'Post a message to a Slack channel',
  },
  {
    id: 'update_hris',
    label: 'Update HRIS Record',
    params: ['employeeId', 'field', 'value'],
    description: 'Update employee record in HRIS system',
  },
  {
    id: 'background_check',
    label: 'Trigger Background Check',
    params: ['candidateId', 'checkType'],
    description: 'Initiate an automated background verification',
  },
];

/**
 * Simulates GET /automations
 * Returns list of available automation actions after a mock network delay.
 *
 * @returns {Promise<Array>} List of automation action definitions
 */
export async function fetchAutomations() {
  await delay(300);
  return [...MOCK_AUTOMATIONS];
}

/**
 * Get a specific automation by ID.
 *
 * @param {string} actionId
 * @returns {Object|undefined}
 */
export function getAutomationById(actionId) {
  return MOCK_AUTOMATIONS.find((a) => a.id === actionId);
}

/** Simple delay utility */
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

import { FormField } from '../common/FormField';
import { KeyValueEditor } from '../common/KeyValueEditor';

/**
 * Task Node editing form.
 * Fields: title (required), description, assignee, due date, custom fields.
 */
export function TaskNodeForm({ formData, updateField }) {
  return (
    <>
      <div className="form-section-title">Task Details</div>
      <FormField
        label="Title"
        value={formData.title}
        onChange={(val) => updateField('title', val)}
        placeholder="e.g., Collect Employee Documents"
        required
      />

      <FormField
        label="Description"
        type="textarea"
        value={formData.description}
        onChange={(val) => updateField('description', val)}
        placeholder="Describe the task..."
      />

      <div className="form-section-title">Assignment</div>
      <FormField
        label="Assignee"
        value={formData.assignee}
        onChange={(val) => updateField('assignee', val)}
        placeholder="e.g., John Doe"
      />

      <FormField
        label="Due Date"
        type="date"
        value={formData.dueDate}
        onChange={(val) => updateField('dueDate', val)}
      />

      <div className="form-section-title">Custom Fields</div>
      <KeyValueEditor
        label="Custom Fields"
        pairs={formData.customFields || []}
        onChange={(pairs) => updateField('customFields', pairs)}
        keyPlaceholder="Field name"
        valuePlaceholder="Field value"
      />
    </>
  );
}

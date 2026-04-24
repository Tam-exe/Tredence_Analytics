import { FormField } from '../common/FormField';
import { KeyValueEditor } from '../common/KeyValueEditor';

/**
 * Start Node editing form.
 * Fields: title, metadata key-value pairs.
 */
export function StartNodeForm({ formData, updateField }) {
  return (
    <>
      <div className="form-section-title">Basic Info</div>
      <FormField
        label="Start Title"
        value={formData.title}
        onChange={(val) => updateField('title', val)}
        placeholder="e.g., Onboarding Start"
      />

      <div className="form-section-title">Metadata</div>
      <KeyValueEditor
        label="Metadata"
        pairs={formData.metadata || []}
        onChange={(pairs) => updateField('metadata', pairs)}
        keyPlaceholder="Key (e.g., department)"
        valuePlaceholder="Value (e.g., Engineering)"
      />
    </>
  );
}

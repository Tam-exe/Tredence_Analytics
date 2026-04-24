import { FormField } from '../common/FormField';

/**
 * End Node editing form.
 * Fields: end message, summary flag toggle.
 */
export function EndNodeForm({ formData, updateField }) {
  return (
    <>
      <div className="form-section-title">Completion Details</div>
      <FormField
        label="End Message"
        type="textarea"
        value={formData.endMessage}
        onChange={(val) => updateField('endMessage', val)}
        placeholder="e.g., Onboarding process completed successfully."
      />

      <FormField
        label="Show Workflow Summary"
        type="toggle"
        value={formData.showSummary}
        onChange={(val) => updateField('showSummary', val)}
      />
      <p style={{ fontSize: 11, color: '#64748b', margin: '-8px 0 0', lineHeight: 1.4 }}>
        When enabled, a summary of all completed steps will be displayed
        at the end of the workflow.
      </p>
    </>
  );
}

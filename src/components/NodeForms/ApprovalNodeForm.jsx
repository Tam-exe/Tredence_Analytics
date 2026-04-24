import { FormField } from '../common/FormField';
import { APPROVER_ROLES } from '../../utils/constants';

/**
 * Approval Node editing form.
 * Fields: title, approver role, auto-approve threshold.
 */
export function ApprovalNodeForm({ formData, updateField }) {
  const roleOptions = APPROVER_ROLES.map((role) => ({
    value: role,
    label: role,
  }));

  return (
    <>
      <div className="form-section-title">Approval Details</div>
      <FormField
        label="Title"
        value={formData.title}
        onChange={(val) => updateField('title', val)}
        placeholder="e.g., Manager Approval"
      />

      <FormField
        label="Approver Role"
        type="select"
        value={formData.approverRole}
        onChange={(val) => updateField('approverRole', val)}
        options={roleOptions}
        placeholder="Select role…"
      />

      <div className="form-section-title">Auto-Approval</div>
      <FormField
        label="Auto-Approve Threshold (%)"
        type="number"
        value={formData.autoApproveThreshold}
        onChange={(val) => updateField('autoApproveThreshold', val)}
        placeholder="0"
        min={0}
        max={100}
        step={5}
      />
      <p style={{ fontSize: 11, color: '#64748b', margin: '-8px 0 0', lineHeight: 1.4 }}>
        If set above 0, the step may be auto-approved during simulation
        based on the threshold percentage.
      </p>
    </>
  );
}

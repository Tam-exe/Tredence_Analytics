import { useState, useEffect } from 'react';
import { FormField } from '../common/FormField';
import { fetchAutomations } from '../../api';

/**
 * Automated Step Node editing form.
 * Fields: title, action (from mock API), dynamic parameters.
 *
 * This form fetches automation actions from the mock API on mount
 * and dynamically renders parameter fields based on the selected action.
 */
export function AutomatedStepNodeForm({ formData, updateField, updateFields }) {
  const [automations, setAutomations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch automations from mock API
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchAutomations().then((data) => {
      if (!cancelled) {
        setAutomations(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Get the currently selected automation definition
  const selectedAction = automations.find((a) => a.id === formData.actionId);

  const handleActionChange = (actionId) => {
    // When action changes, reset params to match new action's parameter list
    const action = automations.find((a) => a.id === actionId);
    const newParams = {};
    if (action) {
      action.params.forEach((p) => {
        newParams[p] = formData.actionParams?.[p] || '';
      });
    }
    updateFields({
      actionId,
      actionParams: newParams,
    });
  };

  const handleParamChange = (paramName, value) => {
    updateField('actionParams', {
      ...formData.actionParams,
      [paramName]: value,
    });
  };

  const actionOptions = automations.map((a) => ({
    value: a.id,
    label: a.label,
  }));

  return (
    <>
      <div className="form-section-title">Step Details</div>
      <FormField
        label="Title"
        value={formData.title}
        onChange={(val) => updateField('title', val)}
        placeholder="e.g., Send Welcome Email"
      />

      <div className="form-section-title">Action Configuration</div>
      {loading ? (
        <p style={{ fontSize: 12, color: '#64748b', fontStyle: 'italic' }}>
          Loading automation actions…
        </p>
      ) : (
        <>
          <FormField
            label="Choose Action"
            type="select"
            value={formData.actionId}
            onChange={handleActionChange}
            options={actionOptions}
            placeholder="Select an action…"
          />

          {selectedAction && (
            <>
              <p style={{ fontSize: 11, color: '#64748b', margin: '0 0 12px', lineHeight: 1.4 }}>
                {selectedAction.description}
              </p>
              <div className="form-section-title">Action Parameters</div>
              {selectedAction.params.map((param) => (
                <FormField
                  key={param}
                  label={param.charAt(0).toUpperCase() + param.slice(1)}
                  value={formData.actionParams?.[param] || ''}
                  onChange={(val) => handleParamChange(param, val)}
                  placeholder={`Enter ${param}…`}
                />
              ))}
            </>
          )}
        </>
      )}
    </>
  );
}

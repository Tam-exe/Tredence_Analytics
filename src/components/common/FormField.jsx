import './common.css';

/**
 * Reusable form field component supporting multiple input types.
 *
 * @param {Object} props
 * @param {string} props.label
 * @param {string} props.type - 'text' | 'number' | 'date' | 'textarea' | 'select' | 'toggle'
 * @param {*} props.value
 * @param {Function} props.onChange
 * @param {boolean} [props.required]
 * @param {string} [props.placeholder]
 * @param {Array} [props.options] - For select type: [{ value, label }]
 */
export function FormField({
  label,
  type = 'text',
  value,
  onChange,
  required = false,
  placeholder = '',
  options = [],
  min,
  max,
  step,
}) {
  if (type === 'toggle') {
    return (
      <div className="form-field">
        <div className="toggle-wrapper">
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={!!value}
              onChange={(e) => onChange(e.target.checked)}
            />
            <span className="toggle-slider" />
          </label>
          <span className="toggle-label">{label}</span>
        </div>
      </div>
    );
  }

  if (type === 'textarea') {
    return (
      <div className="form-field">
        <label>
          {label}
          {required && <span className="required">*</span>}
        </label>
        <textarea
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
        />
      </div>
    );
  }

  if (type === 'select') {
    return (
      <div className="form-field">
        <label>
          {label}
          {required && <span className="required">*</span>}
        </label>
        <select value={value || ''} onChange={(e) => onChange(e.target.value)}>
          <option value="" disabled>
            {placeholder || 'Select…'}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="form-field">
      <label>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <input
        type={type}
        value={value || ''}
        onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
      />
    </div>
  );
}

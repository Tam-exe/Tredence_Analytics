import { Plus, X } from 'lucide-react';
import './common.css';

/**
 * Reusable key-value pair editor.
 * Allows adding/removing dynamic pairs.
 *
 * @param {Object} props
 * @param {string} props.label
 * @param {Array<{ key: string, value: string }>} props.pairs
 * @param {Function} props.onChange - Called with updated pairs array
 * @param {string} [props.keyPlaceholder]
 * @param {string} [props.valuePlaceholder]
 */
export function KeyValueEditor({
  label,
  pairs = [],
  onChange,
  keyPlaceholder = 'Key',
  valuePlaceholder = 'Value',
}) {
  const handleAdd = () => {
    onChange([...pairs, { key: '', value: '' }]);
  };

  const handleRemove = (index) => {
    const next = pairs.filter((_, i) => i !== index);
    onChange(next);
  };

  const handleChange = (index, field, val) => {
    const next = pairs.map((pair, i) => {
      if (i === index) {
        return { ...pair, [field]: val };
      }
      return pair;
    });
    onChange(next);
  };

  return (
    <div className="kv-editor">
      <span className="kv-editor-label">{label}</span>
      {pairs.map((pair, index) => (
        <div key={index} className="kv-row">
          <input
            type="text"
            value={pair.key}
            onChange={(e) => handleChange(index, 'key', e.target.value)}
            placeholder={keyPlaceholder}
          />
          <input
            type="text"
            value={pair.value}
            onChange={(e) => handleChange(index, 'value', e.target.value)}
            placeholder={valuePlaceholder}
          />
          <button
            type="button"
            className="kv-remove-btn"
            onClick={() => handleRemove(index)}
            title="Remove"
          >
            <X size={12} />
          </button>
        </div>
      ))}
      <button type="button" className="kv-add-btn" onClick={handleAdd}>
        <Plus size={12} /> Add {label.toLowerCase()}
      </button>
    </div>
  );
}

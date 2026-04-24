import { X, Play, FlaskConical, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useSimulation } from '../../hooks/useSimulation';
import { useWorkflow } from '../../hooks/useWorkflow';
import { NODE_LABELS } from '../../utils/constants';
import './SandboxPanel.css';

/**
 * SandboxPanel – modal for running workflow simulation.
 * Validates the workflow, sends to mock API, displays step-by-step timeline.
 */
export function SandboxPanel({ isOpen, onClose }) {
  const { isRunning, results, error, runSimulation, clearResults } = useSimulation();
  const { validate } = useWorkflow();

  if (!isOpen) return null;

  const handleRun = () => {
    // Pre-validate before simulation
    const validation = validate();
    if (!validation.valid) {
      // Still run but validation errors will show in the result
    }
    runSimulation();
  };

  const handleClose = () => {
    clearResults();
    onClose();
  };

  return (
    <div className="sandbox-overlay" onClick={handleClose}>
      <div className="sandbox-modal" onClick={(e) => e.stopPropagation()}>
        <div className="sandbox-header">
          <h2>
            <FlaskConical size={20} />
            Workflow Sandbox
          </h2>
          <div className="sandbox-header-actions">
            <button
              className="sandbox-run-btn"
              onClick={handleRun}
              disabled={isRunning}
            >
              <Play size={14} />
              {isRunning ? 'Simulating…' : 'Run Simulation'}
            </button>
            <button className="sandbox-close-btn" onClick={handleClose}>
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="sandbox-body">
          {/* Loading state */}
          {isRunning && (
            <div className="sandbox-loading">
              <div className="sandbox-spinner" />
              <p>Executing workflow simulation…</p>
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="sandbox-errors">
              <h4>
                <AlertTriangle size={14} />
                Simulation Error
              </h4>
              <ul>
                <li>{error}</li>
              </ul>
            </div>
          )}

          {/* Empty state */}
          {!isRunning && !results && !error && (
            <div className="sandbox-empty">
              <FlaskConical size={40} />
              <h3>Ready to Test</h3>
              <p>
                Click "Run Simulation" to execute your workflow and see a
                step-by-step execution trace.
              </p>
            </div>
          )}

          {/* Results */}
          {results && (
            <>
              {/* Timeline */}
              {results.steps.length > 0 && (
                <div className="simulation-timeline">
                  {results.steps.map((step) => (
                    <div key={step.stepNumber} className="timeline-step">
                      <div className={`timeline-dot ${step.status}`} />
                      <div className="timeline-step-header">
                        <span className="timeline-step-title">
                          {step.stepNumber}. {step.title}
                        </span>
                        <div className="timeline-step-meta">
                          <span className="timeline-type-badge">
                            {NODE_LABELS[step.type] || step.type}
                          </span>
                          <span className="timeline-duration">{step.duration}</span>
                        </div>
                      </div>
                      <div className="timeline-step-message">{step.message}</div>
                      <span className={`timeline-step-status ${step.status}`}>
                        {step.status === 'completed' && <CheckCircle2 size={10} />}
                        {step.status === 'approved' && <CheckCircle2 size={10} />}
                        {step.status === 'auto-approved' && <CheckCircle2 size={10} />}
                        {step.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Errors */}
              {results.errors.length > 0 && (
                <div className="sandbox-errors">
                  <h4>
                    <AlertTriangle size={14} />
                    Validation Issues ({results.errors.length})
                  </h4>
                  <ul>
                    {results.errors.map((err, i) => (
                      <li key={i}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Success summary */}
              {results.success && results.steps.length > 0 && (
                <div className="sandbox-summary">
                  <div className="sandbox-summary-icon">
                    <CheckCircle2 size={20} />
                  </div>
                  <div className="sandbox-summary-text">
                    <h4>Simulation Completed Successfully</h4>
                    <p>
                      {results.steps.length} step{results.steps.length !== 1 ? 's' : ''} executed
                      with no errors.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

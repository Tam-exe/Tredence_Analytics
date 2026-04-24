import { useState, useCallback } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { WorkflowProvider, useWorkflowContext } from './context/WorkflowContext';
import { WorkflowCanvas } from './components/Canvas/WorkflowCanvas';
import { NodeSidebar } from './components/Sidebar/NodeSidebar';
import { NodeFormPanel } from './components/NodeForms/NodeFormPanel';
import { SandboxPanel } from './components/Sandbox/SandboxPanel';
import { useWorkflow } from './hooks/useWorkflow';
import { FlaskConical, Workflow, CheckCircle2, AlertTriangle } from 'lucide-react';
import './App.css';

/**
 * Inner App component (must be inside WorkflowProvider).
 */
function AppInner() {
  const { nodes, edges } = useWorkflowContext();
  const { validate } = useWorkflow();
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const handleValidate = useCallback(() => {
    const result = validate();
    if (result.valid) {
      setToast({ type: 'success', message: '✓ Workflow is valid!' });
    } else {
      setToast({
        type: 'error',
        message: `${result.errors.length} validation issue${result.errors.length !== 1 ? 's' : ''} found`,
      });
    }
    setTimeout(() => setToast(null), 3000);
  }, [validate]);

  return (
    <div className="app-container">
      {/* Top Bar */}
      <header className="app-topbar">
        <div className="app-topbar-left">
          <div className="app-logo">
            <Workflow size={18} />
          </div>
          <h1 className="app-title">
            HR <span>Workflow</span> Designer
          </h1>
        </div>
        <div className="app-topbar-right">
          <span className="topbar-node-count">
            <strong>{nodes.length}</strong> nodes · <strong>{edges.length}</strong> edges
          </span>
          <button className="topbar-btn" onClick={handleValidate} title="Validate workflow">
            <CheckCircle2 size={14} />
            Validate
          </button>
          <button
            className="topbar-btn primary"
            onClick={() => setSandboxOpen(true)}
            title="Test workflow in sandbox"
          >
            <FlaskConical size={14} />
            Test Workflow
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <main className="app-main">
        <NodeSidebar />
        <WorkflowCanvas />
        <NodeFormPanel />
      </main>

      {/* Sandbox Modal */}
      <SandboxPanel isOpen={sandboxOpen} onClose={() => setSandboxOpen(false)} />

      {/* Validation Toast */}
      {toast && (
        <div className={`validation-toast ${toast.type}`}>
          {toast.type === 'success' ? (
            <CheckCircle2 size={14} style={{ color: '#34d399' }} />
          ) : (
            <AlertTriangle size={14} style={{ color: '#f87171' }} />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
}

/**
 * App root — wraps everything in ReactFlowProvider + WorkflowProvider.
 */
function App() {
  return (
    <ReactFlowProvider>
      <WorkflowProvider>
        <AppInner />
      </WorkflowProvider>
    </ReactFlowProvider>
  );
}

export default App;

import { useState, useCallback } from 'react';
import { simulateWorkflow } from '../api';
import { serializeWorkflow } from '../utils/serialization';
import { useWorkflowContext } from '../context/WorkflowContext';

/**
 * Hook for managing workflow simulation state.
 */
export function useSimulation() {
  const { nodes, edges } = useWorkflowContext();
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  /** Execute the simulation */
  const runSimulation = useCallback(async () => {
    setIsRunning(true);
    setError(null);
    setResults(null);

    try {
      const workflow = serializeWorkflow(nodes, edges);
      const result = await simulateWorkflow(workflow);
      setResults(result);
    } catch (err) {
      setError(err.message || 'Simulation failed unexpectedly.');
    } finally {
      setIsRunning(false);
    }
  }, [nodes, edges]);

  /** Clear simulation results */
  const clearResults = useCallback(() => {
    setResults(null);
    setError(null);
  }, []);

  return {
    isRunning,
    results,
    error,
    runSimulation,
    clearResults,
  };
}

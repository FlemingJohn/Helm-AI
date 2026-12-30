import type { RunPickerProps } from "../../interfaces/workflowRun";
import "../../styles/RunPicker.css";

export const RunPicker = ({ runs, selectedRunId, onSelectRun }: RunPickerProps) => (
  <nav className="run-picker" aria-label="Workflow runs">
    {runs.map((run) => {
      const isSelected = run.id === selectedRunId;
      const isWaiting = run.steps.some((step) => step.needsApproval && step.status === "running");
      return (
        <button
          key={run.id}
          type="button"
          className={isSelected ? "run-picker-item run-picker-item-selected" : "run-picker-item"}
          onClick={() => onSelectRun(run.id)}
        >
          <span className="run-picker-name">{run.workflowName}</span>
          <span className="run-picker-state">{isWaiting ? "Waiting for approval" : "Running"}</span>
        </button>
      );
    })}
  </nav>
);

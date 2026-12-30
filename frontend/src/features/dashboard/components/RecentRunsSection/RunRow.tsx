import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { RunRowProps } from "../../interfaces/dashboard";

export const RunRow = ({ run }: RunRowProps) => {
  const completedStepCount = run.steps.filter((step) => step.status === "done").length;

  return (
    <li className="run-row">
      <div className="run-row-header">
        <p className="run-row-name">{run.workflowName}</p>
        <p className="run-row-cost">{formatRupees(run.costInRupees)}</p>
      </div>
      <progress className="run-row-progress" value={completedStepCount} max={run.steps.length} />
      <p className="run-row-meta">
        {completedStepCount} of {run.steps.length} steps done · {run.elapsedSeconds} seconds
      </p>
    </li>
  );
};

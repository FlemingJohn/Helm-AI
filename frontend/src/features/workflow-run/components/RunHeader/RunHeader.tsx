import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { RunHeaderProps } from "../../interfaces/workflowRun";
import { StatField } from "../../../../shared/components/StatField/StatField";
import "../../styles/RunHeader.css";

export const RunHeader = ({ run, completedStepCount }: RunHeaderProps) => {
  const startedAt = new Date(run.startedOn).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <header className="run-header">
      <h2 className="run-header-title">{run.workflowName}</h2>
      <div className="run-header-metrics">
        <StatField isMono label="Started" value={startedAt} />
        <StatField isMono label="Steps done" value={`${completedStepCount} of ${run.steps.length}`} />
        <StatField isMono label="Time" value={`${run.elapsedSeconds} seconds`} />
        <StatField isMono label="Cost" value={formatRupees(run.costInRupees)} />
      </div>
    </header>
  );
};

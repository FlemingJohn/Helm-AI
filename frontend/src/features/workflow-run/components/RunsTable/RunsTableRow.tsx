import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import { getRunStatusDisplay } from "../../../../shared/formatters/formatRunStatus";
import type { RunsTableRowProps } from "../../interfaces/workflowRun";

export const RunsTableRow = ({ run, isSelected, onSelect }: RunsTableRowProps) => {
  const status = getRunStatusDisplay(run);
  const doneStepCount = run.steps.filter((step) => step.status === "done").length;
  const startedAt = new Date(run.startedOn).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

  return (
    <tr className={isSelected ? "runs-table-row runs-table-row-selected" : "runs-table-row"} onClick={onSelect}>
      <td className="runs-table-name">{run.workflowName}</td>
      <td className="runs-table-muted">{startedAt}</td>
      <td>
        <span className="runs-table-progress">
          <progress className="runs-table-progress-bar" value={doneStepCount} max={run.steps.length} />
          {doneStepCount}/{run.steps.length}
        </span>
      </td>
      <td className="runs-table-number">{formatRupees(run.costInRupees)}</td>
      <td>
        <StatusBadge label={status.label} tone={status.tone} />
      </td>
    </tr>
  );
};

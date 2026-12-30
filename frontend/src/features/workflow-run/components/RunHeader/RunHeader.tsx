import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { MetaChipRow } from "../../../../shared/components/MetaChip/MetaChipRow";
import { StatField } from "../../../../shared/components/StatField/StatField";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { formatDuration } from "../../../../shared/formatters/formatDuration";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import { getRunStatusDisplay } from "../../../../shared/formatters/formatRunStatus";
import type { RunHeaderProps } from "../../interfaces/workflowRun";
import "../../styles/RunHeader.css";

export const RunHeader = ({ run }: RunHeaderProps) => {
  const status = getRunStatusDisplay(run);
  const doneStepCount = run.steps.filter((step) => step.status === "done").length;
  const startedAt = new Date(run.startedOn).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

  return (
    <header className="run-header">
      <div className="run-header-identity">
        <IconTile iconName={run.iconName} tone="agent" isTinted />
        <div>
          <h2 className="run-header-title">{run.workflowName}</h2>
          <MetaChipRow
            label="Run source"
            items={[
              { iconName: "bolt", label: run.triggerLabel },
              { iconName: "anchor", label: run.projectName },
            ]}
          />
        </div>
      </div>
      <StatusBadge label={status.label} tone={status.tone} />
      <div className="run-header-metrics">
        <StatField iconName="clock" isMono label="Started" value={startedAt} />
        <StatField iconName="layers" isMono label="Steps done" value={`${doneStepCount} of ${run.steps.length}`} />
        <StatField iconName="history" isMono label="Time" value={formatDuration(run.elapsedSeconds)} />
        <StatField iconName="card" isMono label="Cost" value={formatRupees(run.costInRupees)} />
      </div>
    </header>
  );
};

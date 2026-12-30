import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { ProgressBar } from "../../../../shared/components/ProgressBar/ProgressBar";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { formatDuration } from "../../../../shared/formatters/formatDuration";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import { getRunStatusDisplay, getRunTone } from "../../../../shared/formatters/formatRunStatus";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { ProgressBarTone } from "../../../../shared/interfaces/progressBar";
import type { WorkflowRun } from "../../../../shared/types/workflowRun";
import type { RunsTableProps } from "../../interfaces/workflowRun";
import "../../styles/RunsTable.css";

const formatStartedAt = (isoDate: string): string =>
  new Date(isoDate).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

const countDoneSteps = (run: WorkflowRun): number => run.steps.filter((step) => step.status === "done").length;

const getCurrentStepLabel = (run: WorkflowRun): string => {
  const activeStep = run.steps.find((step) => step.status === "running" || step.status === "failed");
  return activeStep?.label ?? run.steps.at(-1)?.label ?? "";
};

const progressTones: Record<string, ProgressBarTone> = {
  positive: "positive",
  warning: "warning",
  signal: "warning",
  negative: "muted",
  neutral: "neutral",
};

const runColumns: DataTableColumn<WorkflowRun>[] = [
  {
    id: "workflow",
    header: "Workflow",
    sortValue: (run) => run.workflowName,
    renderCell: (run) => (
      <span className="runs-table-workflow">
        <IconTile iconName={run.iconName} tone="agent" size="small" isTinted />
        <span>
          <span className="runs-table-name">{run.workflowName}</span>
          <span className="runs-table-trigger">
            {run.triggerLabel} · {run.projectName}
          </span>
        </span>
      </span>
    ),
  },
  { id: "step", header: "Current step", cellKind: "muted", renderCell: getCurrentStepLabel },
  {
    id: "progress",
    header: "Progress",
    cellKind: "number",
    sortValue: (run) => countDoneSteps(run) / run.steps.length,
    renderCell: (run) => (
      <span className="runs-table-progress">
        <ProgressBar label="Steps done" value={countDoneSteps(run)} max={run.steps.length} tone={progressTones[getRunTone(run)]} width="short" />
        {countDoneSteps(run)}/{run.steps.length}
      </span>
    ),
  },
  { id: "started", header: "Started", cellKind: "muted", sortValue: (run) => run.startedOn, renderCell: (run) => formatStartedAt(run.startedOn) },
  { id: "time", header: "Time", cellKind: "number", sortValue: (run) => run.elapsedSeconds, renderCell: (run) => formatDuration(run.elapsedSeconds) },
  { id: "cost", header: "Cost", cellKind: "number", sortValue: (run) => run.costInRupees, renderCell: (run) => formatRupees(run.costInRupees) },
  {
    id: "status",
    header: "Status",
    sortValue: (run) => getRunStatusDisplay(run).label,
    renderCell: (run) => {
      const status = getRunStatusDisplay(run);
      return <StatusBadge label={status.label} tone={status.tone} />;
    },
  },
];

const compactColumnIds = ["workflow", "progress", "status"];

const compactColumns = runColumns.filter((column) => compactColumnIds.includes(column.id));

export const RunsTable = ({ runs, selectedRunId, isLoading, isCompact, onSelectRun }: RunsTableProps) => (
  <DataTable
    label="Workflow runs"
    columns={isCompact ? compactColumns : runColumns}
    rows={runs}
    getRowId={(run) => run.id}
    getRowTone={getRunTone}
    selectedRowId={selectedRunId}
    onRowClick={(run) => onSelectRun(run.id)}
    isLoading={isLoading}
    initialPageSize={5}
    emptyMessage="No runs match"
  />
);

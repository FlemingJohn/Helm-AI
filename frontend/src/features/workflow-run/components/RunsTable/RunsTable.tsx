import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { ProgressBar } from "../../../../shared/components/ProgressBar/ProgressBar";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import { getRunStatusDisplay } from "../../../../shared/formatters/formatRunStatus";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { WorkflowRun } from "../../../../shared/types/workflowRun";
import type { RunsTableProps } from "../../interfaces/workflowRun";
import "../../styles/RunsTable.css";

const formatStartedAt = (isoDate: string): string =>
  new Date(isoDate).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

const countDoneSteps = (run: WorkflowRun): number => run.steps.filter((step) => step.status === "done").length;

const runColumns: DataTableColumn<WorkflowRun>[] = [
  { id: "workflow", header: "Workflow", renderCell: (run) => run.workflowName },
  { id: "started", header: "Started", cellKind: "muted", renderCell: (run) => formatStartedAt(run.startedOn) },
  {
    id: "steps",
    header: "Steps",
    cellKind: "number",
    renderCell: (run) => (
      <span className="runs-table-progress">
        <ProgressBar label="Steps done" value={countDoneSteps(run)} max={run.steps.length} tone="positive" width="short" />
        {countDoneSteps(run)}/{run.steps.length}
      </span>
    ),
  },
  { id: "cost", header: "Cost", cellKind: "number", renderCell: (run) => formatRupees(run.costInRupees) },
  {
    id: "status",
    header: "Status",
    renderCell: (run) => {
      const status = getRunStatusDisplay(run);
      return <StatusBadge label={status.label} tone={status.tone} />;
    },
  },
];

export const RunsTable = ({ runs, selectedRunId, onSelectRun }: RunsTableProps) => (
  <DataTable
    label="Workflow runs"
    columns={runColumns}
    rows={runs}
    getRowId={(run) => run.id}
    selectedRowId={selectedRunId}
    onRowClick={(run) => onSelectRun(run.id)}
  />
);

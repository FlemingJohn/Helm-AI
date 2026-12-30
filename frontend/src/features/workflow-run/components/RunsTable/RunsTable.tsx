import type { RunsTableProps } from "../../interfaces/workflowRun";
import { RunsTableRow } from "./RunsTableRow";
import "../../styles/RunsTable.css";

export const RunsTable = ({ runs, selectedRunId, onSelectRun }: RunsTableProps) => (
  <div className="runs-table-frame">
    <table className="runs-table" aria-label="Workflow runs">
      <thead>
        <tr>
          <th>Workflow</th>
          <th>Started</th>
          <th>Steps</th>
          <th>Cost</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {runs.map((run) => (
          <RunsTableRow key={run.id} run={run} isSelected={run.id === selectedRunId} onSelect={() => onSelectRun(run.id)} />
        ))}
      </tbody>
    </table>
  </div>
);

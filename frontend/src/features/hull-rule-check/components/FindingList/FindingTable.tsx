import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { Tag } from "../../../../shared/components/Tag/Tag";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { TagTone } from "../../../../shared/interfaces/tag";
import type { FindingSeverity } from "../../../../shared/types/compliance";
import type { FindingTableProps, NumberedFinding } from "../../interfaces/hullRuleCheck";

const severityTagTones: Record<FindingSeverity, TagTone> = {
  critical: "negative",
  major: "warning",
  minor: "outline",
};

const severityLabels: Record<FindingSeverity, string> = {
  critical: "Critical",
  major: "Major",
  minor: "Minor",
};

const findingColumns: DataTableColumn<NumberedFinding>[] = [
  {
    id: "item",
    header: "Item checked",
    sortValue: (finding) => finding.itemChecked,
    renderCell: (finding) => (
      <span className="finding-table-item">
        <span className={finding.isPassing ? "finding-table-result finding-table-result-passing" : "finding-table-result"} aria-label={finding.isPassing ? "Pass" : "Fail"}>
          <StudioIcon name={finding.isPassing ? "check" : "close"} size={12} />
        </span>
        <span className="finding-table-number">{finding.number}</span>
        {finding.itemChecked}
      </span>
    ),
  },
  {
    id: "severity",
    header: "Severity",
    sortValue: (finding) => finding.severity,
    renderCell: (finding) => <Tag label={severityLabels[finding.severity]} tone={finding.isPassing ? "outline" : severityTagTones[finding.severity]} />,
  },
  { id: "required", header: "Required", cellKind: "number", renderCell: (finding) => finding.requiredValue },
  {
    id: "actual",
    header: "On drawing",
    cellKind: "number",
    renderCell: (finding) => <span className={finding.isPassing ? "finding-table-pass" : "finding-table-fail"}>{finding.actualValue}</span>,
  },
  {
    id: "clause",
    header: "Clause",
    cellKind: "muted",
    renderCell: (finding) => (
      <span className="finding-table-clause" title={finding.clauseReference}>
        {finding.clauseReference}
      </span>
    ),
  },
];

const findingPageSizes = [8, 16, 32];

export const FindingTable = ({ isLoading, label, findings, selectedFindingId, onSelectFinding }: FindingTableProps) => (
  <DataTable
    label={label}
    columns={findingColumns}
    rows={findings}
    getRowId={(finding) => finding.id}
    selectedRowId={selectedFindingId}
    onRowClick={(finding) => onSelectFinding(finding.id)}
    initialPageSize={8}
    pageSizeOptions={findingPageSizes}
    isLoading={isLoading}
    emptyMessage="Nothing in this group for the filter you picked"
  />
);

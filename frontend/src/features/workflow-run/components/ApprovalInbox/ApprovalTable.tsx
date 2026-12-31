import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { ApprovalItem } from "../../../../shared/types/approval";
import type { ApprovalTableProps } from "../../interfaces/workflowRun";

const approvalColumns: DataTableColumn<ApprovalItem>[] = [
  {
    id: "approval",
    header: "Waiting on you",
    sortValue: (approval) => approval.requestedOn,
    renderCell: (approval) => (
      <span className="approval-table-item">
        <IconTile iconName={approval.kind === "quotation" ? "quotation" : "hull"} tone="approval" size="small" isTinted />
        <span className="approval-table-text">
          <span className="approval-table-title" title={approval.title}>
            {approval.title}
          </span>
          <span className="approval-table-meta">Asked {formatDate(approval.requestedOn)}</span>
        </span>
      </span>
    ),
  },
];

const approvalPageSizes = [8, 16, 32];

export const ApprovalTable = ({ approvals, selectedApprovalId, isLoading, onSelect }: ApprovalTableProps) => (
  <DataTable
    label="Waiting for approval"
    columns={approvalColumns}
    rows={approvals}
    getRowId={(approval) => approval.id}
    selectedRowId={selectedApprovalId}
    onRowClick={(approval) => onSelect(approval.id)}
    isLoading={isLoading}
    initialPageSize={8}
    pageSizeOptions={approvalPageSizes}
  />
);

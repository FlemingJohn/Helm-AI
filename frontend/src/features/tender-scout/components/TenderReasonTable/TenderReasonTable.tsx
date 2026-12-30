import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { TenderFitReason } from "../../../../shared/types/tender";
import type { TenderReasonTableProps } from "../../interfaces/tenderScout";

const reasonColumns: DataTableColumn<TenderFitReason>[] = [
  {
    id: "reason",
    header: "Point",
    cellKind: "wrap",
    renderCell: (reason) => (
      <span className={reason.isPositive ? "tender-reason tender-reason-fits" : "tender-reason tender-reason-watch"}>
        <StudioIcon name={reason.isPositive ? "check" : "alert"} size={14} />
        <span>{reason.label}</span>
      </span>
    ),
  },
];

export const TenderReasonTable = ({ label, reasons, emptyMessage }: TenderReasonTableProps) => (
  <DataTable
    label={label}
    columns={reasonColumns}
    rows={reasons}
    getRowId={(reason) => reason.label}
    isPaginated={false}
    isHeaderHidden
    emptyMessage={emptyMessage}
  />
);

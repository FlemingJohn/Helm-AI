import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { Tag } from "../../../../shared/components/Tag/Tag";
import { formatCompactRupees } from "../../../../shared/formatters/formatRupees";
import { getTenderStatusLabel, getTenderStatusTone } from "../../../../shared/formatters/formatTenderStatus";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { Tender } from "../../../../shared/types/tender";
import { tenderCategoryIcons } from "../../content/tenderCategories";
import type { TenderTableProps } from "../../interfaces/tenderScout";
import { DeadlineTag } from "./DeadlineTag";
import { FitScore } from "./FitScore";
import "../../styles/TenderTable.css";

const compactColumnIds = ["tender", "fit", "status"];

export const TenderTable = ({ tenders, selectedTenderId, today, isLoading, isCompact, onSelectTender }: TenderTableProps) => {
  const tenderColumns: DataTableColumn<Tender>[] = [
    {
      id: "tender",
      header: "Tender",
      sortValue: (tender) => tender.title,
      renderCell: (tender) => (
        <span className="tender-table-identity">
          <IconTile iconName={tenderCategoryIcons[tender.category]} tone="trigger" size="small" isTinted />
          <span>
            <span className="tender-table-title">{tender.title}</span>
            <span className="tender-table-buyer">{tender.buyer}</span>
          </span>
        </span>
      ),
    },
    { id: "portal", header: "Source", renderCell: (tender) => <Tag label={tender.portalShortName} iconName="globe" /> },
    { id: "value", header: "Value", cellKind: "number", sortValue: (tender) => tender.estimatedValueInRupees, renderCell: (tender) => formatCompactRupees(tender.estimatedValueInRupees) },
    { id: "closes", header: "Closes", sortValue: (tender) => tender.closesOn, renderCell: (tender) => <DeadlineTag closesOn={tender.closesOn} today={today} /> },
    { id: "fit", header: "Fit", sortValue: (tender) => tender.fitScore, renderCell: (tender) => <FitScore score={tender.fitScore} /> },
    {
      id: "status",
      header: "Status",
      sortValue: (tender) => tender.status,
      renderCell: (tender) => <StatusBadge label={getTenderStatusLabel(tender.status)} tone={getTenderStatusTone(tender.status)} />,
    },
  ];

  return (
    <DataTable
      label="Tenders"
      columns={isCompact ? tenderColumns.filter((column) => compactColumnIds.includes(column.id)) : tenderColumns}
      rows={tenders}
      getRowId={(tender) => tender.id}
      getRowTone={(tender) => getTenderStatusTone(tender.status)}
      selectedRowId={selectedTenderId}
      onRowClick={(tender) => onSelectTender(tender.id)}
      isLoading={isLoading}
      initialPageSize={5}
      emptyMessage="No tenders match. Try another status or clear the search."
    />
  );
};

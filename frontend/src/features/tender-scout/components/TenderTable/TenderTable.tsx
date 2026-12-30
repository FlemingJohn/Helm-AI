import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { countDaysUntil } from "../../../../shared/formatters/formatDate";
import { formatCompactRupees } from "../../../../shared/formatters/formatRupees";
import { getTenderStatusLabel, getTenderStatusTone } from "../../../../shared/formatters/formatTenderStatus";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { Tender } from "../../../../shared/types/tender";
import type { TenderTableProps } from "../../interfaces/tenderScout";
import { FitScore } from "./FitScore";
import "../../styles/TenderTable.css";

export const TenderTable = ({ tenders, selectedTenderId, today, onSelectTender }: TenderTableProps) => {
  const tenderColumns: DataTableColumn<Tender>[] = [
    {
      id: "tender",
      header: "Tender",
      renderCell: (tender) => (
        <>
          <p className="tender-table-title">{tender.title}</p>
          <p className="tender-table-buyer">{tender.buyer}</p>
        </>
      ),
    },
    { id: "portal", header: "Portal", cellKind: "muted", renderCell: (tender) => tender.portalName },
    { id: "value", header: "Value", cellKind: "number", renderCell: (tender) => formatCompactRupees(tender.estimatedValueInRupees) },
    {
      id: "closes",
      header: "Closes in",
      cellKind: "number",
      renderCell: (tender) => {
        const daysLeft = countDaysUntil(tender.closesOn, today);
        return <span className={daysLeft <= 10 ? "tender-table-closes-soon" : ""}>{daysLeft} days</span>;
      },
    },
    { id: "fit", header: "Fit", renderCell: (tender) => <FitScore score={tender.fitScore} /> },
    {
      id: "status",
      header: "Status",
      renderCell: (tender) => <StatusBadge label={getTenderStatusLabel(tender.status)} tone={getTenderStatusTone(tender.status)} />,
    },
  ];

  return (
    <DataTable
      label="Tenders"
      columns={tenderColumns}
      rows={tenders}
      getRowId={(tender) => tender.id}
      selectedRowId={selectedTenderId}
      onRowClick={(tender) => onSelectTender(tender.id)}
      emptyMessage="No tenders match"
    />
  );
};

import type { TenderTableProps } from "../../interfaces/tenderScout";
import { TenderRow } from "./TenderRow";
import "../../styles/TenderTable.css";

export const TenderTable = ({ tenders, selectedTenderId, today, onSelectTender }: TenderTableProps) => (
  <div className="tender-table-frame">
    <table className="tender-table" aria-label="Tenders">
      <thead>
        <tr>
          <th>Tender</th>
          <th>Portal</th>
          <th>Value</th>
          <th>Closes in</th>
          <th>Fit</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {tenders.map((tender) => (
          <TenderRow
            key={tender.id}
            tender={tender}
            isSelected={tender.id === selectedTenderId}
            today={today}
            onSelect={() => onSelectTender(tender.id)}
          />
        ))}
      </tbody>
    </table>
  </div>
);

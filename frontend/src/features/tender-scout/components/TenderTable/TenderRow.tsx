import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { countDaysUntil } from "../../../../shared/formatters/formatDate";
import { formatCompactRupees } from "../../../../shared/formatters/formatRupees";
import { getTenderStatusLabel, getTenderStatusTone } from "../../../../shared/formatters/formatTenderStatus";
import type { TenderRowProps } from "../../interfaces/tenderScout";
import { FitScore } from "./FitScore";

export const TenderRow = ({ tender, isSelected, today, onSelect }: TenderRowProps) => {
  const daysLeft = countDaysUntil(tender.closesOn, today);
  const closesClassName = daysLeft <= 10 ? "tender-row-closes tender-row-closes-soon" : "tender-row-closes";

  return (
    <tr className={isSelected ? "tender-row tender-row-selected" : "tender-row"} onClick={onSelect}>
      <td>
        <p className="tender-row-title">{tender.title}</p>
        <p className="tender-row-buyer">{tender.buyer}</p>
      </td>
      <td className="tender-row-muted">{tender.portalName}</td>
      <td className="tender-row-number">{formatCompactRupees(tender.estimatedValueInRupees)}</td>
      <td className={closesClassName}>{daysLeft} days</td>
      <td>
        <FitScore score={tender.fitScore} />
      </td>
      <td>
        <StatusBadge label={getTenderStatusLabel(tender.status)} tone={getTenderStatusTone(tender.status)} />
      </td>
    </tr>
  );
};

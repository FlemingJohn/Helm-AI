import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { countDaysUntil, formatDate } from "../../../../shared/formatters/formatDate";
import { formatCompactRupees } from "../../../../shared/formatters/formatRupees";
import type { TenderCardProps } from "../../interfaces/tenderScout";

const getFitLevel = (fitScore: number): string => {
  if (fitScore >= 75) {
    return "high";
  }
  if (fitScore >= 50) {
    return "medium";
  }
  return "low";
};

export const TenderCard = ({ tender, today }: TenderCardProps) => {
  const daysLeft = countDaysUntil(tender.closesOn, today);
  const statusLabel = tender.status.charAt(0).toUpperCase() + tender.status.slice(1);

  return (
    <article className="tender-card">
      <div className={`tender-card-score tender-card-score-${getFitLevel(tender.fitScore)}`}>
        <span className="tender-card-score-value">{tender.fitScore}</span>
        <span className="tender-card-score-label">fit</span>
      </div>

      <div className="tender-card-body">
        <div className="tender-card-header">
          <h2 className="tender-card-title">{tender.title}</h2>
          <StatusBadge label={statusLabel} tone={tender.status === "dropped" ? "neutral" : "positive"} />
        </div>
        <p className="tender-card-meta">
          {tender.buyer} · {tender.portalName} · {formatCompactRupees(tender.estimatedValueInRupees)}
        </p>

        <ul className="tender-card-reasons">
          {tender.fitReasons.map((fitReason) => (
            <li key={fitReason.label} className={fitReason.isPositive ? "tender-card-reason-positive" : "tender-card-reason-negative"}>
              <StudioIcon name={fitReason.isPositive ? "check" : "alert"} size={14} />
              {fitReason.label}
            </li>
          ))}
        </ul>

        <p className="tender-card-documents">Needs: {tender.requiredDocuments.join(", ")}</p>
      </div>

      <div className="tender-card-deadline">
        <StudioIcon name="clock" size={15} />
        <p className="tender-card-days">{daysLeft} days left</p>
        <p className="tender-card-closes">Closes {formatDate(tender.closesOn)}</p>
      </div>
    </article>
  );
};

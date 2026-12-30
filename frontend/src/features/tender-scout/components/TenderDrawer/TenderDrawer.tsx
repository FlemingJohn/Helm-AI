import { Button } from "../../../../shared/components/Button/Button";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { countDaysUntil, formatDate } from "../../../../shared/formatters/formatDate";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { TenderDrawerProps } from "../../interfaces/tenderScout";
import { FitScore } from "../TenderTable/FitScore";
import "../../styles/TenderDrawer.css";

export const TenderDrawer = ({ tender, today, onClose }: TenderDrawerProps) => (
  <aside className="tender-drawer" aria-label="Tender details">
    <header className="tender-drawer-header">
      <p className="tender-drawer-portal">{tender.portalName}</p>
      <button type="button" className="tender-drawer-close" aria-label="Close" onClick={onClose}>
        <StudioIcon name="close" />
      </button>
    </header>
    <h2 className="tender-drawer-title">{tender.title}</h2>
    <p className="tender-drawer-buyer">{tender.buyer}</p>
    <dl className="tender-drawer-facts">
      <div>
        <dt>Value</dt>
        <dd>{formatRupees(tender.estimatedValueInRupees)}</dd>
      </div>
      <div>
        <dt>Closes</dt>
        <dd>
          {formatDate(tender.closesOn)} · {countDaysUntil(tender.closesOn, today)} days
        </dd>
      </div>
      <div>
        <dt>Fit</dt>
        <dd>
          <FitScore score={tender.fitScore} />
        </dd>
      </div>
    </dl>
    <h3 className="tender-drawer-section">Why it fits</h3>
    <ul className="tender-drawer-reasons">
      {tender.fitReasons.map((reason) => (
        <li key={reason.label} className={reason.isPositive ? "tender-drawer-reason-positive" : "tender-drawer-reason-negative"}>
          <StudioIcon name={reason.isPositive ? "check" : "alert"} size={14} />
          {reason.label}
        </li>
      ))}
    </ul>
    <h3 className="tender-drawer-section">Documents to prepare</h3>
    <ul className="tender-drawer-documents">
      {tender.requiredDocuments.map((documentName) => (
        <li key={documentName}>
          <StudioIcon name="folder" size={14} />
          {documentName}
        </li>
      ))}
    </ul>
    <div className="tender-drawer-actions">
      <Button variant="solid">Shortlist and start bid</Button>
      <Button variant="ghost">Drop</Button>
    </div>
  </aside>
);

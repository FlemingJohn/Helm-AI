import { Button } from "../../../../shared/components/Button/Button";
import { DetailList } from "../../../../shared/components/DetailList/DetailList";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { SidePanel } from "../../../../shared/components/SidePanel/SidePanel";
import { countDaysUntil, formatDate } from "../../../../shared/formatters/formatDate";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { TenderDrawerProps } from "../../interfaces/tenderScout";
import { FitScore } from "../TenderTable/FitScore";
import "../../styles/TenderDrawer.css";

export const TenderDrawer = ({ tender, today, onClose }: TenderDrawerProps) => (
  <SidePanel label="Tender details" eyebrow={tender.portalName} onClose={onClose}>
    <div>
      <h2 className="tender-drawer-title">{tender.title}</h2>
      <p className="tender-drawer-buyer">{tender.buyer}</p>
    </div>
    <DetailList
      layout="spaced"
      items={[
        { term: "Value", value: formatRupees(tender.estimatedValueInRupees) },
        { term: "Closes", value: `${formatDate(tender.closesOn)} · ${countDaysUntil(tender.closesOn, today)} days` },
        { term: "Fit", value: <FitScore score={tender.fitScore} /> },
      ]}
    />
    <section>
      <SectionHeading title="Why it fits" size="small" />
      <ul className="tender-drawer-list">
        {tender.fitReasons.map((reason) => (
          <li key={reason.label} className={reason.isPositive ? "tender-drawer-reason-positive" : "tender-drawer-reason-negative"}>
            <StudioIcon name={reason.isPositive ? "check" : "alert"} size={14} />
            {reason.label}
          </li>
        ))}
      </ul>
    </section>
    <section>
      <SectionHeading title="Documents to prepare" size="small" />
      <ul className="tender-drawer-list tender-drawer-documents">
        {tender.requiredDocuments.map((documentName) => (
          <li key={documentName}>
            <StudioIcon name="folder" size={14} />
            {documentName}
          </li>
        ))}
      </ul>
    </section>
    <div className="tender-drawer-actions">
      <Button variant="solid">Shortlist and start bid</Button>
      <Button variant="ghost">Drop</Button>
    </div>
  </SidePanel>
);

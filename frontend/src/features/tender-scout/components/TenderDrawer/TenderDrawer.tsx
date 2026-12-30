import { Button } from "../../../../shared/components/Button/Button";
import { DetailList } from "../../../../shared/components/DetailList/DetailList";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { ProgressBar } from "../../../../shared/components/ProgressBar/ProgressBar";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { SidePanel } from "../../../../shared/components/SidePanel/SidePanel";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { Tag } from "../../../../shared/components/Tag/Tag";
import { formatDate } from "../../../../shared/formatters/formatDate";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import { getTenderStatusLabel, getTenderStatusTone } from "../../../../shared/formatters/formatTenderStatus";
import { tenderCategoryIcons, tenderCategoryLabels } from "../../content/tenderCategories";
import type { TenderDrawerProps } from "../../interfaces/tenderScout";
import { DeadlineTag } from "../TenderTable/DeadlineTag";
import { FitScore } from "../TenderTable/FitScore";
import "../../styles/TenderDrawer.css";

export const TenderDrawer = ({ tender, today, onClose, onShortlist, onStartBid, onDrop }: TenderDrawerProps) => {
  const readyShare = `${tender.readyDocumentCount} of ${tender.requiredDocuments.length} ready`;

  return (
    <SidePanel label="Tender details" eyebrow="Tender details" eyebrowIconName="tender" onClose={onClose}>
      <header className="tender-drawer-header">
        <IconTile iconName={tenderCategoryIcons[tender.category]} tone="trigger" isTinted />
        <div>
          <h2 className="tender-drawer-title">{tender.title}</h2>
          <p className="tender-drawer-buyer">{tender.buyer}</p>
        </div>
      </header>
      <div className="tender-drawer-tags">
        <StatusBadge label={getTenderStatusLabel(tender.status)} tone={getTenderStatusTone(tender.status)} />
        <Tag label={tender.portalShortName} iconName="globe" />
        <Tag label={tenderCategoryLabels[tender.category]} tone="filled" />
        <DeadlineTag closesOn={tender.closesOn} today={today} />
      </div>
      <FitScore score={tender.fitScore} size="large" />
      <DetailList
        layout="boxed"
        items={[
          { term: "Value", value: formatRupees(tender.estimatedValueInRupees) },
          { term: "Published", value: formatDate(tender.publishedOn) },
          { term: "Closes", value: formatDate(tender.closesOn) },
          { term: "Portal", value: tender.portalName },
        ]}
      />
      <section>
        <SectionHeading title="Why it fits" iconName="spark" iconTone="agent" size="small" />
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
        <SectionHeading title="Documents to prepare" iconName="folder" iconTone="action" size="small" action={<span className="tender-drawer-ready">{readyShare}</span>} />
        <ProgressBar label="Documents ready" value={tender.readyDocumentCount} max={tender.requiredDocuments.length} tone="positive" width="full" />
        <ul className="tender-drawer-list tender-drawer-documents">
          {tender.requiredDocuments.map((documentName, index) => {
            const isReady = index < tender.readyDocumentCount;
            return (
              <li key={documentName} className={isReady ? "tender-drawer-document-ready" : ""}>
                <StudioIcon name={isReady ? "check" : "folder"} size={14} />
                {documentName}
              </li>
            );
          })}
        </ul>
      </section>
      <div className="tender-drawer-actions">
        {tender.status === "new" ? (
          <Button variant="solid" onClick={onShortlist}>
            Shortlist
          </Button>
        ) : null}
        {tender.status === "shortlisted" ? (
          <Button variant="solid" onClick={onStartBid}>
            Start the bid
          </Button>
        ) : null}
        {tender.status === "bidding" ? (
          <Button variant="solid">
            <StudioIcon name="folder" />
            Open bid documents
          </Button>
        ) : null}
        {tender.status !== "dropped" ? (
          <Button variant="ghost" onClick={onDrop}>
            No bid
          </Button>
        ) : null}
      </div>
    </SidePanel>
  );
};

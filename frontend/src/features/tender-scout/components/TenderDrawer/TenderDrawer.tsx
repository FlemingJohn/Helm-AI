import { Button } from "../../../../shared/components/Button/Button";
import { Disclosure } from "../../../../shared/components/Disclosure/Disclosure";
import { FactTable } from "../../../../shared/components/FactTable/FactTable";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { ProgressBar } from "../../../../shared/components/ProgressBar/ProgressBar";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { SidePanel } from "../../../../shared/components/SidePanel/SidePanel";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { Tag } from "../../../../shared/components/Tag/Tag";
import { formatDate } from "../../../../shared/formatters/formatDate";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import { getTenderStatusLabel, getTenderStatusTone } from "../../../../shared/formatters/formatTenderStatus";
import { tenderCategoryIcons, tenderCategoryLabels } from "../../content/tenderCategories";
import type { TenderDrawerProps } from "../../interfaces/tenderScout";
import { TenderDocumentTable } from "../TenderDocumentTable/TenderDocumentTable";
import { TenderReasonTable } from "../TenderReasonTable/TenderReasonTable";
import { DeadlineTag } from "../TenderTable/DeadlineTag";
import { FitScore } from "../TenderTable/FitScore";
import "../../styles/TenderDrawer.css";

export const TenderDrawer = ({ tender, today, onClose, onShortlist, onStartBid, onDrop, onOpenDocuments }: TenderDrawerProps) => {
  const fittingReasons = tender.fitReasons.filter((reason) => reason.isPositive);
  const watchOutReasons = tender.fitReasons.filter((reason) => !reason.isPositive);
  const documents = tender.requiredDocuments.map((documentName, index) => ({ name: documentName, isReady: index < tender.readyDocumentCount }));
  const readyShare = `${tender.readyDocumentCount} of ${tender.requiredDocuments.length} ready`;

  return (
    <SidePanel label="Tender details" eyebrow="Tender details" eyebrowIconName="tender" onClose={onClose}>
      <header className="tender-drawer-header">
        <IconTile iconName={tenderCategoryIcons[tender.category]} tone="trigger" isTinted />
        <div className="tender-drawer-heading">
          <h2 className="tender-drawer-title" title={tender.title}>
            {tender.title}
          </h2>
          <p className="tender-drawer-buyer" title={tender.buyer}>
            {tender.buyer}
          </p>
        </div>
      </header>
      <div className="tender-drawer-tags">
        <StatusBadge label={getTenderStatusLabel(tender.status)} tone={getTenderStatusTone(tender.status)} />
        <Tag label={tender.portalShortName} iconName="globe" />
        <Tag label={tenderCategoryLabels[tender.category]} tone="filled" />
        <DeadlineTag closesOn={tender.closesOn} today={today} />
      </div>
      <FitScore score={tender.fitScore} size="large" />
      <FactTable
        label="Tender facts"
        items={[
          { term: "Value", value: formatRupees(tender.estimatedValueInRupees) },
          { term: "Published", value: formatDate(tender.publishedOn) },
          { term: "Closes", value: formatDate(tender.closesOn) },
          { term: "Portal", value: tender.portalName },
        ]}
      />
      <section className="tender-drawer-section">
        <SectionHeading title="Why it fits" iconName="spark" iconTone="agent" size="small" />
        <Disclosure isOpenByDefault summary={<span className="tender-drawer-group tender-drawer-group-fits"><StudioIcon name="check" size={14} />Fits ({fittingReasons.length})</span>}>
          <TenderReasonTable label="Fits" reasons={fittingReasons} emptyMessage="No strong points found" />
        </Disclosure>
        <Disclosure isOpenByDefault summary={<span className="tender-drawer-group tender-drawer-group-watch"><StudioIcon name="alert" size={14} />Watch out ({watchOutReasons.length})</span>}>
          <TenderReasonTable label="Watch out" reasons={watchOutReasons} emptyMessage="Nothing to watch out for" />
        </Disclosure>
      </section>
      <section className="tender-drawer-section">
        <SectionHeading title="Documents to prepare" iconName="folder" iconTone="action" size="small" action={<span className="tender-drawer-ready">{readyShare}</span>} />
        <ProgressBar label="Documents ready" value={tender.readyDocumentCount} max={tender.requiredDocuments.length} tone="positive" width="full" />
        <TenderDocumentTable documents={documents} />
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
          <Button variant="solid" onClick={onOpenDocuments}>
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

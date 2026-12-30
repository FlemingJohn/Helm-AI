import { Card } from "../../../../shared/components/Card/Card";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { getApprovalStatusLabel, getApprovalStatusTone } from "../../../../shared/formatters/formatApprovalStatus";
import { formatCount } from "../../../../shared/formatters/formatCount";
import { formatDate } from "../../../../shared/formatters/formatDate";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import { getTenderStatusLabel, getTenderStatusTone } from "../../../../shared/formatters/formatTenderStatus";
import type { ProjectWorkListProps } from "../../interfaces/projects";
import { ProjectWorkRow } from "./ProjectWorkRow";
import "../../styles/ProjectWorkList.css";

export const ProjectWorkList = ({ detail }: ProjectWorkListProps) => (
  <div className="project-work-list">
    <Card eyebrow="Quotes" title={formatCount(detail.quotes.length, "quote", "quotes")} iconName="quotation" iconTone="approval">
      {detail.quotes.length === 0 ? (
        <EmptyState iconName="quotation" title="No quotes yet" description="Forward a client enquiry to Helm and it drafts the quote here." />
      ) : (
        <ul className="project-work-rows">
          {detail.quotes.map((quote) => (
            <ProjectWorkRow
              key={quote.id}
              iconName="quotation"
              title={`${quote.number} · ${quote.title}`}
              meta={formatRupees(quote.totalInRupees)}
              to="/studio/quotations"
              trailing={<StatusBadge label={getApprovalStatusLabel(quote.status)} tone={getApprovalStatusTone(quote.status)} />}
            />
          ))}
        </ul>
      )}
    </Card>
    <Card eyebrow="Tenders" title={formatCount(detail.tenders.length, "tender", "tenders")} iconName="tender" iconTone="trigger">
      {detail.tenders.length === 0 ? (
        <EmptyState iconName="tender" title="No tenders linked" description="Shortlist a tender in Tender Scout to link it to this project." />
      ) : (
        <ul className="project-work-rows">
          {detail.tenders.map((tender) => (
            <ProjectWorkRow
              key={tender.id}
              iconName="tender"
              title={tender.title}
              meta={`Closes ${formatDate(tender.closesOn)}`}
              to="/studio/tenders"
              trailing={<StatusBadge label={getTenderStatusLabel(tender.status)} tone={getTenderStatusTone(tender.status)} />}
            />
          ))}
        </ul>
      )}
    </Card>
    <Card eyebrow="Rule checks" title={formatCount(detail.ruleChecks.length, "check", "checks")} iconName="hull" iconTone="negative">
      {detail.ruleChecks.length === 0 ? (
        <EmptyState iconName="hull" title="No rule checks yet" description="Upload a drawing to check it against the class rule book." />
      ) : (
        <ul className="project-work-rows">
          {detail.ruleChecks.map((ruleCheck) => (
            <ProjectWorkRow
              key={ruleCheck.id}
              iconName="drawing"
              title={ruleCheck.documentName}
              meta={`${ruleCheck.failingCount} failing · ${ruleCheck.passingCount} passing`}
              to="/studio/hull-checks"
              trailing={<StatusBadge label={getApprovalStatusLabel(ruleCheck.status)} tone={getApprovalStatusTone(ruleCheck.status)} />}
            />
          ))}
        </ul>
      )}
    </Card>
  </div>
);

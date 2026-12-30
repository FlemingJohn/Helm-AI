import { useState } from "react";
import { Card } from "../../../../shared/components/Card/Card";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { SegmentedTabs } from "../../../../shared/components/SegmentedTabs/SegmentedTabs";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { getApprovalStatusLabel, getApprovalStatusTone } from "../../../../shared/formatters/formatApprovalStatus";
import { formatDate } from "../../../../shared/formatters/formatDate";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import { getTenderStatusLabel, getTenderStatusTone } from "../../../../shared/formatters/formatTenderStatus";
import type { FilterChipOption } from "../../../../shared/interfaces/pageFrame";
import type { ProjectWorkListProps, ProjectWorkView } from "../../interfaces/projects";
import { ProjectWorkRow } from "./ProjectWorkRow";
import "../../styles/ProjectWorkList.css";

export const ProjectWorkList = ({ detail }: ProjectWorkListProps) => {
  const [workView, setWorkView] = useState<ProjectWorkView>("quotes");

  const workViewOptions: FilterChipOption<ProjectWorkView>[] = [
    { value: "quotes", label: "Quotes", count: detail.quotes.length },
    { value: "tenders", label: "Tenders", count: detail.tenders.length },
    { value: "checks", label: "Rule checks", count: detail.ruleChecks.length },
  ];

  return (
    <Card eyebrow="Work" title="Everything in this project" iconName="layers" iconTone="agent" action={<SegmentedTabs label="Project work" options={workViewOptions} selectedValue={workView} onSelect={setWorkView} />}>
      {workView === "quotes" && detail.quotes.length === 0 ? (
        <EmptyState iconName="quotation" title="No quotes yet" description="Forward a client enquiry to Helm and it drafts the quote here." />
      ) : null}
      {workView === "quotes" && detail.quotes.length > 0 ? (
        <ul className="project-work-rows">
          {detail.quotes.map((quote) => (
            <ProjectWorkRow
              key={quote.id}
              iconName="quotation"
              title={quote.title}
              metaItems={[
                { iconName: "quotation", label: quote.number },
                { iconName: "card", label: formatRupees(quote.totalInRupees) },
              ]}
              to="/studio/quotations"
              trailing={<StatusBadge label={getApprovalStatusLabel(quote.status)} tone={getApprovalStatusTone(quote.status)} />}
            />
          ))}
        </ul>
      ) : null}
      {workView === "tenders" && detail.tenders.length === 0 ? (
        <EmptyState iconName="tender" title="No tenders linked" description="Shortlist a tender in Tender Scout to link it to this project." />
      ) : null}
      {workView === "tenders" && detail.tenders.length > 0 ? (
        <ul className="project-work-rows">
          {detail.tenders.map((tender) => (
            <ProjectWorkRow
              key={tender.id}
              iconName="tender"
              title={tender.title}
              metaItems={[{ iconName: "clock", label: `Closes ${formatDate(tender.closesOn)}` }]}
              to="/studio/tenders"
              trailing={<StatusBadge label={getTenderStatusLabel(tender.status)} tone={getTenderStatusTone(tender.status)} />}
            />
          ))}
        </ul>
      ) : null}
      {workView === "checks" && detail.ruleChecks.length === 0 ? (
        <EmptyState iconName="hull" title="No rule checks yet" description="Upload a drawing to check it against the class rule book." />
      ) : null}
      {workView === "checks" && detail.ruleChecks.length > 0 ? (
        <ul className="project-work-rows">
          {detail.ruleChecks.map((ruleCheck) => (
            <ProjectWorkRow
              key={ruleCheck.id}
              iconName="drawing"
              title={ruleCheck.documentName}
              metaItems={[
                { iconName: "alert", label: `${ruleCheck.failingCount} failing` },
                { iconName: "check", label: `${ruleCheck.passingCount} passing` },
              ]}
              to="/studio/hull-checks"
              trailing={<StatusBadge label={getApprovalStatusLabel(ruleCheck.status)} tone={getApprovalStatusTone(ruleCheck.status)} />}
            />
          ))}
        </ul>
      ) : null}
    </Card>
  );
};

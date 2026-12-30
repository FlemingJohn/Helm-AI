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
import type { ProjectWorkItem, ProjectWorkListProps, ProjectWorkView } from "../../interfaces/projects";
import { ProjectWorkTable } from "./ProjectWorkTable";

export const ProjectWorkList = ({ detail }: ProjectWorkListProps) => {
  const [workView, setWorkView] = useState<ProjectWorkView>("quotes");

  const workViewOptions: FilterChipOption<ProjectWorkView>[] = [
    { value: "quotes", label: "Quotes", count: detail.quotes.length },
    { value: "tenders", label: "Tenders", count: detail.tenders.length },
    { value: "checks", label: "Rule checks", count: detail.ruleChecks.length },
  ];

  const quoteItems: ProjectWorkItem[] = detail.quotes.map((quote) => ({
    id: quote.id,
    iconName: "quotation",
    title: quote.title,
    detail: `${quote.number}, ${formatRupees(quote.totalInRupees)}`,
    status: <StatusBadge label={getApprovalStatusLabel(quote.status)} tone={getApprovalStatusTone(quote.status)} />,
    to: "/studio/quotations",
  }));

  const tenderItems: ProjectWorkItem[] = detail.tenders.map((tender) => ({
    id: tender.id,
    iconName: "tender",
    title: tender.title,
    detail: `Closes ${formatDate(tender.closesOn)}`,
    status: <StatusBadge label={getTenderStatusLabel(tender.status)} tone={getTenderStatusTone(tender.status)} />,
    to: "/studio/tenders",
  }));

  const checkItems: ProjectWorkItem[] = detail.ruleChecks.map((ruleCheck) => ({
    id: ruleCheck.id,
    iconName: "drawing",
    title: ruleCheck.documentName,
    detail: `${ruleCheck.failingCount} failing, ${ruleCheck.passingCount} passing`,
    status: <StatusBadge label={getApprovalStatusLabel(ruleCheck.status)} tone={getApprovalStatusTone(ruleCheck.status)} />,
    to: "/studio/hull-checks",
  }));

  return (
    <Card eyebrow="Work" title="Everything in this project" iconName="layers" iconTone="agent" action={<SegmentedTabs label="Project work" options={workViewOptions} selectedValue={workView} onSelect={setWorkView} />}>
      {workView === "quotes" && quoteItems.length === 0 ? (
        <EmptyState iconName="quotation" title="No quotes yet" description="Forward a client enquiry to Helm and it drafts the quote here." />
      ) : null}
      {workView === "quotes" && quoteItems.length > 0 ? <ProjectWorkTable label="Quotes" items={quoteItems} /> : null}
      {workView === "tenders" && tenderItems.length === 0 ? (
        <EmptyState iconName="tender" title="No tenders linked" description="Shortlist a tender in Tender Scout to link it to this project." />
      ) : null}
      {workView === "tenders" && tenderItems.length > 0 ? <ProjectWorkTable label="Tenders" items={tenderItems} /> : null}
      {workView === "checks" && checkItems.length === 0 ? (
        <EmptyState iconName="hull" title="No rule checks yet" description="Upload a drawing to check it against the class rule book." />
      ) : null}
      {workView === "checks" && checkItems.length > 0 ? <ProjectWorkTable label="Rule checks" items={checkItems} /> : null}
    </Card>
  );
};

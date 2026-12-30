import { useMemo, useState } from "react";
import { complianceChecks } from "../../../shared/mock-data/complianceChecks";
import { knowledgeDocuments } from "../../../shared/mock-data/knowledgeDocuments";
import { vessels } from "../../../shared/mock-data/vessels";
import type { ApprovalStatus } from "../../../shared/types/approval";
import type { ComplianceFinding } from "../../../shared/types/compliance";
import type { FindingCounts, FindingFilter, FindingFilterOption, NumberedFinding, SeverityOrder } from "../interfaces/hullRuleCheck";

const severityOrder: SeverityOrder = { critical: 0, major: 1, minor: 2 };

const ruleBooks = knowledgeDocuments.filter((document) => document.kind === "rule_book");

const sortFindings = (findings: ComplianceFinding[]): NumberedFinding[] =>
  findings
    .toSorted((first, second) => {
      if (first.isPassing !== second.isPassing) {
        return first.isPassing ? 1 : -1;
      }
      return severityOrder[first.severity] - severityOrder[second.severity];
    })
    .map((finding, index) => ({ ...finding, number: index + 1 }));

const matchesFilter = (finding: NumberedFinding, filter: FindingFilter): boolean => {
  if (filter === "all") {
    return true;
  }
  if (filter === "passing") {
    return finding.isPassing;
  }
  return !finding.isPassing && finding.severity === filter;
};

export const useHullRuleCheck = (checkId: string) => {
  const complianceCheck = complianceChecks.find((candidate) => candidate.id === checkId) ?? complianceChecks[0];
  const [selectedFilter, setSelectedFilter] = useState<FindingFilter>("all");
  const [selectedRuleBookId, setSelectedRuleBookId] = useState(ruleBooks[0]?.id ?? "");
  const [status, setStatus] = useState<ApprovalStatus>(complianceCheck?.status ?? "draft");

  const numberedFindings = useMemo(() => sortFindings(complianceCheck?.findings ?? []), [complianceCheck]);
  const [selectedFindingId, setSelectedFindingId] = useState(numberedFindings[0]?.id ?? "");

  const findingCounts = useMemo<FindingCounts>(() => {
    const failingFindings = numberedFindings.filter((finding) => !finding.isPassing);
    return {
      passing: numberedFindings.length - failingFindings.length,
      failing: failingFindings.length,
      critical: failingFindings.filter((finding) => finding.severity === "critical").length,
      major: failingFindings.filter((finding) => finding.severity === "major").length,
      minor: failingFindings.filter((finding) => finding.severity === "minor").length,
    };
  }, [numberedFindings]);

  const filterOptions: FindingFilterOption[] = [
    { value: "all", label: "All", count: numberedFindings.length },
    { value: "critical", label: "Critical", count: findingCounts.critical },
    { value: "major", label: "Major", count: findingCounts.major },
    { value: "minor", label: "Minor", count: findingCounts.minor },
    { value: "passing", label: "Passing", count: findingCounts.passing },
  ];

  const visibleFindings = numberedFindings.filter((finding) => matchesFilter(finding, selectedFilter));
  const selectedFinding = numberedFindings.find((finding) => finding.id === selectedFindingId);
  const vessel = vessels.find((candidate) => candidate.id === complianceCheck?.vesselId);

  return {
    complianceCheck,
    status,
    vessel,
    findingCounts,
    numberedFindings,
    failingFindings: visibleFindings.filter((finding) => !finding.isPassing),
    passingFindings: visibleFindings.filter((finding) => finding.isPassing),
    filterOptions,
    selectedFilter,
    setSelectedFilter,
    selectedFinding,
    selectedFindingId,
    setSelectedFindingId,
    ruleBooks,
    selectedRuleBookId,
    setSelectedRuleBookId,
    sendForSignOff: () => setStatus("waiting_for_approval"),
  };
};

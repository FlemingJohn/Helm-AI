import { useMemo, useState } from "react";
import { complianceChecks } from "../../../shared/mock-data/complianceChecks";
import { knowledgeDocuments } from "../../../shared/mock-data/knowledgeDocuments";
import { vessels } from "../../../shared/mock-data/vessels";
import type { FindingCounts, FindingView, SeverityOrder } from "../interfaces/hullRuleCheck";

const severityOrder: SeverityOrder = { critical: 0, major: 1, minor: 2 };

const ruleBooks = knowledgeDocuments.filter((document) => document.kind === "rule_book");

export const useHullRuleCheck = (checkId: string) => {
  const complianceCheck = complianceChecks.find((candidate) => candidate.id === checkId) ?? complianceChecks[0];
  const [findingView, setFindingView] = useState<FindingView>("all");
  const [selectedRuleBookId, setSelectedRuleBookId] = useState(ruleBooks[0]?.id ?? "");

  const findingCounts = useMemo<FindingCounts>(() => {
    const findings = complianceCheck?.findings ?? [];
    const passing = findings.filter((finding) => finding.isPassing).length;
    return { passing, failing: findings.length - passing };
  }, [complianceCheck]);

  const visibleFindings = useMemo(() => {
    const findings = complianceCheck?.findings ?? [];
    const filteredFindings = findingView === "failing" ? findings.filter((finding) => !finding.isPassing) : findings;
    return filteredFindings.toSorted((first, second) => {
      if (first.isPassing !== second.isPassing) {
        return first.isPassing ? 1 : -1;
      }
      return severityOrder[first.severity] - severityOrder[second.severity];
    });
  }, [complianceCheck, findingView]);

  const vessel = vessels.find((candidate) => candidate.id === complianceCheck?.vesselId);

  return {
    complianceCheck,
    vessel,
    findingCounts,
    visibleFindings,
    findingView,
    setFindingView,
    ruleBooks,
    selectedRuleBookId,
    setSelectedRuleBookId,
  };
};

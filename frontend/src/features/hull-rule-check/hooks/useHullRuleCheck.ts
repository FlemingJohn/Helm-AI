import { useMemo, useState } from "react";
import { complianceChecks } from "../../../shared/mock-data/complianceChecks";
import { vessels } from "../../../shared/mock-data/vessels";
import type { FindingCounts, SeverityOrder } from "../interfaces/hullRuleCheck";

const severityOrder: SeverityOrder = { critical: 0, major: 1, minor: 2 };

export const useHullRuleCheck = (checkId: string) => {
  const complianceCheck = complianceChecks.find((candidate) => candidate.id === checkId) ?? complianceChecks[0];
  const [showFailingOnly, setShowFailingOnly] = useState(false);

  const findingCounts = useMemo<FindingCounts>(() => {
    const findings = complianceCheck?.findings ?? [];
    const passing = findings.filter((finding) => finding.isPassing).length;
    return { passing, failing: findings.length - passing };
  }, [complianceCheck]);

  const visibleFindings = useMemo(() => {
    const findings = complianceCheck?.findings ?? [];
    const filteredFindings = showFailingOnly ? findings.filter((finding) => !finding.isPassing) : findings;
    return filteredFindings.toSorted((first, second) => {
      if (first.isPassing !== second.isPassing) {
        return first.isPassing ? 1 : -1;
      }
      return severityOrder[first.severity] - severityOrder[second.severity];
    });
  }, [complianceCheck, showFailingOnly]);

  const toggleFailingOnly = () => {
    setShowFailingOnly((currentValue) => !currentValue);
  };

  const vessel = vessels.find((candidate) => candidate.id === complianceCheck?.vesselId);

  return { complianceCheck, vessel, findingCounts, visibleFindings, showFailingOnly, toggleFailingOnly };
};

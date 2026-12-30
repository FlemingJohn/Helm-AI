import type { ComplianceCheck, ComplianceFinding, FindingSeverity } from "../../../shared/types/compliance";
import type { Vessel } from "../../../shared/types/vessel";

export interface FindingCounts {
  passing: number;
  failing: number;
}

export interface CheckSummaryProps {
  complianceCheck: ComplianceCheck;
  vessel: Vessel | undefined;
  findingCounts: FindingCounts;
}

export interface FindingListProps {
  findings: ComplianceFinding[];
  showFailingOnly: boolean;
  onToggleFailingOnly: () => void;
}

export interface FindingCardProps {
  finding: ComplianceFinding;
}

export type SeverityOrder = Record<FindingSeverity, number>;

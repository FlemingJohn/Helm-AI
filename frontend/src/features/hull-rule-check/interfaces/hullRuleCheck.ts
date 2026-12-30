import type { ComplianceCheck, ComplianceFinding, FindingSeverity } from "../../../shared/types/compliance";
import type { KnowledgeDocument } from "../../../shared/types/knowledge";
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

export type FindingView = "all" | "failing";

export interface FindingListProps {
  findings: ComplianceFinding[];
  findingView: FindingView;
  onFindingViewChange: (findingView: FindingView) => void;
}

export interface CheckSetupProps {
  complianceCheck: ComplianceCheck;
  ruleBooks: KnowledgeDocument[];
  selectedRuleBookId: string;
  onSelectRuleBook: (ruleBookId: string) => void;
}

export interface FindingCardProps {
  finding: ComplianceFinding;
}

export type SeverityOrder = Record<FindingSeverity, number>;

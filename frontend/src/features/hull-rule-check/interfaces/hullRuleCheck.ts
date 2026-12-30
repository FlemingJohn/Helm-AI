import type { FilterChipOption } from "../../../shared/interfaces/pageFrame";
import type { ComplianceCheck, ComplianceFinding, FindingSeverity } from "../../../shared/types/compliance";
import type { KnowledgeDocument } from "../../../shared/types/knowledge";
import type { Vessel } from "../../../shared/types/vessel";

export interface FindingCounts {
  passing: number;
  failing: number;
  critical: number;
  major: number;
  minor: number;
}

export type FindingFilter = FindingSeverity | "all" | "passing";

export type FindingFilterOption = FilterChipOption<FindingFilter>;

export interface NumberedFinding extends ComplianceFinding {
  number: number;
}

export interface CheckSummaryProps {
  complianceCheck: ComplianceCheck;
  vessel: Vessel | undefined;
  findingCounts: FindingCounts;
}

export interface FindingListProps {
  failingFindings: NumberedFinding[];
  passingFindings: NumberedFinding[];
  filterOptions: FindingFilterOption[];
  selectedFilter: FindingFilter;
  selectedFindingId: string;
  onFilterChange: (filter: FindingFilter) => void;
  onSelectFinding: (findingId: string) => void;
}

export interface FindingTableProps {
  label: string;
  findings: NumberedFinding[];
  selectedFindingId: string;
  onSelectFinding: (findingId: string) => void;
}

export interface DrawingPreviewProps {
  documentName: string;
  findings: NumberedFinding[];
  selectedFindingId: string;
  onSelectFinding: (findingId: string) => void;
}

export interface FindingDetailProps {
  finding: NumberedFinding;
}

export interface CheckSetupProps {
  complianceCheck: ComplianceCheck;
  ruleBooks: KnowledgeDocument[];
  selectedRuleBookId: string;
  isChecking: boolean;
  onSelectRuleBook: (ruleBookId: string) => void;
  onCheckAgain: () => void;
}

export interface SignOffDialogProps {
  failingCount: number;
  signOffBy: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export type SeverityOrder = Record<FindingSeverity, number>;

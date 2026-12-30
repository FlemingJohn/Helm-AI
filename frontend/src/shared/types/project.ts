import type { ApprovalStatus } from "./approval";
import type { TenderStatus } from "./tender";

export interface ProjectSummary {
  id: string;
  vesselId: string;
  stage: string;
  stageIndex: number;
  nextStep: string;
  quotationCount: number;
  tenderCount: number;
  ruleCheckCount: number;
  openFindingCount: number;
  valueInRupees: number;
  memberNames: string[];
  updatedOn: string;
}

export interface ProjectQuote {
  id: string;
  number: string;
  title: string;
  totalInRupees: number;
  status: ApprovalStatus;
}

export interface ProjectTender {
  id: string;
  title: string;
  closesOn: string;
  status: TenderStatus;
}

export interface ProjectRuleCheck {
  id: string;
  documentName: string;
  failingCount: number;
  passingCount: number;
  status: ApprovalStatus;
}

export interface ProjectActivity {
  id: string;
  title: string;
  detail: string;
  happenedOn: string;
  kind: "quote" | "tender" | "check" | "note";
}

export interface ProjectDetail {
  projectId: string;
  quotes: ProjectQuote[];
  tenders: ProjectTender[];
  ruleChecks: ProjectRuleCheck[];
  activity: ProjectActivity[];
}

import type { ApprovalStatus } from "./approval";

export type FindingSeverity = "critical" | "major" | "minor";

export interface DrawingPoint {
  x: number;
  y: number;
}

export interface ComplianceFinding {
  id: string;
  itemChecked: string;
  requiredValue: string;
  actualValue: string;
  clauseReference: string;
  isPassing: boolean;
  severity: FindingSeverity;
  suggestion: string;
  drawingPoint: DrawingPoint;
}

export interface ComplianceCheck {
  id: string;
  vesselId: string;
  documentName: string;
  ruleBookName: string;
  findings: ComplianceFinding[];
  status: ApprovalStatus;
  checkedOn: string;
  signOffBy: string;
}

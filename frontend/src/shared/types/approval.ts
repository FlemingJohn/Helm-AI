import type { DetailItem } from "../interfaces/layout";

export type ApprovalStatus = "draft" | "waiting_for_approval" | "approved" | "sent_back";

export type ApprovalItemKind = "quotation" | "compliance_report";

export interface ApprovalItem {
  id: string;
  kind: ApprovalItemKind;
  title: string;
  requestedBy: string;
  approver: string;
  requestedOn: string;
  status: ApprovalStatus;
  workflowName: string;
  previewTitle: string;
  previewItems: DetailItem[];
  previewNote: string;
}

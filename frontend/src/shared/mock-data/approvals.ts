import type { ApprovalItem } from "../types/approval";

export const approvalItems: ApprovalItem[] = [
  { id: "approval-1", kind: "quotation", title: "Q-2026-014 hull renewal", requestedBy: "Costing agent", approver: "Commercial Head (sample)", requestedOn: "2026-12-29", status: "waiting_for_approval" },
  { id: "approval-2", kind: "compliance_report", title: "Midship section rev C check", requestedBy: "Report agent", approver: "Naval Architect (sample)", requestedOn: "2026-12-28", status: "waiting_for_approval" },
];

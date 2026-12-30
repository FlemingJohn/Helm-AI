import type { ApprovalItem } from "../types/approval";

export const approvalItems: ApprovalItem[] = [
  {
    id: "approval-1",
    kind: "quotation",
    title: "Q-2026-014 hull renewal",
    requestedBy: "Costing agent",
    approver: "Commercial Head (sample)",
    requestedOn: "2026-12-29",
    status: "waiting_for_approval",
    workflowName: "Quotation copilot",
    previewTitle: "Quote for Coastal Authority (sample)",
    previewItems: [
      { term: "Work items", value: "3" },
      { term: "Margin", value: "18%" },
      { term: "Total before tax", value: "₹20,75,856" },
    ],
    previewNote: "Renew bottom shell plates, blast and repaint the hull, and replace sacrificial anodes during the January dry-dock.",
  },
  {
    id: "approval-2",
    kind: "compliance_report",
    title: "Midship section rev C check",
    requestedBy: "Report agent",
    approver: "Naval Architect (sample)",
    requestedOn: "2026-12-28",
    status: "waiting_for_approval",
    workflowName: "Hull rule check",
    previewTitle: "Rule check report for Sample Patrol Boat 32",
    previewItems: [
      { term: "Failing", value: "3" },
      { term: "Passing", value: "2" },
      { term: "Worst", value: "Critical" },
    ],
    previewNote: "Side longitudinal section modulus is 104 cm³ against 112 cm³ required. Bottom shell plate is 0.5 mm under the rule.",
  },
];

import type { WorkflowRun } from "../types/workflowRun";

export const workflowRuns: WorkflowRun[] = [
  {
    id: "run-1",
    workflowName: "Quotation copilot",
    startedOn: "2026-12-29T10:12:00",
    elapsedSeconds: 74,
    costInRupees: 18,
    steps: [
      { id: "step-1", label: "Material sheet loaded", detail: "148 rows from material-rates-december.xlsx", agentName: "Sheet reader", status: "done", needsApproval: false },
      { id: "step-2", label: "Scope extracted", detail: "3 work items from the enquiry mail", agentName: "Scope agent", status: "done", needsApproval: false },
      { id: "step-3", label: "Costs estimated", detail: "Material, labour and an 18% margin", agentName: "Costing agent", status: "done", needsApproval: false },
      { id: "step-4", label: "Commercial head approves", detail: "Draft quote waits for a person", agentName: "Approval gate", status: "running", needsApproval: true },
      { id: "step-5", label: "Quote sent to client", detail: "Goes out only after approval", agentName: "Delivery agent", status: "waiting", needsApproval: false },
    ],
  },
  {
    id: "run-2",
    workflowName: "Hull rule check",
    startedOn: "2026-12-28T16:40:00",
    elapsedSeconds: 212,
    costInRupees: 41,
    steps: [
      { id: "step-1", label: "Drawing read", detail: "midship-section-rev-c.pdf", agentName: "Drawing reader", status: "done", needsApproval: false },
      { id: "step-2", label: "Rules matched", detail: "Hull and structure chapter", agentName: "Rule agent", status: "done", needsApproval: false },
      { id: "step-3", label: "Findings written", detail: "3 failing, 2 passing", agentName: "Report agent", status: "done", needsApproval: false },
      { id: "step-4", label: "Naval architect signs off", detail: "Report waits for sign-off", agentName: "Approval gate", status: "running", needsApproval: true },
    ],
  },
  {
    id: "run-3",
    workflowName: "Morning tender digest",
    startedOn: "2026-12-30T07:00:00",
    elapsedSeconds: 96,
    costInRupees: 12,
    steps: [
      { id: "step-1", label: "Portals read", detail: "2 portals, 31 new notices", agentName: "Tender agent", status: "done", needsApproval: false },
      { id: "step-2", label: "Tenders scored", detail: "4 tenders above a fit of 50", agentName: "Tender agent", status: "done", needsApproval: false },
      { id: "step-3", label: "Digest sent", detail: "Mailed to the bids team", agentName: "Delivery agent", status: "done", needsApproval: false },
    ],
  },
];

import type { RunDiagramNode } from "../interfaces/runDiagram";

export const runDiagramNodes: RunDiagramNode[] = [
  { id: "trigger", stepNumber: "01", title: "Work comes in", description: "An enquiry mail, a new tender or an uploaded drawing starts a run.", isApprovalGate: false },
  { id: "context", stepNumber: "02", title: "Context is gathered", description: "Rate sheets, rule clauses and past projects are pulled in.", isApprovalGate: false },
  { id: "agents", stepNumber: "03", title: "Agents work", description: "Each agent does its step and passes a draft along.", isApprovalGate: false },
  { id: "approval", stepNumber: "04", title: "A person approves", description: "The run waits until the right person signs off or sends it back.", isApprovalGate: true },
  { id: "delivery", stepNumber: "05", title: "Output is delivered", description: "The quote, shortlist or report goes out, with the run on record.", isApprovalGate: false },
];

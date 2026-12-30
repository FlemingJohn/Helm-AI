import type { MenuStageRow, MenuWorkflowNode } from "../interfaces/menuPreview";

export const menuWorkflowNodes: MenuWorkflowNode[] = [
  { kind: "Trigger", iconName: "play", title: "Enquiry received", subtitle: "Runs when mail arrives", rows: [{ label: "Starts from", value: "Email" }] },
  { kind: "Agent", iconName: "spark", title: "Quotation Copilot", subtitle: "Prices the work", rows: [{ label: "Rate sheet", value: "December" }] },
  { kind: "Agent", iconName: "shield", title: "Margin check", subtitle: "Checks every line", rows: [{ label: "Checks", value: "High" }] },
];

export const menuStageRows: MenuStageRow[] = [
  { stage: "PRICE", label: "Quotation Copilot", iconName: "quotation" },
  { stage: "FIND", label: "Tender Scout", iconName: "tender" },
  { stage: "CHECK", label: "Hull Rule Check", iconName: "hull" },
  { stage: "APPROVE", label: "Named sign-off", iconName: "shield" },
];

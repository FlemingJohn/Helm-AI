import type { AddNodeOption } from "../interfaces/workflowEditor";

export const addNodeOptions: AddNodeOption[] = [
  { kind: "agent", label: "Agent", description: "Hand the work to a Helm agent", iconName: "agent" },
  { kind: "action", label: "Action", description: "Read a sheet, send a mail or save a file", iconName: "bolt" },
  { kind: "approval", label: "Approval", description: "Wait for a person to approve", iconName: "shield" },
  { kind: "condition", label: "If / else", description: "Take a different path on a rule", iconName: "branch" },
];

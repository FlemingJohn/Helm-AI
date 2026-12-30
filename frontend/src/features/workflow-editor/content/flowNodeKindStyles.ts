import type { FlowNodeKind } from "../../../shared/types/workflowGraph";
import type { FlowNodeKindStyle } from "../interfaces/workflowEditor";

export const flowNodeKindStyles: Record<FlowNodeKind, FlowNodeKindStyle> = {
  trigger: { label: "Trigger", iconName: "play" },
  agent: { label: "Agent", iconName: "agent" },
  action: { label: "Action", iconName: "bolt" },
  approval: { label: "Approval", iconName: "shield" },
  condition: { label: "Condition", iconName: "branch" },
};

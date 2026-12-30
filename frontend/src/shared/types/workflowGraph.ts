import type { StudioIconName } from "../interfaces/icon";

export type FlowNodeKind = "trigger" | "agent" | "action" | "approval" | "condition";

export interface FlowNodeDetail {
  term: string;
  value: string;
}

export interface FlowNode {
  id: string;
  kind: FlowNodeKind;
  title: string;
  subtitle: string;
  iconName: StudioIconName;
  details: FlowNodeDetail[];
  instructions: string;
}

export interface FlowConnection {
  fromNodeId: string;
  toNodeId: string;
  label: string;
}

export interface WorkflowGraph {
  id: string;
  name: string;
  nodes: FlowNode[];
  connections: FlowConnection[];
  retryNote: string;
}

import type { StudioIconName } from "../interfaces/icon";

export type ChatAuthor = "user" | "agent" | "helm";

export type ChatGroup = "today" | "yesterday" | "week";

export type ChatRunStepState = "done" | "running" | "waiting";

export interface ChatQuoteLine {
  label: string;
  amountInRupees: number;
}

export interface ChatQuoteBlock {
  kind: "quote";
  title: string;
  totalInRupees: number;
  summary: string;
  lines: ChatQuoteLine[];
  path: string;
}

export interface ChatRuleRow {
  label: string;
  value: string;
  isPassing: boolean;
}

export interface ChatRuleCheckBlock {
  kind: "rule-check";
  title: string;
  failingCount: number;
  totalCount: number;
  summary: string;
  rows: ChatRuleRow[];
  path: string;
}

export interface ChatTenderBlock {
  kind: "tender";
  title: string;
  closingNote: string;
  fitScore: number;
  valueLabel: string;
  similarJobCount: number;
  path: string;
}

export interface ChatRunStep {
  label: string;
  state: ChatRunStepState;
  durationLabel: string;
}

export interface ChatRunBlock {
  kind: "run";
  workflowName: string;
  stepNote: string;
  completedStepCount: number;
  steps: ChatRunStep[];
  path: string;
}

export interface ChatApprovalBlock {
  kind: "approval";
  id: string;
  question: string;
  askedNote: string;
  path: string;
}

export interface ChatWorkflowStep {
  iconName: StudioIconName;
  label: string;
}

export interface ChatSaveWorkflowBlock {
  kind: "save-workflow";
  note: string;
  workflowName: string;
  steps: ChatWorkflowStep[];
}

export type ChatBlock = ChatQuoteBlock | ChatRuleCheckBlock | ChatTenderBlock | ChatRunBlock | ChatApprovalBlock | ChatSaveWorkflowBlock;

export interface ChatMessage {
  id: string;
  author: ChatAuthor;
  senderName: string;
  iconName: StudioIconName;
  metaIconName?: StudioIconName;
  metaLabel?: string;
  text: string;
  blocks: ChatBlock[];
}

export interface ChatThread {
  id: string;
  title: string;
  agentName: string;
  agentIconName: StudioIconName;
  projectName: string;
  group: ChatGroup;
  updatedOn: string;
  lastActivityLabel: string;
  messages: ChatMessage[];
}

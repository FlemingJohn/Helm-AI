import type { ReactNode } from "react";
import type { StudioIconName } from "../../../shared/interfaces/icon";
import type {
  ChatApprovalBlock,
  ChatBlock,
  ChatMessage,
  ChatQuoteBlock,
  ChatRuleCheckBlock,
  ChatRunBlock,
  ChatSaveWorkflowBlock,
  ChatTenderBlock,
  ChatThread,
} from "../../../shared/types/chat";

export type ApprovalDecision = "approved" | "sent-back";

export interface ChatDraft {
  prompt: string;
  agentName: string;
}

export interface ContextOption {
  id: string;
  iconName: StudioIconName;
  group: string;
  label: string;
}

export interface ChatHeaderProps {
  thread: ChatThread;
}

export interface ChatThreadViewProps {
  messages: ChatMessage[];
  decisions: Record<string, ApprovalDecision>;
  onDecide: (approvalId: string, decision: ApprovalDecision) => void;
  onSaveWorkflow: (block: ChatSaveWorkflowBlock) => void;
}

export interface ChatMessageItemProps {
  message: ChatMessage;
  decisions: Record<string, ApprovalDecision>;
  onDecide: (approvalId: string, decision: ApprovalDecision) => void;
  onSaveWorkflow: (block: ChatSaveWorkflowBlock) => void;
}

export interface ChatBlockViewProps {
  block: ChatBlock;
  decisions: Record<string, ApprovalDecision>;
  onDecide: (approvalId: string, decision: ApprovalDecision) => void;
  onSaveWorkflow: (block: ChatSaveWorkflowBlock) => void;
}

export interface ChatCardProps {
  iconName: StudioIconName;
  title: string;
  status?: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  isWide?: boolean;
}

export interface QuoteBlockProps {
  block: ChatQuoteBlock;
}

export interface RuleCheckBlockProps {
  block: ChatRuleCheckBlock;
}

export interface TenderBlockProps {
  block: ChatTenderBlock;
}

export interface RunBlockProps {
  block: ChatRunBlock;
}

export interface ApprovalBlockProps {
  block: ChatApprovalBlock;
  decision?: ApprovalDecision;
  onDecide: (approvalId: string, decision: ApprovalDecision) => void;
}

export interface SaveWorkflowBlockProps {
  block: ChatSaveWorkflowBlock;
  onSave: (block: ChatSaveWorkflowBlock) => void;
}

export interface SaveWorkflowDialogProps {
  block: ChatSaveWorkflowBlock;
  onClose: () => void;
  onSave: () => void;
  onEdit: () => void;
}

export interface ChatComposerProps {
  onSend: (text: string) => void;
}

export interface ContextMenuProps {
  options: ContextOption[];
  onPick: (option: ContextOption) => void;
}

export interface AllChatsGroupProps {
  title: string;
  threads: ChatThread[];
}

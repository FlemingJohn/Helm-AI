import type { PromptSuggestion } from "../../../shared/types/composer";
import type { NoticedItem } from "../../../shared/types/noticed";
import type { WorkflowTemplate } from "../../../shared/types/workflowTemplate";

export interface ComposerProps {
  promptText: string;
  onPromptTextChange: (promptText: string) => void;
  onSend: (agentLabel: string, promptText: string) => void;
  onAttach: () => void;
}

export interface PromptChipsProps {
  suggestions: PromptSuggestion[];
  onPick: (prompt: string) => void;
}

export interface NoticedCardProps {
  item: NoticedItem;
  onDismiss: (itemId: string) => void;
}

export interface RecommendedWorkflowsProps {
  templates: WorkflowTemplate[];
}

export interface RecommendedWorkflowCardProps {
  template: WorkflowTemplate;
}

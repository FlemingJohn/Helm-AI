import type { StudioIconName } from "../../../shared/interfaces/icon";
import type { PromptSuggestion } from "../../../shared/types/composer";
import type { WorkflowTemplate } from "../../../shared/types/workflowTemplate";

export interface ComposerProps {
  promptText: string;
  onPromptTextChange: (promptText: string) => void;
  onSend: (agentLabel: string) => void;
  onAttach: () => void;
}

export interface PromptChipsProps {
  suggestions: PromptSuggestion[];
  onPick: (prompt: string) => void;
}

export interface WaitingItem {
  id: string;
  kind: string;
  title: string;
  detail: string;
  path: string;
  iconName: StudioIconName;
  isLive: boolean;
}

export interface WaitingSectionProps {
  items: WaitingItem[];
}

export interface WaitingCardProps {
  item: WaitingItem;
}

export interface RecommendedWorkflowsProps {
  templates: WorkflowTemplate[];
}

export interface RecommendedWorkflowCardProps {
  template: WorkflowTemplate;
}

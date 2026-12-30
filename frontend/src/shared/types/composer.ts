export type ComposerMode = "auto" | "plan_first" | "manual";

export interface ComposerModeOption {
  value: ComposerMode;
  label: string;
  description: string;
}

export interface ModelOption {
  id: string;
  label: string;
  provider: string;
}

export interface EffortOption {
  value: string;
  label: string;
}

export interface PromptSuggestion {
  id: string;
  label: string;
  prompt: string;
}

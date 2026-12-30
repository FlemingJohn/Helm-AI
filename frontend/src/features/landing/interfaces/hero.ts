export interface PromptSuggestion {
  id: string;
  label: string;
  promptText: string;
}

export interface PromptBoxProps {
  promptText: string;
  selectedSuggestionId: string | null;
  onPromptTextChange: (promptText: string) => void;
  onSelectSuggestion: (suggestion: PromptSuggestion) => void;
  onSubmitPrompt: () => void;
}

import type { StudioIconName } from "../../../shared/interfaces/icon";

export interface PromptSuggestion {
  id: string;
  label: string;
  promptText: string;
  iconName: StudioIconName;
}

export interface PromptBoxProps {
  promptText: string;
  selectedSuggestionId: string | null;
  onPromptTextChange: (promptText: string) => void;
  onSelectSuggestion: (suggestion: PromptSuggestion) => void;
  onSubmitPrompt: () => void;
}

export interface HeadlineLine {
  words: string[];
  endsWithSignalStop: boolean;
}

export interface AudienceSegment {
  label: string;
  iconName: StudioIconName;
}

export type WireframePosition = "left" | "bottom-left" | "right";

export interface WireframeCardProps {
  position: WireframePosition;
}

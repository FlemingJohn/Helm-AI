import type { StudioIconName } from "../../../shared/interfaces/icon";

export interface FilmSuggestion {
  label: string;
  iconName: StudioIconName;
}

export interface FilmWorkflowCard {
  title: string;
  description: string;
  iconName: StudioIconName;
  toolIconNames: StudioIconName[];
}

export interface FilmWorkflowCardProps {
  workflow: FilmWorkflowCard;
}

import type { StudioIconName } from "../../../shared/interfaces/icon";
import type { BackdropTone } from "../../../shared/interfaces/texturedBackdrop";

export type AgentIllustrationName = "quotation" | "tender" | "hull";

export interface AgentProduct {
  id: string;
  numberLabel: string;
  name: string;
  iconName: StudioIconName;
  summary: string;
  studioPath: string;
  secondaryLabel: string;
  tone: BackdropTone;
  illustrationName: AgentIllustrationName;
}

export interface AgentCardProps {
  agent: AgentProduct;
  isExpanded: boolean;
  onExpand: () => void;
}

export interface AgentIllustrationProps {
  illustrationName: AgentIllustrationName;
}

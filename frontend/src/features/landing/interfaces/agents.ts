import type { StudioIconName } from "../../../shared/interfaces/icon";

export interface AgentProduct {
  id: string;
  name: string;
  iconName: StudioIconName;
  summary: string;
  outcomes: string[];
  studioPath: string;
}

export interface AgentCardProps {
  agent: AgentProduct;
  isExpanded: boolean;
  onExpand: () => void;
}

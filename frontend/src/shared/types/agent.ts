import type { StudioIconName } from "../interfaces/icon";
export type AgentOrigin = "system" | "custom";

export interface Agent {
  id: string;
  name: string;
  iconName: StudioIconName;
  slug: string;
  description: string;
  origin: AgentOrigin;
  toolCount: number;
  skillCount: number;
  madeBy: string;
  runsThisWeek: number;
  usedIn: string[];
}

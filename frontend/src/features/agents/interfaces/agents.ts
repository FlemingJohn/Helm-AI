import type { FilterChipOption } from "../../../shared/interfaces/pageFrame";
import type { Agent, AgentOrigin } from "../../../shared/types/agent";

export type AgentOriginOption = FilterChipOption<AgentOrigin>;

export interface AgentGridProps {
  agents: Agent[];
}

export interface AgentCardProps {
  agent: Agent;
}

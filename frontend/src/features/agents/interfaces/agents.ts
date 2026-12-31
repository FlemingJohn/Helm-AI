import type { Agent, AgentOrigin } from "../../../shared/types/agent";

export interface AgentSectionContent {
  origin: AgentOrigin;
  title: string;
  description: string;
}

export interface AgentGridProps {
  agents: Agent[];
  origin: AgentOrigin;
  onCreate: () => void;
}

export interface AgentCardProps {
  agent: Agent;
}

export interface AgentSectionProps {
  content: AgentSectionContent;
  agents: Agent[];
  isLoading: boolean;
  onCreate: () => void;
}

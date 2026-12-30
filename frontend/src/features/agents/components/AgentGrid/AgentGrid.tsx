import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { AgentGridProps } from "../../interfaces/agents";
import { AgentCard } from "./AgentCard";

export const AgentGrid = ({ agents, origin }: AgentGridProps) => (
  <CardGrid layout="three-columns">
    {agents.map((agent) => (
      <AgentCard key={agent.id} agent={agent} />
    ))}
    {origin === "custom" ? (
      <button type="button" className="agent-grid-create">
        <StudioIcon name="plus" size={18} />
        <span className="agent-grid-create-title">Create a custom agent</span>
        <span className="agent-grid-create-text">Start from a system agent and give it your own instructions.</span>
      </button>
    ) : null}
  </CardGrid>
);

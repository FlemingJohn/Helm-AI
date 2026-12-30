import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import type { AgentGridProps } from "../../interfaces/agents";
import { AgentCard } from "./AgentCard";

export const AgentGrid = ({ agents }: AgentGridProps) => {
  if (agents.length === 0) {
    return <EmptyState iconName="agent" title="No agents match" description="Try another word, or create a custom agent from a system one." />;
  }

  return (
    <CardGrid layout="three-columns">
      {agents.map((agent) => (
        <AgentCard key={agent.id} agent={agent} />
      ))}
    </CardGrid>
  );
};

import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { Pagination } from "../../../../shared/components/Pagination/Pagination";
import { usePagedItems } from "../../../../shared/hooks/usePagedItems";
import type { AgentGridProps } from "../../interfaces/agents";
import { AgentCard } from "./AgentCard";

const agentPageSizes = [8, 16, 32];

export const AgentGrid = ({ agents, origin }: AgentGridProps) => {
  const { pageItems, hasPages, pagination } = usePagedItems(agents, agentPageSizes);

  return (
    <>
      <CardGrid layout="auto-narrow">
        {pageItems.map((agent) => (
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
      {hasPages ? <Pagination unitLabel="Agents" {...pagination} /> : null}
    </>
  );
};

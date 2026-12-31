import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { Pagination } from "../../../../shared/components/Pagination/Pagination";
import { usePagedItems } from "../../../../shared/hooks/usePagedItems";
import type { AgentGridProps } from "../../interfaces/agents";
import { AgentCard } from "./AgentCard";

const agentPageSizes = [8, 16, 32];

export const AgentGrid = ({ agents, origin, onCreate }: AgentGridProps) => {
  const { pageItems, hasPages, pagination } = usePagedItems(agents, agentPageSizes);

  return (
    <>
      <CardGrid layout="auto-narrow">
        {pageItems.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
        {origin === "custom" ? (
          <button type="button" className="agent-grid-create" onClick={onCreate}>
            <span className="agent-grid-create-title">
              <StudioIcon name="plus" size={16} />
              Create a custom agent
            </span>
            <span className="agent-grid-create-text">Start from a system agent</span>
          </button>
        ) : null}
      </CardGrid>
      {hasPages ? <Pagination unitLabel="Agents" {...pagination} /> : null}
    </>
  );
};

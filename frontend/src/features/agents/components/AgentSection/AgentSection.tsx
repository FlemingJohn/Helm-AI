import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { Skeleton } from "../../../../shared/components/Skeleton/Skeleton";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { formatCount } from "../../../../shared/formatters/formatCount";
import type { AgentSectionProps } from "../../interfaces/agents";
import { AgentGrid } from "../AgentGrid/AgentGrid";

export const AgentSection = ({ content, agents, isLoading, onCreate }: AgentSectionProps) => {
  const isSystem = content.origin === "system";

  return (
    <section className="agent-section" aria-label={content.title}>
      <SectionHeading
        title={content.title}
        description={content.description}
        iconName={isSystem ? "shield" : "users"}
        iconTone={isSystem ? "agent" : "condition"}
        action={<MetaLine iconName="agent">{formatCount(agents.length, "agent", "agents")}</MetaLine>}
      />
      {isLoading ? <Skeleton shape="card" count={3} /> : null}
      {!isLoading && agents.length === 0 && isSystem ? <EmptyState iconName="agent" title="No agents match" description="Try another word or clear the search." /> : null}
      {!isLoading && (agents.length > 0 || !isSystem) ? <AgentGrid agents={agents} origin={content.origin} onCreate={onCreate} /> : null}
    </section>
  );
};

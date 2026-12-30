import { Tag } from "../../../../shared/components/Tag/Tag";
import { TileCard } from "../../../../shared/components/TileCard/TileCard";
import { formatCount } from "../../../../shared/formatters/formatCount";
import type { AgentCardProps } from "../../interfaces/agents";

export const AgentCard = ({ agent }: AgentCardProps) => (
  <TileCard
    iconName="agent"
    topEnd={<Tag label={agent.origin === "system" ? "System" : "Custom"} tone="filled" />}
    title={agent.name}
    subtitle={agent.slug}
    description={agent.description}
    footerStart={`${formatCount(agent.toolCount, "tool", "tools")} · ${formatCount(agent.skillCount, "skill", "skills")}`}
    footerEnd={<span>{agent.madeBy}</span>}
  />
);

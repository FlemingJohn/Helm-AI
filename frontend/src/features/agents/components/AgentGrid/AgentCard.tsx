import { Tag } from "../../../../shared/components/Tag/Tag";
import { TileCard } from "../../../../shared/components/TileCard/TileCard";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { formatCount } from "../../../../shared/formatters/formatCount";
import type { AgentCardProps } from "../../interfaces/agents";

export const AgentCard = ({ agent }: AgentCardProps) => (
  <TileCard
    iconName="agent"
    topEnd={<Tag label={agent.origin === "system" ? "System" : "Custom"} tone={agent.origin === "system" ? "filled" : "signal"} />}
    title={agent.name}
    subtitle={agent.slug}
    description={agent.description}
    footerStart={
      <span className="agent-card-runs">
        <StudioIcon name="play" size={12} />
        {formatCount(agent.runsThisWeek, "run", "runs")} this week
      </span>
    }
    footerEnd={<span>{agent.madeBy}</span>}
  >
    <span className="agent-card-stats">
      <span>
        <StudioIcon name="bolt" size={12} />
        {formatCount(agent.toolCount, "tool", "tools")}
      </span>
      <span>
        <StudioIcon name="lightbulb" size={12} />
        {formatCount(agent.skillCount, "skill", "skills")}
      </span>
    </span>
    <span className="agent-card-used-in">
      {agent.usedIn.map((workflowName) => (
        <Tag key={workflowName} label={workflowName} iconName="layers" />
      ))}
    </span>
  </TileCard>
);

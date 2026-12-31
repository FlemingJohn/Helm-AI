import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { TileCard } from "../../../../shared/components/TileCard/TileCard";
import { formatCount } from "../../../../shared/formatters/formatCount";
import type { AgentCardProps } from "../../interfaces/agents";

export const AgentCard = ({ agent }: AgentCardProps) => {
  const navigate = useNavigate();

  return (
    <TileCard
      iconName={agent.iconName}
      title={agent.name}
      description={agent.description}
      footerStart={
        <Button variant="glass" onClick={() => navigate(`/studio?agent=${agent.id}`)}>
          Open
        </Button>
      }
      footerEnd={<MetaLine iconName="chart">{`${formatCount(agent.runsThisWeek, "run", "runs")} this week`}</MetaLine>}
    >
      <span className="agent-card-stats">
        <MetaLine iconName="bolt">{formatCount(agent.toolCount, "tool", "tools")}</MetaLine>
        <MetaLine iconName="lightbulb">{formatCount(agent.skillCount, "skill", "skills")}</MetaLine>
      </span>
    </TileCard>
  );
};

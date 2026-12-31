import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { TileCard } from "../../../../shared/components/TileCard/TileCard";
import { formatCount } from "../../../../shared/formatters/formatCount";
import type { RecommendedWorkflowCardProps } from "../../interfaces/home";

export const RecommendedWorkflowCard = ({ template }: RecommendedWorkflowCardProps) => (
  <TileCard
    to="/studio/workflows/editor"
    iconName={template.iconName}
    topEnd={<StudioIcon name={template.toolIconName} />}
    title={template.title}
    description={template.description}
    footerStart={<MetaLine iconName="layers">{`${formatCount(template.stepCount, "step", "steps")}, ${formatCount(template.agentCount, "agent", "agents")}`}</MetaLine>}
  />
);

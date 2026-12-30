import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { MetaChipRow } from "../../../../shared/components/MetaChip/MetaChipRow";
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
    footerStart={
      <MetaChipRow
        label="Workflow size"
        items={[
          { iconName: "layers", label: formatCount(template.stepCount, "step", "steps") },
          { iconName: "agent", label: formatCount(template.agentCount, "agent", "agents") },
        ]}
      />
    }
  />
);

import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { Tag } from "../../../../shared/components/Tag/Tag";
import { TileCard } from "../../../../shared/components/TileCard/TileCard";
import { formatCount } from "../../../../shared/formatters/formatCount";
import type { WorkflowCategory } from "../../../../shared/types/workflowTemplate";
import type { TemplateCardProps } from "../../interfaces/workflowTemplates";

const categoryLabels: Record<WorkflowCategory, string> = {
  quoting: "Quoting",
  tenders: "Tenders",
  compliance: "Rule check",
  reporting: "Reporting",
};

export const TemplateCard = ({ template }: TemplateCardProps) => (
  <TileCard
    to="/studio/workflows/editor"
    iconName={template.iconName}
    topEnd={<Tag label={categoryLabels[template.category]} />}
    title={template.title}
    description={template.description}
    footerStart={<MetaLine iconName="layers">{`${formatCount(template.stepCount, "step", "steps")}, ${formatCount(template.agentCount, "agent", "agents")}`}</MetaLine>}
    footerEnd={<StudioIcon name={template.toolIconName} />}
  />
);

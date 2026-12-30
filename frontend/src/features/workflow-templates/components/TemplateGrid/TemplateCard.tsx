import { Link } from "react-router-dom";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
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
  <Link to="/studio/workflows/editor" className="workflow-template-card">
    <span className="workflow-template-card-top">
      <span className="workflow-template-card-icon">
        <StudioIcon name={template.iconName} />
      </span>
      <span className="workflow-template-card-tag">{categoryLabels[template.category]}</span>
    </span>
    <span className="workflow-template-card-title">{template.title}</span>
    <span className="workflow-template-card-description">{template.description}</span>
    <span className="workflow-template-card-footer">
      <span>
        {formatCount(template.stepCount, "step", "steps")} · {formatCount(template.agentCount, "agent", "agents")}
      </span>
      <StudioIcon name={template.toolIconName} />
    </span>
  </Link>
);

import { Link } from "react-router-dom";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { formatCount } from "../../../../shared/formatters/formatCount";
import type { RecommendedWorkflowCardProps } from "../../interfaces/home";

export const RecommendedWorkflowCard = ({ template }: RecommendedWorkflowCardProps) => (
  <Link to="/studio/workflows/editor" className="recommended-card">
    <span className="recommended-card-top">
      <span className="recommended-card-icon">
        <StudioIcon name={template.iconName} />
      </span>
      <StudioIcon name={template.toolIconName} />
    </span>
    <span className="recommended-card-title">{template.title}</span>
    <span className="recommended-card-description">{template.description}</span>
    <span className="recommended-card-meta">
      {formatCount(template.stepCount, "step", "steps")} · {formatCount(template.agentCount, "agent", "agents")}
    </span>
  </Link>
);

import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { ProjectCountProps } from "../../interfaces/projects";

export const ProjectCount = ({ iconName, label, value }: ProjectCountProps) => (
  <span className="project-count">
    <span className="project-count-label">
      <StudioIcon name={iconName} size={12} />
      {label}
    </span>
    <span className="project-count-value">{value}</span>
  </span>
);

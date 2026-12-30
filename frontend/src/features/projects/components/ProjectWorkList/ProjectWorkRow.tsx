import { Link } from "react-router-dom";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { ProjectWorkRowProps } from "../../interfaces/projects";

export const ProjectWorkRow = ({ iconName, title, meta, to, trailing }: ProjectWorkRowProps) => (
  <li>
    <Link to={to} className="project-work-row">
      <IconTile iconName={iconName} size="small" />
      <span className="project-work-row-text">
        <span className="project-work-row-title">{title}</span>
        <span className="project-work-row-meta">{meta}</span>
      </span>
      {trailing}
      <StudioIcon name="chevron-right" size={14} />
    </Link>
  </li>
);

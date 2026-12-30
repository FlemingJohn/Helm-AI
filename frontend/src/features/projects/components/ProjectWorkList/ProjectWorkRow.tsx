import { Link } from "react-router-dom";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { MetaChipRow } from "../../../../shared/components/MetaChip/MetaChipRow";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { ProjectWorkRowProps } from "../../interfaces/projects";

export const ProjectWorkRow = ({ iconName, title, metaItems, to, trailing }: ProjectWorkRowProps) => (
  <li>
    <Link to={to} className="project-work-row">
      <IconTile iconName={iconName} size="small" />
      <span className="project-work-row-text">
        <span className="project-work-row-title">{title}</span>
        <MetaChipRow label={`${title} details`} items={metaItems} />
      </span>
      {trailing}
      <StudioIcon name="chevron-right" size={14} />
    </Link>
  </li>
);

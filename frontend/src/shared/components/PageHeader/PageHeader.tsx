import type { PageHeaderProps } from "../../interfaces/pageFrame";
import { BackLink } from "../BackLink/BackLink";
import { IconTile } from "../IconTile/IconTile";
import { MetaChipRow } from "../MetaChip/MetaChipRow";
import "../../styles/PageHeader.css";

export const PageHeader = ({ title, iconName, description, metaItems, backLink, actions }: PageHeaderProps) => (
  <header className="page-header">
    <div className="page-header-identity">
      {iconName ? <IconTile iconName={iconName} /> : null}
      <div className="page-header-text">
        {backLink ? <BackLink label={backLink.label} to={backLink.to} /> : null}
        <h1 className="page-header-title">{title}</h1>
        {description ? <p className="page-header-description">{description}</p> : null}
        {metaItems && metaItems.length > 0 ? <MetaChipRow label={`${title} details`} items={metaItems} /> : null}
      </div>
    </div>
    {actions ? <div className="page-header-actions">{actions}</div> : null}
  </header>
);

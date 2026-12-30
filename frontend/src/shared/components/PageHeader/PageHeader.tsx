import type { PageHeaderProps } from "../../interfaces/pageFrame";
import { BackLink } from "../BackLink/BackLink";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/PageHeader.css";

export const PageHeader = ({ title, iconName, description, backLink, actions }: PageHeaderProps) => (
  <header className="page-header">
    <div className="page-header-text">
      {backLink ? <BackLink label={backLink.label} to={backLink.to} /> : null}
      <h1 className="page-header-title">
        {iconName ? <StudioIcon name={iconName} size={16} /> : null}
        {title}
      </h1>
      {description ? <p className="page-header-description">{description}</p> : null}
    </div>
    {actions ? <div className="page-header-actions">{actions}</div> : null}
  </header>
);

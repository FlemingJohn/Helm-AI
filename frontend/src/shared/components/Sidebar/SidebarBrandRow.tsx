import { Link } from "react-router-dom";
import type { SidebarBrandRowProps } from "../../interfaces/appShell";
import { HelmLogo } from "../HelmLogo/HelmLogo";
import { StudioIcon } from "../Icons/StudioIcon";

export const SidebarBrandRow = ({ isCollapsed, onToggleCollapsed, onOpenSearch }: SidebarBrandRowProps) => (
  <div className="sidebar-brand-row">
    <Link to="/" className="sidebar-brand">
      <HelmLogo variant={isCollapsed ? "mark-dark" : "header-dark"} className="sidebar-logo" />
    </Link>
    <div className="sidebar-brand-actions">
      <button type="button" className="sidebar-icon-button" aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={onToggleCollapsed}>
        <StudioIcon name="sidebar" />
      </button>
      <button type="button" className="sidebar-icon-button" aria-label="Search" onClick={onOpenSearch}>
        <StudioIcon name="search" />
      </button>
    </div>
  </div>
);

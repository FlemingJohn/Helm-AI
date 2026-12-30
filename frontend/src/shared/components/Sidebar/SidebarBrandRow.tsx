import { Link } from "react-router-dom";
import type { SidebarBrandRowProps } from "../../interfaces/appShell";
import { HelmLogo } from "../HelmLogo/HelmLogo";
import { IconButton } from "../IconButton/IconButton";

export const SidebarBrandRow = ({ isCollapsed, onToggleCollapsed, onOpenSearch }: SidebarBrandRowProps) => (
  <div className="sidebar-brand-row">
    <Link to="/" className="sidebar-brand">
      <HelmLogo variant={isCollapsed ? "mark-dark" : "header-dark"} className="sidebar-logo" />
    </Link>
    <div className="sidebar-brand-actions">
      <IconButton iconName="sidebar" label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={onToggleCollapsed} />
      <IconButton iconName="search" label="Search" onClick={onOpenSearch} />
    </div>
  </div>
);

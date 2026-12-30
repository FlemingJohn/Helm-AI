import { NavLink } from "react-router-dom";
import type { SidebarNavigationProps } from "../../interfaces/appShell";
import { StudioIcon } from "../Icons/StudioIcon";

const exactPaths = ["/studio", "/studio/workflows"];

export const SidebarNavigation = ({ links }: SidebarNavigationProps) => (
  <nav className="sidebar-navigation" aria-label="Navigation">
    {links.map((link) => (
      <NavLink
        key={link.id}
        to={link.path}
        end={exactPaths.includes(link.path)}
        title={link.label}
        className={({ isActive }) => (isActive ? "sidebar-link sidebar-link-active" : "sidebar-link")}
      >
        <StudioIcon name={link.iconName} />
        <span className="sidebar-link-label">{link.label}</span>
        {link.badgeCount ? <span className="sidebar-link-badge">{link.badgeCount}</span> : null}
      </NavLink>
    ))}
  </nav>
);

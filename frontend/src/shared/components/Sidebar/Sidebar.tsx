import { Link, NavLink } from "react-router-dom";
import { sidebarLinks } from "../../mock-data/sidebarLinks";
import { HelmLogo } from "../HelmLogo/HelmLogo";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/Sidebar.css";

export const Sidebar = () => (
  <aside className="sidebar">
    <Link to="/" className="sidebar-brand">
      <HelmLogo variant="header-dark" className="sidebar-logo" />
    </Link>

    <p className="text-eyebrow sidebar-group-label">Workspace</p>
    <nav className="sidebar-links" aria-label="Studio navigation">
      {sidebarLinks.map((link) => (
        <NavLink
          key={link.id}
          to={link.path}
          end={link.path === "/studio"}
          className={({ isActive }) => (isActive ? "sidebar-link sidebar-link-active" : "sidebar-link")}
        >
          <StudioIcon name={link.iconName} />
          <span className="sidebar-link-label">{link.label}</span>
          {link.badgeCount ? <span className="sidebar-link-badge">{link.badgeCount}</span> : null}
        </NavLink>
      ))}
    </nav>

    <div className="sidebar-footer">
      <p className="text-eyebrow">Running on</p>
      <p className="sidebar-footer-value">Google Cloud, Mumbai</p>
    </div>
  </aside>
);

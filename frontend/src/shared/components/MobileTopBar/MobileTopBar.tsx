import { Link } from "react-router-dom";
import type { MobileTopBarProps } from "../../interfaces/appShell";
import { HelmLogo } from "../HelmLogo/HelmLogo";
import { IconButton } from "../IconButton/IconButton";
import "../../styles/MobileTopBar.css";

export const MobileTopBar = ({ isNavigationOpen, onToggleNavigation, onOpenSearch }: MobileTopBarProps) => (
  <header className="mobile-top-bar">
    <IconButton iconName={isNavigationOpen ? "close" : "sidebar"} label={isNavigationOpen ? "Close menu" : "Open menu"} isActive={isNavigationOpen} onClick={onToggleNavigation} />
    <Link to="/" className="mobile-top-bar-brand">
      <HelmLogo variant="header-dark" className="mobile-top-bar-logo" />
    </Link>
    <IconButton iconName="search" label="Search" onClick={onOpenSearch} />
  </header>
);

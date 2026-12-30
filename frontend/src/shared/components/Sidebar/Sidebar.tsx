import { recentChats } from "../../mock-data/recentChats";
import { sidebarModeOptions } from "../../mock-data/sidebarLinks";
import { useSidebarMode } from "../../hooks/useSidebarMode";
import type { SidebarProps } from "../../interfaces/appShell";
import { SidebarBrandRow } from "./SidebarBrandRow";
import { SidebarFooter } from "./SidebarFooter";
import { SidebarModeSwitch } from "./SidebarModeSwitch";
import { SidebarNavigation } from "./SidebarNavigation";
import { SidebarRecents } from "./SidebarRecents";
import "../../styles/Sidebar.css";

export const Sidebar = ({ isCollapsed, onToggleCollapsed, onOpenSearch }: SidebarProps) => {
  const { activeMode, visibleLinks } = useSidebarMode();

  return (
    <aside className="sidebar" aria-label="Primary">
      <SidebarBrandRow isCollapsed={isCollapsed} onToggleCollapsed={onToggleCollapsed} onOpenSearch={onOpenSearch} />
      <SidebarModeSwitch options={sidebarModeOptions} activeMode={activeMode} />
      <SidebarNavigation links={visibleLinks} />
      <SidebarRecents recentChats={recentChats} />
      <SidebarFooter />
    </aside>
  );
};

import type { ReactNode } from "react";
import type { SidebarLink, SidebarMode, SidebarModeOption } from "./navigation";
import type { RecentChat } from "../types/recentChat";
import type { GetStartedStep } from "../types/getStarted";
import type { StudioIconName } from "./icon";

export interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapsed: () => void;
  onOpenSearch: () => void;
}

export interface MobileTopBarProps {
  isNavigationOpen: boolean;
  onToggleNavigation: () => void;
  onOpenSearch: () => void;
}

export interface SidebarBrandRowProps {
  isCollapsed: boolean;
  onToggleCollapsed: () => void;
  onOpenSearch: () => void;
}

export interface SidebarModeSwitchProps {
  options: SidebarModeOption[];
  activeMode: SidebarMode;
}

export interface SidebarNavigationProps {
  links: SidebarLink[];
}

export interface SidebarRecentsProps {
  recentChats: RecentChat[];
}

export interface RecentsFilterOption {
  value: string;
  label: string;
}

export interface RecentsFilterGroup {
  id: string;
  title: string;
  options: RecentsFilterOption[];
}

export interface RecentsFilterMenuProps {
  groups: RecentsFilterGroup[];
  selectedValues: Record<string, string>;
  onSelect: (groupId: string, value: string) => void;
}

export interface GetStartedPanelProps {
  steps: GetStartedStep[];
}

export interface ProgressRingProps {
  completed: number;
  total: number;
}

export interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface PopoverProps {
  isOpen: boolean;
  onClose: () => void;
  className: string;
  children: ReactNode;
}

export interface AccountMenuLink {
  label: string;
  path: string;
  iconName: StudioIconName;
}

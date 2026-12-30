import type { StudioIconName } from "./icon";

export type SidebarMode = "ask" | "workflows";

export interface SidebarLink {
  id: string;
  label: string;
  path: string;
  iconName: StudioIconName;
  modes: SidebarMode[];
  badgeCount?: number;
}

export interface SidebarModeOption {
  value: SidebarMode;
  label: string;
  path: string;
}

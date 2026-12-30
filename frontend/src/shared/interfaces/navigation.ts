import type { StudioIconName } from "./icon";

export interface SidebarLink {
  id: string;
  label: string;
  path: string;
  iconName: StudioIconName;
  badgeCount?: number;
}

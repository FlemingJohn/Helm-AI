import type { StudioIconName } from "./icon";

export interface StatCardProps {
  iconName: StudioIconName;
  label: string;
  value: string;
  caption?: string;
}

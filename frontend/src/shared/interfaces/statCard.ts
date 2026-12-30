import type { StudioIconName } from "./icon";
import type { IconTileTone } from "./iconTile";

export interface StatCardProps {
  iconName: StudioIconName;
  iconTone?: IconTileTone;
  label: string;
  value: string;
  caption?: string;
}

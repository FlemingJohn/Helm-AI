import type { StudioIconName } from "./icon";

export type IconTileSize = "small" | "medium" | "large";

export type IconTileTone = "neutral" | "trigger" | "agent" | "action" | "approval" | "condition";

export interface IconTileProps {
  iconName: StudioIconName;
  size?: IconTileSize;
  tone?: IconTileTone;
}

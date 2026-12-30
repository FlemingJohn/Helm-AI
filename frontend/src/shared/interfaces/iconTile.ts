import type { StudioIconName } from "./icon";

export type IconTileSize = "small" | "medium" | "large";

export type IconTileTone = "neutral" | "trigger" | "agent" | "action" | "approval" | "condition" | "positive" | "negative";

export interface IconTileProps {
  iconName: StudioIconName;
  size?: IconTileSize;
  tone?: IconTileTone;
  isTinted?: boolean;
}

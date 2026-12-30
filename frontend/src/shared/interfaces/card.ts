import type { ReactNode } from "react";
import type { StudioIconName } from "./icon";
import type { IconTileTone } from "./iconTile";

export interface CardProps {
  title?: string;
  eyebrow?: string;
  iconName?: StudioIconName;
  iconTone?: IconTileTone;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

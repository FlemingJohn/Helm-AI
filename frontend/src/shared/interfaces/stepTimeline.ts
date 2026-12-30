import type { ReactNode } from "react";
import type { StudioIconName } from "./icon";
import type { IconTileTone } from "./iconTile";

export type StepTimelineState = "done" | "current" | "upcoming" | "failed";

export interface StepTimelineItem {
  id: string;
  iconName: StudioIconName;
  iconTone?: IconTileTone;
  state: StepTimelineState;
  title: string;
  meta?: string;
  trailing?: ReactNode;
  body?: ReactNode;
}

export interface StepTimelineProps {
  label: string;
  items: StepTimelineItem[];
}

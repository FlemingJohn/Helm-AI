import type { StudioIconName } from "./icon";

export type TagTone = "outline" | "filled" | "warning" | "positive" | "negative" | "signal";

export interface TagProps {
  label: string;
  iconName?: StudioIconName;
  tone?: TagTone;
}

import type { StudioIconName } from "./icon";

export type StatFieldTone = "default" | "negative";

export interface StatFieldProps {
  label: string;
  value: string;
  iconName?: StudioIconName;
  isMono?: boolean;
  tone?: StatFieldTone;
}

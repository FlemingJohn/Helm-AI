import type { ReactNode } from "react";
import type { StudioIconName } from "./icon";

export interface MetaLineProps {
  iconName: StudioIconName;
  children: ReactNode;
  tone?: "muted" | "negative" | "positive";
}

import type { StudioIconName } from "../../../shared/interfaces/icon";

export interface ValuePoint {
  id: string;
  title: string;
  description: string;
  iconName: StudioIconName;
}

export interface ValueCardProps {
  valuePoint: ValuePoint;
}

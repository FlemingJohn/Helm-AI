import type { StudioIconName } from "./icon";

export interface StatCardProps {
  iconName: StudioIconName;
  label: string;
  value: string;
  caption?: string;
  trend?: number[];
  percent?: number;
}

export interface StatBarsProps {
  label: string;
  values: number[];
}

export interface StatRingProps {
  label: string;
  percent: number;
}

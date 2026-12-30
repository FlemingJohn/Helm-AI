import type { StudioIconName } from "../../../shared/interfaces/icon";

export type PlatformWindowVariant = "rows" | "graph";

export interface PlatformMetric {
  label: string;
  value: string;
  ringPercent: number;
  iconName?: StudioIconName;
}

export interface PlatformRow {
  label: string;
  detail: string;
  iconName: StudioIconName;
}

export interface PlatformWindow {
  title: string;
  subtitle: string;
  statusLabel: string;
  variant: PlatformWindowVariant;
  metrics: PlatformMetric[];
  rows: PlatformRow[];
  pendingRow?: PlatformRow;
  graphCentreTitle?: string;
  graphCentreDetail?: string;
  graphIconNames?: StudioIconName[];
  elapsedLabel?: string;
  costLabel?: string;
}

export interface PlatformTab {
  id: string;
  numberLabel: string;
  kindLabel: string;
  title: string;
  description: string;
  window: PlatformWindow;
}

export interface PlatformTabCardProps {
  tab: PlatformTab;
  isActive: boolean;
  onSelect: () => void;
}

export interface PlatformWindowProps {
  platformWindow: PlatformWindow;
}

export interface PlatformMetricRingProps {
  metric: PlatformMetric;
}

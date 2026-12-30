import type { StudioIconName } from "../../../shared/interfaces/icon";

export interface IntegrationNode {
  label: string;
  iconName: StudioIconName;
  isNative: boolean;
  isLarge: boolean;
  leftPercent: number;
  topPercent: number;
}

export interface RuntimeOption {
  label: string;
  iconName: StudioIconName;
}

export interface IntegrationGraphProps {
  nodes: IntegrationNode[];
}

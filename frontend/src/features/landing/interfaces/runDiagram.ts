import type { StudioIconName } from "../../../shared/interfaces/icon";

export interface RunNodeRow {
  label: string;
  value: string;
}

export interface RunDiagramNode {
  id: string;
  category: string;
  categoryIconName: StudioIconName;
  iconName: StudioIconName;
  title: string;
  subtitle: string;
  rows: RunNodeRow[];
  hasLeftPort: boolean;
  hasRightPort: boolean;
  hasBottomPort: boolean;
}

export interface RunLifecycleStep {
  numberLabel: string;
  title: string;
  description: string;
  linkedNodeId: string;
}

export interface RunNodeCardProps {
  node: RunDiagramNode;
  isActive: boolean;
  onFocusNode: (nodeId: string) => void;
  onBlurNode: () => void;
}

import type { StudioIconName } from "../../../shared/interfaces/icon";
import type { FlowConnection, FlowNode, FlowNodeKind } from "../../../shared/types/workflowGraph";

export type CanvasTool = "select" | "pan";

export type ZoomLevel = 50 | 75 | 100;

export interface EditorHeaderProps {
  workflowName: string;
  hasUnsavedChanges: boolean;
}

export interface EditorCanvasProps {
  nodes: FlowNode[];
  connections: FlowConnection[];
  retryNote: string;
  selectedNodeId: string;
  zoomLevel: ZoomLevel;
  canvasTool: CanvasTool;
  onSelectNode: (nodeId: string) => void;
  onOpenAddNode: () => void;
}

export interface FlowNodeCardProps {
  node: FlowNode;
  isSelected: boolean;
  onSelect: () => void;
}

export interface FlowConnectorProps {
  label: string;
}

export interface NodePanelProps {
  node: FlowNode;
  onClose: () => void;
}

export interface AddNodeOption {
  kind: FlowNodeKind;
  label: string;
  description: string;
  iconName: StudioIconName;
}

export interface AddNodeMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface CanvasControlsProps {
  zoomLevel: ZoomLevel;
  canvasTool: CanvasTool;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onSelectTool: (canvasTool: CanvasTool) => void;
}

export interface FlowNodeKindStyle {
  label: string;
  iconName: StudioIconName;
}

export interface RunDiagramNode {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  isApprovalGate: boolean;
}

export interface RunNodeCardProps {
  node: RunDiagramNode;
  isActive: boolean;
}

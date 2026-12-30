import type { StudioIconName } from "../interfaces/icon";

export type WorkflowCategory = "quoting" | "tenders" | "compliance" | "reporting";

export interface WorkflowTemplate {
  id: string;
  title: string;
  description: string;
  category: WorkflowCategory;
  iconName: StudioIconName;
  toolIconName: StudioIconName;
  stepCount: number;
  agentCount: number;
}

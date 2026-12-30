import type { StudioIconName } from "../../../shared/interfaces/icon";

export interface WorkflowTemplate {
  title: string;
  description: string;
  toolIconNames: StudioIconName[];
}

export interface TemplateCategory {
  id: string;
  label: string;
  iconName: StudioIconName;
  templates: WorkflowTemplate[];
}

export interface TemplateCardProps {
  template: WorkflowTemplate;
  iconName: StudioIconName;
}

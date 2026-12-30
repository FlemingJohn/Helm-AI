import type { FilterChipOption } from "../../../shared/interfaces/pageFrame";
import type { WorkflowCategory, WorkflowTemplate } from "../../../shared/types/workflowTemplate";

export type WorkflowCategoryFilter = WorkflowCategory | "all";

export type WorkflowCategoryOption = FilterChipOption<WorkflowCategoryFilter>;

export interface TemplateGridProps {
  templates: WorkflowTemplate[];
}

export interface TemplateCardProps {
  template: WorkflowTemplate;
}

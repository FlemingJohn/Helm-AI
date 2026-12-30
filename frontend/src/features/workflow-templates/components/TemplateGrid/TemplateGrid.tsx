import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import type { TemplateGridProps } from "../../interfaces/workflowTemplates";
import { TemplateCard } from "./TemplateCard";

export const TemplateGrid = ({ templates }: TemplateGridProps) => {
  if (templates.length === 0) {
    return <EmptyState iconName="search" title="No templates match" description="Try another word or pick All." />;
  }

  return (
    <CardGrid layout="auto-narrow">
      {templates.map((template) => (
        <TemplateCard key={template.id} template={template} />
      ))}
    </CardGrid>
  );
};

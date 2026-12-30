import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import type { RecommendedWorkflowsProps } from "../../interfaces/home";
import { ExploreWorkflowsCard } from "./ExploreWorkflowsCard";
import { RecommendedWorkflowCard } from "./RecommendedWorkflowCard";

export const RecommendedWorkflows = ({ templates }: RecommendedWorkflowsProps) => (
  <section>
    <SectionHeading title="Recommended workflows" iconName="layers" iconTone="agent" />
    <CardGrid layout="three-columns">
      {templates.map((template) => (
        <RecommendedWorkflowCard key={template.id} template={template} />
      ))}
      <ExploreWorkflowsCard />
    </CardGrid>
  </section>
);

import type { RecommendedWorkflowsProps } from "../../interfaces/home";
import { ExploreWorkflowsCard } from "./ExploreWorkflowsCard";
import { RecommendedWorkflowCard } from "./RecommendedWorkflowCard";
import "../../styles/RecommendedWorkflows.css";

export const RecommendedWorkflows = ({ templates }: RecommendedWorkflowsProps) => (
  <section className="recommended-workflows">
    <h2 className="home-section-title">Recommended workflows</h2>
    <div className="recommended-workflows-grid">
      {templates.map((template) => (
        <RecommendedWorkflowCard key={template.id} template={template} />
      ))}
      <ExploreWorkflowsCard />
    </div>
  </section>
);

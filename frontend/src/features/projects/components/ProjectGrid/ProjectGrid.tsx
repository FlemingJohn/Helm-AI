import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import type { ProjectGridProps } from "../../interfaces/projects";
import { ProjectCard } from "./ProjectCard";
import "../../styles/ProjectGrid.css";

export const ProjectGrid = ({ projects }: ProjectGridProps) => {
  if (projects.length === 0) {
    return <EmptyState iconName="anchor" title="No projects match" description="A project groups the quotes, tenders and rule checks for one vessel or client job." />;
  }

  return (
    <CardGrid layout="auto-wide">
      {projects.map((project) => (
        <ProjectCard key={project.summary.id} project={project} />
      ))}
    </CardGrid>
  );
};

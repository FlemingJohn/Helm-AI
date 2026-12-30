import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { Skeleton } from "../../../../shared/components/Skeleton/Skeleton";
import type { ProjectGridProps } from "../../interfaces/projects";
import { ProjectCard } from "./ProjectCard";
import "../../styles/ProjectGrid.css";

export const ProjectGrid = ({ projects, isLoading }: ProjectGridProps) => {
  if (isLoading) {
    return <Skeleton shape="card" count={3} />;
  }

  if (projects.length === 0) {
    return <EmptyState iconName="anchor" title="No projects match" description="A project groups the quotes, tenders and rule checks for one vessel or client job. Try another name or clear the search." />;
  }

  return (
    <CardGrid layout="auto-wide">
      {projects.map((project) => (
        <ProjectCard key={project.summary.id} project={project} />
      ))}
    </CardGrid>
  );
};

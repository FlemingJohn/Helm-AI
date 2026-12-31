import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { Pagination } from "../../../../shared/components/Pagination/Pagination";
import { Skeleton } from "../../../../shared/components/Skeleton/Skeleton";
import { usePagedItems } from "../../../../shared/hooks/usePagedItems";
import type { ProjectGridProps } from "../../interfaces/projects";
import { ProjectCard } from "./ProjectCard";
import "../../styles/ProjectGrid.css";

const projectPageSizes = [6, 12, 24];

export const ProjectGrid = ({ projects, isLoading }: ProjectGridProps) => {
  const { pageItems, hasPages, pagination } = usePagedItems(projects, projectPageSizes);

  if (isLoading) {
    return <Skeleton shape="card" count={3} />;
  }

  if (projects.length === 0) {
    return <EmptyState iconName="anchor" title="No projects match" description="A project groups the quotes, tenders and rule checks for one vessel or client job. Try another name or clear the search." />;
  }

  return (
    <>
      <CardGrid layout="auto-wide">
        {pageItems.map((project) => (
          <ProjectCard key={project.summary.id} project={project} />
        ))}
      </CardGrid>
      {hasPages ? <Pagination unitLabel="Projects" {...pagination} /> : null}
    </>
  );
};

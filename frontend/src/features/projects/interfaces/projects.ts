import type { ProjectSummary } from "../../../shared/types/project";
import type { Vessel } from "../../../shared/types/vessel";

export interface ProjectWithVessel {
  summary: ProjectSummary;
  vessel: Vessel | undefined;
}

export interface ProjectGridProps {
  projects: ProjectWithVessel[];
}

export interface ProjectCardProps {
  project: ProjectWithVessel;
}

export interface ProjectCountProps {
  label: string;
  value: number;
}

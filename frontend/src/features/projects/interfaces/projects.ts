import type { ReactNode } from "react";
import type { StudioIconName } from "../../../shared/interfaces/icon";
import type { ProjectDetail, ProjectSummary } from "../../../shared/types/project";
import type { Vessel } from "../../../shared/types/vessel";

export interface ProjectWithVessel {
  summary: ProjectSummary;
  vessel: Vessel | undefined;
}

export interface ProjectStatsSummary {
  activeCount: number;
  openValueInRupees: number;
  openFindingCount: number;
  waitingCount: number;
}

export interface ProjectStatsProps {
  summary: ProjectStatsSummary;
}

export interface ProjectGridProps {
  projects: ProjectWithVessel[];
  isLoading: boolean;
}

export interface ProjectCardProps {
  project: ProjectWithVessel;
}

export interface ProjectCountProps {
  iconName: StudioIconName;
  label: string;
  value: number;
}

export interface ProjectOverviewProps {
  project: ProjectWithVessel;
}

export type ProjectWorkView = "quotes" | "tenders" | "checks";

export interface ProjectWorkListProps {
  detail: ProjectDetail;
}

export interface ProjectWorkItem {
  id: string;
  iconName: StudioIconName;
  title: string;
  detail: string;
  status: ReactNode;
  to: string;
}

export interface ProjectWorkTableProps {
  label: string;
  items: ProjectWorkItem[];
}

export interface ProjectSidebarProps {
  project: ProjectWithVessel;
  detail: ProjectDetail;
}
